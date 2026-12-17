#!/usr/bin/env python
"""Compare course PDF pages with the questions and formulas in data.js using Gemini."""

from __future__ import annotations

import argparse
import base64
import hashlib
import json
import os
import re
import sys
import tempfile
import time
from pathlib import Path
from typing import Any, Callable

import pymupdf as fitz
import requests


DEFAULT_MODEL = "gemini-2.5-flash"
DEFAULT_SOURCE = Path.home() / "Downloads" / "Course_files"
DEFAULT_DATA = Path(__file__).resolve().parent / "data.js"
DEFAULT_OUTPUT = Path(__file__).resolve().parent / "missing_items_audit.json"
DEFAULT_BATCH_SIZE = 3
DEFAULT_DELAY_SECONDS = 5.0
DEFAULT_DPI = 180
MAX_429_RETRIES = 5
MAX_503_RETRIES = 4
HTTP_503_INITIAL_DELAY_SECONDS = 10.0

ITEM_PROPERTIES = {
    "type": "OBJECT",
    "properties": {
        "id": {"type": "STRING"},
        "title": {"type": "STRING"},
        "topic": {"type": "STRING"},
        "prompt": {"type": "STRING"},
        "required": {"type": "ARRAY", "items": {"type": "STRING"}},
        "solution": {"type": "ARRAY", "items": {"type": "STRING"}},
        "titleAr": {"type": "STRING"},
        "promptAr": {"type": "STRING"},
    },
    "required": ["id", "title", "topic", "prompt", "required", "solution"],
}
RESPONSE_SCHEMA = {
    "type": "OBJECT",
    "properties": {
        "missing_items": {
            "type": "ARRAY",
            "items": ITEM_PROPERTIES,
        }
    },
    "required": ["missing_items"],
}


def _skip_string_or_comment(source: str, index: int) -> int | None:
    """Return the index after a string/comment starting at index, if present."""
    char = source[index]
    if char in "\"'`":
        quote = char
        index += 1
        while index < len(source):
            if source[index] == "\\":
                index += 2
            elif source[index] == quote:
                return index + 1
            else:
                index += 1
        raise ValueError("Unterminated string in data.js")

    if source.startswith("//", index):
        newline = source.find("\n", index + 2)
        return len(source) if newline == -1 else newline + 1
    if source.startswith("/*", index):
        closing = source.find("*/", index + 2)
        if closing == -1:
            raise ValueError("Unterminated block comment in data.js")
        return closing + 2
    return None


def _object_spans(source: str) -> list[tuple[int, int]]:
    """Find balanced JavaScript object literal spans without parsing JS values."""
    spans: list[tuple[int, int]] = []
    stack: list[int] = []
    index = 0
    while index < len(source):
        skipped = _skip_string_or_comment(source, index)
        if skipped is not None:
            index = skipped
            continue
        if source[index] == "{":
            stack.append(index)
        elif source[index] == "}":
            if not stack:
                raise ValueError("Unexpected closing brace in data.js")
            start = stack.pop()
            spans.append((start, index + 1))
        index += 1
    if stack:
        raise ValueError("Unterminated object literal in data.js")
    return spans


def _decode_js_string(token: str) -> str:
    if token.startswith('"'):
        return json.loads(token)
    if token.startswith("'"):
        body = token[1:-1]
        body = body.replace(r"\'", "'").replace(r"\\", "\\")
        return body
    raise ValueError("Expected a quoted string in data.js")


def _top_level_string_property(object_text: str, name: str) -> str | None:
    """Read a direct quoted-string property from a JavaScript object literal."""
    index = 1
    brace_depth = 0
    bracket_depth = 0
    identifier = re.compile(r"[A-Za-z_$][\w$]*")
    while index < len(object_text) - 1:
        skipped = _skip_string_or_comment(object_text, index)
        if skipped is not None:
            index = skipped
            continue

        char = object_text[index]
        if char == "{":
            brace_depth += 1
            index += 1
            continue
        if char == "}":
            brace_depth -= 1
            index += 1
            continue
        if char == "[":
            bracket_depth += 1
            index += 1
            continue
        if char == "]":
            bracket_depth -= 1
            index += 1
            continue

        if brace_depth == 0 and bracket_depth == 0:
            match = identifier.match(object_text, index)
            if match:
                property_name = match.group()
                cursor = match.end()
                while cursor < len(object_text) and object_text[cursor].isspace():
                    cursor += 1
                if property_name == name and cursor < len(object_text) and object_text[cursor] == ":":
                    cursor += 1
                    while cursor < len(object_text) and object_text[cursor].isspace():
                        cursor += 1
                    if cursor < len(object_text) and object_text[cursor] in "\"'":
                        quote = object_text[cursor]
                        end = cursor + 1
                        while end < len(object_text):
                            if object_text[end] == "\\":
                                end += 2
                            elif object_text[end] == quote:
                                return _decode_js_string(object_text[cursor : end + 1])
                            else:
                                end += 1
                        raise ValueError(f"Unterminated {name!r} string in data.js")
                    return None
                index = match.end()
                continue
        index += 1
    return None


def _top_level_string_array_property(
    object_text: str, name: str
) -> list[str] | None:
    """Read a direct array of quoted strings from a JavaScript object literal."""
    index = 1
    brace_depth = 0
    bracket_depth = 0
    identifier = re.compile(r"[A-Za-z_$][\w$]*")
    while index < len(object_text) - 1:
        skipped = _skip_string_or_comment(object_text, index)
        if skipped is not None:
            index = skipped
            continue

        char = object_text[index]
        if char == "{":
            brace_depth += 1
            index += 1
            continue
        if char == "}":
            brace_depth -= 1
            index += 1
            continue
        if char == "[":
            bracket_depth += 1
            index += 1
            continue
        if char == "]":
            bracket_depth -= 1
            index += 1
            continue

        if brace_depth == 0 and bracket_depth == 0:
            match = identifier.match(object_text, index)
            if match:
                cursor = match.end()
                while cursor < len(object_text) and object_text[cursor].isspace():
                    cursor += 1
                if (
                    match.group() == name
                    and cursor < len(object_text)
                    and object_text[cursor] == ":"
                ):
                    cursor += 1
                    while cursor < len(object_text) and object_text[cursor].isspace():
                        cursor += 1
                    if cursor >= len(object_text) or object_text[cursor] != "[":
                        return None
                    array_start = cursor
                    array_depth = 0
                    while cursor < len(object_text):
                        skipped = _skip_string_or_comment(object_text, cursor)
                        if skipped is not None:
                            cursor = skipped
                            continue
                        if object_text[cursor] == "[":
                            array_depth += 1
                        elif object_text[cursor] == "]":
                            array_depth -= 1
                            if array_depth == 0:
                                array_text = object_text[array_start : cursor + 1]
                                string_pattern = re.compile(r'"(?:\\.|[^"\\])*"')
                                return [
                                    json.loads(token)
                                    for token in string_pattern.findall(array_text)
                                ]
                        cursor += 1
                    raise ValueError(f"Unterminated {name!r} array in data.js")
                index = match.end()
                continue
        index += 1
    return None


def _extract_questions(source: str, spans: list[tuple[int, int]]) -> list[dict[str, Any]]:
    match = re.search(r"\bquestions\s*:\s*\{", source)
    if not match:
        raise ValueError("Could not find the questions object in data.js")
    questions_start = source.find("{", match.start())
    closing_span = next(
        (span for span in spans if span[0] == questions_start),
        None,
    )
    if closing_span is None:
        raise ValueError("Could not locate the end of the questions object in data.js")

    questions: list[dict[str, Any]] = []
    for start, end in spans:
        if start <= questions_start or end >= closing_span[1]:
            continue
        object_text = source[start:end]
        item_id = _top_level_string_property(object_text, "id")
        title = _top_level_string_property(object_text, "title")
        prompt = _top_level_string_property(object_text, "prompt")
        if item_id is None or title is None or prompt is None:
            continue
        question: dict[str, Any] = {
            "id": item_id,
            "title": title,
            "prompt": prompt,
        }
        required = _top_level_string_array_property(object_text, "required")
        if required is not None:
            question["required"] = required
        arabic_title = _top_level_string_property(object_text, "titleAr")
        arabic_prompt = _top_level_string_property(object_text, "promptAr")
        if arabic_title is not None:
            question["titleAr"] = arabic_title
        if arabic_prompt is not None:
            question["promptAr"] = arabic_prompt
        questions.append(question)
    return questions


def _extract_formulas(source: str, spans: list[tuple[int, int]]) -> list[dict[str, str]]:
    formulas: list[dict[str, str]] = []
    for start, end in spans:
        object_text = source[start:end]
        title = _top_level_string_property(object_text, "heading")
        expression = _top_level_string_property(object_text, "formula")
        if title and expression:
            formulas.append({"title": title, "formula": expression})
    return formulas


def read_data_inventory(data_path: Path) -> dict[str, list[dict[str, Any]]]:
    source = data_path.read_text(encoding="utf-8-sig")
    spans = _object_spans(source)
    return {
        "questions": _extract_questions(source, spans),
        "formulas": _extract_formulas(source, spans),
    }


def _response_text(response: requests.Response) -> str:
    try:
        payload = response.json()
    except requests.exceptions.JSONDecodeError as error:
        raise RuntimeError("Gemini returned a non-JSON HTTP response") from error
    try:
        parts = payload["candidates"][0]["content"]["parts"]
        return "".join(part["text"] for part in parts if "text" in part)
    except (KeyError, IndexError, TypeError) as error:
        raise RuntimeError(
            f"Gemini response did not contain generated text: {payload}"
        ) from error


def _retry_after_seconds(response: requests.Response, retry_number: int) -> float:
    retry_after = response.headers.get("Retry-After")
    if retry_after:
        try:
            return max(0.0, float(retry_after))
        except ValueError:
            pass
    return min(60.0, 2.0**retry_number)


def _retry_delay_seconds(
    response: requests.Response, status_code: int, retry_number: int
) -> float:
    if status_code == 429:
        return _retry_after_seconds(response, retry_number)
    return HTTP_503_INITIAL_DELAY_SECONDS * (2**retry_number)


def call_gemini(
    *,
    api_key: str,
    model: str,
    prompt: str,
    image_paths: list[tuple[str, Path]],
    timeout: float,
) -> list[dict[str, Any]]:
    parts: list[dict[str, Any]] = [{"text": prompt}]
    for page_label, image_path in image_paths:
        parts.append({"text": f"PDF page image: {page_label}"})
        parts.append(
            {
                "inlineData": {
                    "mimeType": "image/png",
                    "data": base64.b64encode(image_path.read_bytes()).decode("ascii"),
                }
            }
        )

    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
    payload = {
        "contents": [{"parts": parts}],
        "generationConfig": {
            "responseMimeType": "application/json",
            "responseSchema": RESPONSE_SCHEMA,
        },
    }
    retry_limits = {429: MAX_429_RETRIES, 503: MAX_503_RETRIES}
    retry_counts = {429: 0, 503: 0}
    while True:
        response = requests.post(
            url,
            headers={"x-goog-api-key": api_key},
            json=payload,
            timeout=timeout,
        )
        status_code = response.status_code
        if status_code in retry_limits and retry_counts[status_code] < retry_limits[status_code]:
            retry_counts[status_code] += 1
            retry_number = retry_counts[status_code] - 1
            delay = _retry_delay_seconds(response, status_code, retry_number)
            print(
                f"Gemini temporary error (HTTP {status_code}); retrying in {delay:g}s "
                f"({retry_counts[status_code]}/{retry_limits[status_code]})...",
                file=sys.stderr,
            )
            time.sleep(delay)
            continue
        if not response.ok:
            body = response.text[:2000]
            raise RuntimeError(
                f"Gemini API request failed with HTTP {response.status_code}: {body}"
            )
        text = _response_text(response)
        try:
            result = json.loads(text)
        except json.JSONDecodeError as error:
            raise RuntimeError(
                f"Gemini response was not valid JSON: {text[:1000]}"
            ) from error
        if not isinstance(result, dict) or not isinstance(result.get("missing_items"), list):
            raise RuntimeError("Gemini JSON did not contain a missing_items array")
        missing_items = result["missing_items"]
        allowed_fields = {
            "id",
            "title",
            "topic",
            "prompt",
            "required",
            "solution",
            "titleAr",
            "promptAr",
        }
        required_fields = allowed_fields - {"titleAr", "promptAr"}
        for item_number, item in enumerate(missing_items, start=1):
            if not isinstance(item, dict):
                raise RuntimeError(
                    f"Gemini missing_items[{item_number - 1}] is not an object"
                )
            extra_fields = set(item) - allowed_fields
            missing_fields = required_fields - set(item)
            if extra_fields or missing_fields:
                raise RuntimeError(
                    f"Gemini item {item_number} has invalid fields; "
                    f"missing={sorted(missing_fields)}, extra={sorted(extra_fields)}"
                )
            if any(not isinstance(item[field], str) for field in ("id", "title", "topic", "prompt")):
                raise RuntimeError(f"Gemini item {item_number} has non-string text fields")
            if any(
                not isinstance(item[field], list)
                or any(not isinstance(value, str) for value in item[field])
                for field in ("required", "solution")
            ):
                raise RuntimeError(
                    f"Gemini item {item_number} required and solution fields must be string arrays"
                )
            if any(
                field in item and not isinstance(item[field], str)
                for field in ("titleAr", "promptAr")
            ):
                raise RuntimeError(
                    f"Gemini item {item_number} Arabic fields must be strings when present"
                )
        return missing_items


def build_prompt(
    *,
    pdf_name: str,
    first_page: int,
    page_count: int,
    inventory: dict[str, list[dict[str, Any]]],
) -> str:
    page_numbers = ", ".join(
        str(number) for number in range(first_page, first_page + page_count)
    )
    return f"""Audit these {page_count} rendered pages from PDF {pdf_name!r} (PDF page numbers: {page_numbers}).

Compare every distinct problem, every labeled sub-part (including a/b/c and later parts), and every named law or formula visible in these pages against the existing app inventory below. Treat equivalent wording or notation as already covered only when the same requested task, sub-parts, and formula are actually represented. Do not report an item just because its page or wording differs. Check carefully for questions embedded in figures and for formula/law titles as well as their expressions.

Return ONLY genuinely missing items. Transcribe the missing question or formula faithfully into prompt; do not infer unreadable text, values, or answers. Use an empty required array when no sub-parts are stated, and an empty solution array when no solution is shown. For a formula/law, set title to its source title (or a concise faithful name), put the formula and any visible statement in prompt, and use empty required and solution arrays. Use a unique stable id based on this PDF filename, page number, and item number. Set topic from the surrounding material. Include titleAr or promptAr only when the source provides Arabic content.

Each item MUST have exactly these data.js-compatible fields (Arabic fields are optional): id, title, topic, prompt, required (array of strings), solution (array of strings), titleAr, promptAr. Do not add source/page or any other fields. If nothing is missing, return an empty missing_items array.

Existing data.js question inventory:
{json.dumps(inventory["questions"], ensure_ascii=False)}

Existing data.js formula inventory (title and expression):
{json.dumps(inventory["formulas"], ensure_ascii=False)}
"""


def audit_pdf(
    pdf_path: Path,
    *,
    inventory: dict[str, list[dict[str, Any]]],
    api_key: str,
    model: str,
    batch_size: int,
    delay_seconds: float,
    dpi: int,
    timeout: float,
    is_last_pdf: bool,
    completed_pages: set[int],
    on_batch_complete: Callable[[list[int], list[dict[str, Any]]], None],
) -> int:
    with fitz.open(pdf_path) as document:
        total_pages = len(document)
        next_page = 1
        while next_page <= total_pages:
            while next_page <= total_pages and next_page in completed_pages:
                next_page += 1
            if next_page > total_pages:
                break

            run_end = next_page
            while run_end <= total_pages and run_end not in completed_pages:
                run_end += 1
            run_length = run_end - next_page
            current_batch_size = min(batch_size, run_length)
            if run_length - current_batch_size == 1 and current_batch_size > 2:
                current_batch_size -= 1
            page_numbers = list(
                range(next_page, next_page + current_batch_size)
            )
            next_page += current_batch_size
            batch_end = page_numbers[-1]
            with tempfile.TemporaryDirectory(prefix="pdf-vision-audit-") as temp_dir:
                image_paths: list[tuple[str, Path]] = []
                for page_number in page_numbers:
                    page = document.load_page(page_number - 1)
                    pixmap = page.get_pixmap(
                        matrix=fitz.Matrix(dpi / 72.0, dpi / 72.0),
                        alpha=False,
                    )
                    image_path = Path(temp_dir) / f"page-{page_number:04d}.png"
                    pixmap.save(image_path)
                    image_paths.append(
                        (f"{pdf_path.name}, page {page_number}", image_path)
                    )

                prompt = build_prompt(
                    pdf_name=pdf_path.name,
                    first_page=page_numbers[0],
                    page_count=len(page_numbers),
                    inventory=inventory,
                )
                batch_items = call_gemini(
                    api_key=api_key,
                    model=model,
                    prompt=prompt,
                    image_paths=image_paths,
                    timeout=timeout,
                )
            on_batch_complete(page_numbers, batch_items)
            completed_pages.update(page_numbers)
            print(
                f"Checked {pdf_path.name}: pages {page_numbers[0]}-{batch_end} "
                f"of {total_pages}"
            )
            if next_page <= total_pages or not is_last_pdf:
                time.sleep(delay_seconds)
    return total_pages


def _sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as source:
        for chunk in iter(lambda: source.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def _write_json_atomically(path: Path, payload: Any) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    temporary_path: Path | None = None
    try:
        with tempfile.NamedTemporaryFile(
            mode="w",
            encoding="utf-8",
            dir=path.parent,
            prefix=f".{path.name}.",
            suffix=".tmp",
            delete=False,
        ) as temporary_file:
            temporary_path = Path(temporary_file.name)
            json.dump(payload, temporary_file, ensure_ascii=False, indent=2)
            temporary_file.write("\n")
        os.replace(temporary_path, path)
    finally:
        if temporary_path is not None and temporary_path.exists():
            temporary_path.unlink()


def _deduplicate_items(items: list[dict[str, Any]]) -> list[dict[str, Any]]:
    deduplicated: list[dict[str, Any]] = []
    seen_items: set[tuple[str, str, str]] = set()
    for item in items:
        if not isinstance(item, dict):
            raise RuntimeError("Gemini returned a missing item that was not an object")
        key = (
            str(item.get("id", "")).casefold(),
            str(item.get("title", "")).casefold(),
            str(item.get("prompt", "")).casefold(),
        )
        if key not in seen_items:
            seen_items.add(key)
            deduplicated.append(item)
    return deduplicated


def _report_items(
    checkpoint: dict[str, Any], pdf_keys: list[str]
) -> list[dict[str, Any]]:
    items: list[dict[str, Any]] = []
    for pdf_key in pdf_keys:
        items.extend(checkpoint["pdfs"][pdf_key]["missing_items"])
    return _deduplicate_items(items)


def _load_checkpoint(path: Path, context: dict[str, Any]) -> dict[str, Any]:
    if not path.exists():
        return {"version": 1, "context": context, "pdfs": {}}
    try:
        checkpoint = json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as error:
        raise ValueError(
            f"Progress file is not valid JSON: {path}. Fix or remove it to restart."
        ) from error
    if (
        not isinstance(checkpoint, dict)
        or checkpoint.get("version") != 1
        or not isinstance(checkpoint.get("pdfs"), dict)
    ):
        raise ValueError(f"Unrecognized progress file format: {path}")
    saved_context = checkpoint.get("context")
    if not isinstance(saved_context, dict):
        raise ValueError(f"Unrecognized progress file context: {path}")
    compatibility_keys = ("data_sha256", "dpi")
    if any(saved_context.get(key) != context.get(key) for key in compatibility_keys):
        print(
            "Audit inputs changed (data.js or DPI); starting a fresh checkpoint."
        )
        return {"version": 1, "context": context, "pdfs": {}}
    if saved_context.get("model") != context.get("model"):
        print(
            "Gemini model changed; resuming completed pages and using the new model "
            "for remaining pages."
        )
    checkpoint["context"] = context
    return checkpoint


def _new_pdf_progress(digest: str, page_count: int) -> dict[str, Any]:
    return {
        "sha256": digest,
        "page_count": page_count,
        "completed_pages": [],
        "missing_items": [],
    }


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "source",
        nargs="?",
        type=Path,
        default=DEFAULT_SOURCE,
        help="Folder containing source PDFs (default: ~/Downloads/Course_files)",
    )
    parser.add_argument(
        "--data",
        type=Path,
        default=DEFAULT_DATA,
        help="Path to data.js (default: project data.js)",
    )
    parser.add_argument(
        "--output",
        type=Path,
        default=DEFAULT_OUTPUT,
        help="Where to write the JSON array of missing items",
    )
    parser.add_argument(
        "--progress",
        type=Path,
        default=None,
        help="Checkpoint file (default: <output-name>.progress.json)",
    )
    parser.add_argument(
        "--batch-size",
        type=int,
        choices=(2, 3, 4),
        default=DEFAULT_BATCH_SIZE,
        help="Rendered pages per Gemini request (2–4; default: 3)",
    )
    parser.add_argument(
        "--delay-seconds",
        type=float,
        default=DEFAULT_DELAY_SECONDS,
        help="Delay between requests (default: 5 seconds)",
    )
    parser.add_argument(
        "--dpi",
        type=int,
        default=DEFAULT_DPI,
        help="PDF rendering resolution (default: 180 DPI)",
    )
    parser.add_argument(
        "--timeout",
        type=float,
        default=120.0,
        help="Gemini request timeout in seconds (default: 120)",
    )
    return parser.parse_args()


def _validate_args(args: argparse.Namespace) -> None:
    if args.delay_seconds < 0:
        raise ValueError("--delay-seconds must not be negative")
    if args.dpi <= 0:
        raise ValueError("--dpi must be greater than zero")
    if args.timeout <= 0:
        raise ValueError("--timeout must be greater than zero")
    if not args.source.is_dir():
        raise FileNotFoundError(f"PDF source folder does not exist: {args.source}")
    if not args.data.is_file():
        raise FileNotFoundError(f"data.js does not exist: {args.data}")
    if not os.environ.get("GEMINI_API_KEY"):
        raise RuntimeError("Set the GEMINI_API_KEY environment variable before running.")


def main() -> int:
    args = parse_args()
    _validate_args(args)
    progress_path = args.progress or args.output.with_name(
        f"{args.output.stem}.progress.json"
    )

    pdf_paths = sorted(
        (
            path
            for path in args.source.rglob("*")
            if path.is_file() and path.suffix.casefold() == ".pdf"
        ),
        key=lambda path: str(path).casefold(),
    )
    if not pdf_paths:
        raise FileNotFoundError(f"No PDF files were found under: {args.source}")

    inventory = read_data_inventory(args.data)
    if not inventory["questions"]:
        raise RuntimeError(f"No question records were found in {args.data}")
    print(
        f"Loaded {len(inventory['questions'])} existing questions and "
        f"{len(inventory['formulas'])} formula entries from {args.data}."
    )

    model = os.environ.get("GEMINI_MODEL", DEFAULT_MODEL)
    context = {
        "data_sha256": _sha256_file(args.data),
        "model": model,
        "dpi": args.dpi,
    }
    checkpoint = _load_checkpoint(progress_path, context)
    pdf_keys: list[str] = []
    for pdf_path in pdf_paths:
        pdf_key = pdf_path.relative_to(args.source).as_posix()
        pdf_keys.append(pdf_key)
        digest = _sha256_file(pdf_path)
        with fitz.open(pdf_path) as document:
            page_count = len(document)
        existing = checkpoint["pdfs"].get(pdf_key)
        if (
            not isinstance(existing, dict)
            or existing.get("sha256") != digest
            or existing.get("page_count") != page_count
            or not isinstance(existing.get("completed_pages"), list)
            or not isinstance(existing.get("missing_items"), list)
        ):
            if existing is not None:
                print(f"PDF changed or checkpoint entry invalid; re-auditing {pdf_key}.")
            checkpoint["pdfs"][pdf_key] = _new_pdf_progress(digest, page_count)

    def save_progress() -> None:
        _write_json_atomically(progress_path, checkpoint)
        _write_json_atomically(args.output, _report_items(checkpoint, pdf_keys))

    save_progress()
    total_pages_checked = 0
    for pdf_index, pdf_path in enumerate(pdf_paths):
        pdf_key = pdf_keys[pdf_index]
        progress = checkpoint["pdfs"][pdf_key]
        completed_pages = {
            page_number
            for page_number in progress["completed_pages"]
            if isinstance(page_number, int)
            and 1 <= page_number <= progress["page_count"]
        }
        progress["completed_pages"] = sorted(completed_pages)
        if completed_pages:
            print(
                f"Resuming {pdf_path.name}: skipping "
                f"{len(completed_pages)} previously checked page(s)."
            )

        def persist_batch(
            page_numbers: list[int],
            batch_items: list[dict[str, Any]],
            pdf_progress: dict[str, Any] = progress,
        ) -> None:
            pdf_progress["completed_pages"] = sorted(
                set(pdf_progress["completed_pages"]).union(page_numbers)
            )
            pdf_progress["missing_items"].extend(batch_items)
            save_progress()

        audit_pdf(
            pdf_path,
            inventory=inventory,
            api_key=os.environ["GEMINI_API_KEY"],
            model=model,
            batch_size=args.batch_size,
            delay_seconds=args.delay_seconds,
            dpi=args.dpi,
            timeout=args.timeout,
            is_last_pdf=pdf_index == len(pdf_paths) - 1,
            completed_pages=completed_pages,
            on_batch_complete=persist_batch,
        )
        total_pages_checked += len(progress["completed_pages"])

    deduplicated = _report_items(checkpoint, pdf_keys)
    _write_json_atomically(args.output, deduplicated)
    _write_json_atomically(progress_path, checkpoint)
    print(f"\nPDF pages checked: {total_pages_checked}")
    print(f"Missing questions/formulas detected: {len(deduplicated)}")
    print(f"Resumable progress saved in: {progress_path}")
    if deduplicated:
        print(f"Review the results in: {args.output}")
    else:
        print("No missing questions or formulas were detected.")
        print(f"Empty audit report written to: {args.output}")
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except (OSError, ValueError, RuntimeError, requests.RequestException) as error:
        print(f"Audit failed: {error}", file=sys.stderr)
        raise SystemExit(1) from error
