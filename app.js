(function () {
  "use strict";

  const data = window.CircuitsData;
  const root = document.getElementById("viewRoot");
  const state = {
    page: "dashboard",
    practiceTab: "lectures",
    questionIndex: 0,
    learnIndex: 0,
    flashIndex: 0,
    flipped: false,
    mock: null,
    chatContext: null,
    chatHistory: []
  };
  const KEYS = {
    progress: "circuits-study-progress-v1",
    scratch: "circuits-study-scratch-v1",
    theme: "circuits-study-theme-v1",
    apiKey: "circuits-study-gemini-key-v1",
    mock: "circuits-study-mock-v1"
  };
  const progress = loadJson(KEYS.progress, { completedLectures: [], completedSections: [], solvedQuestions: [] });
  progress.completedLectures = Array.isArray(progress.completedLectures) ? progress.completedLectures : (progress.completed || []);
  progress.completedSections = Array.isArray(progress.completedSections) ? progress.completedSections : [];
  progress.solvedQuestions = Array.isArray(progress.solvedQuestions) ? progress.solvedQuestions : [];
  const scratch = loadJson(KEYS.scratch, {});

  function loadJson(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) || fallback; }
    catch (error) { console.warn("Could not read saved study data.", error); return fallback; }
  }
  function saveJson(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }
  function mathTypeset(target) {
    if (window.MathJax && typeof window.MathJax.typesetPromise === "function") {
      window.MathJax.typesetPromise(target ? [target] : undefined).catch(function (error) { console.warn("MathJax rendering failed.", error); });
    }
  }
  function toast(message, error) {
    const node = document.createElement("div");
    node.className = "toast" + (error ? " error" : "");
    node.textContent = message;
    document.getElementById("toastRegion").appendChild(node);
    window.setTimeout(function () { node.remove(); }, 4200);
  }
  function updateProgress() {
    const total = data.noteCount || 23;
    const completed = progress.completedLectures.length + progress.completedSections.length;
    const percent = Math.min(100, Math.round(completed / total * 100));
    const count = document.getElementById("sideProgressCount");
    const bar = document.getElementById("sideProgressBar");
    if (count) count.textContent = completed + " / " + total;
    if (bar) bar.style.width = percent + "%";
  }
  function navigate(page) {
    state.page = page;
    document.querySelectorAll("[data-page]").forEach(function (button) {
      button.classList.toggle("active", button.dataset.page === page);
    });
    const names = { dashboard: "Dashboard", learn: "Learn", flashcards: "Flashcards", practice: "Practice hub" };
    document.getElementById("breadcrumbCurrent").textContent = names[page] || "Dashboard";
    if (page === "dashboard") renderDashboard();
    if (page === "learn") renderLearn();
    if (page === "flashcards") renderFlashcards();
    if (page === "practice") renderPractice();
    root.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function pageHeading(eyebrow, title, description, action) {
    return '<div class="page-heading"><div><div class="eyebrow">' + eyebrow + '</div><h1>' + title + '</h1><p>' + description + '</p></div>' + (action || "") + "</div>";
  }
  function renderDashboard() {
    const completed = progress.completedLectures.length + progress.completedSections.length;
    const total = data.noteCount || 23;
    const pct = Math.min(100, Math.round(completed / total * 100));
    root.innerHTML = '<div class="dashboard-hero"><div class="circuit-orbit"></div><div class="hero-content"><div class="eyebrow">YOUR ELECTRIC CIRCUITS WORKSPACE</div><h1>Make every circuit<br>make sense.</h1><p>Your focused space to learn, practice, and feel exam-ready. One concept at a time.</p><div class="hero-actions"><button class="button button-primary" data-page="learn">Continue learning <span>↗</span></button><button class="button button-quiet" data-page="practice">Open practice hub</button></div></div><div class="countdown-card"><div class="countdown-title">TIME UNTIL YOUR EXAM</div><div class="countdown-units" id="countdownUnits"></div><div class="exam-details"><strong>' + escapeHtml(data.examDetails.course) + '</strong><div><span>Date</span><b>' + escapeHtml(data.examDetails.date) + '</b></div><div><span>Time</span><b>' + escapeHtml(data.examDetails.time) + '</b></div></div></div></div>' +
      '<div class="stat-grid"><div class="stat-card"><div class="stat-icon">▤</div><div><strong>' + progress.completedLectures.length + '</strong><span>Lectures completed</span></div></div><div class="stat-card"><div class="stat-icon">▧</div><div><strong>' + progress.completedSections.length + '</strong><span>Sections completed</span></div></div><div class="stat-card"><div class="stat-icon">✓</div><div><strong>' + progress.solvedQuestions.length + '</strong><span>Questions solved</span></div></div><div class="stat-card"><div class="stat-icon">⌁</div><div><strong>' + pct + '%</strong><span>' + completed + ' of ' + total + ' course notes reviewed</span></div></div></div>' +
      '<div class="section-heading"><div><h2>Your study space</h2><p>Pick up where you left off.</p></div></div><div class="quick-grid">' +
      '<button class="quick-card" data-page="learn"><span class="quick-top"><span class="quick-icon">▤</span><span class="quick-arrow">↗</span></span><strong>Learn & understand</strong><small>Clear explanations, formulas, and worked examples.</small></button>' +
      '<button class="quick-card" data-page="flashcards"><span class="quick-top"><span class="quick-icon">▧</span><span class="quick-arrow">↗</span></span><strong>Recall with flashcards</strong><small>Quick practice for the essential laws and theorems.</small></button>' +
      '<button class="quick-card" data-page="practice"><span class="quick-top"><span class="quick-icon">⌁</span><span class="quick-arrow">↗</span></span><strong>Try-first practice</strong><small>Four focused collections. Solutions stay hidden until you ask.</small></button></div>' +
      '<div class="dashboard-lower"><section class="panel"><div class="panel-title"><h3>Learning progress</h3><span>' + pct + '% COMPLETE</span></div><div class="topic-progress">' + data.lectures.map(function (lecture) { const done = progress.completedLectures.includes(lecture.id); return '<div class="topic-row"><div class="topic-row-label"><span>' + escapeHtml(lecture.title) + '</span><span>' + (done ? "Complete" : "Not started") + '</span></div><div class="progress-track"><span style="width:' + (done ? "100" : "0") + '%"></span></div></div>'; }).join("") + '</div></section><section class="panel"><div class="panel-title"><h3>Study activity</h3><span>THIS DEVICE</span></div><div class="recent-list">' + (completed ? '<div class="recent-item"><span class="recent-marker"></span><div><strong>Learning progress saved</strong><small>' + completed + " topic" + (completed === 1 ? "" : "s") + " marked complete</small></div></div>" : '<p class="empty-state">Your completed topics and practice will show up here.</p>') + '<div class="recent-item"><span class="recent-marker" style="background:var(--blue)"></span><div><strong>Course workspace ready</strong><small>' + data.lectures.length + ' starter lessons · ' + data.flashcards.length + ' flashcards</small></div></div></div></section></div>';
    startCountdown();
    mathTypeset(root);
  }
  let countdownInterval;
  function startCountdown() {
    if (countdownInterval) window.clearInterval(countdownInterval);
    function tick() {
      const diff = Math.max(0, new Date(data.examDate).getTime() - Date.now());
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor(diff / 3600000) % 24;
      const minutes = Math.floor(diff / 60000) % 60;
      const seconds = Math.floor(diff / 1000) % 60;
      const values = [[days, "days"], [hours, "hrs"], [minutes, "min"], [seconds, "sec"]];
      const container = document.getElementById("countdownUnits");
      if (container) container.innerHTML = values.map(function (unit) { return '<div class="countdown-unit"><strong>' + String(unit[0]).padStart(2, "0") + '</strong><span>' + unit[1] + "</span></div>"; }).join("");
    }
    tick();
    countdownInterval = window.setInterval(tick, 1000);
  }
  function renderLearn() {
    const lesson = data.lectures[state.learnIndex];
    if (!lesson) { root.innerHTML = "<p>No lesson data available.</p>"; return; }
    const completedList = lesson.sourceType === "section" ? progress.completedSections : progress.completedLectures;
    const done = completedList.includes(lesson.id);
    root.innerHTML = pageHeading("COURSE NOTES · STARTER COLLECTION", "Learn & understand", "Explore the core circuit methods with structured explanations and worked examples.") +
      '<div class="learn-layout"><nav class="topic-list" aria-label="Lessons">' + data.lectures.map(function (entry, index) { return '<button class="topic-choice ' + (index === state.learnIndex ? "active" : "") + '" data-learn-index="' + index + '"><strong>' + escapeHtml(entry.title) + '</strong><small>' + escapeHtml(entry.lecture) + '</small></button>'; }).join("") + '</nav><article class="learn-article"><div class="article-meta"><span>' + escapeHtml(lesson.lecture) + '</span><span>COURSE NOTE</span></div><h2>' + escapeHtml(lesson.title) + '</h2><p class="learn-summary">' + escapeHtml(lesson.summary) + '</p>' + (lesson.image ? '<img class="article-image" src="' + escapeHtml(lesson.image) + '" alt="Course circuit diagram for ' + escapeHtml(lesson.title) + '" loading="lazy">' : "") +
      lesson.sections.map(function (section) { return '<section class="lesson-block"><h3>' + escapeHtml(section.heading) + '</h3><p dir="auto">' + escapeHtml(section.body) + '</p>' + (section.formula ? '<div class="formula-box">$$' + section.formula + "$$</div>" : "") + "</section>"; }).join("") +
      '<section class="example-card"><div class="eyebrow">SEPARATE FROM PRACTICE</div><h3>' + escapeHtml(lesson.example.title) + '</h3><p dir="auto">' + escapeHtml(lesson.example.body) + '</p><ol>' + lesson.example.steps.map(function (step) { return '<li dir="auto">' + escapeHtml(step) + "</li>"; }).join("") + '</ol></section><div class="article-actions"><button class="button button-primary" data-action="toggle-complete" data-lesson="' + escapeHtml(lesson.id) + '">' + (done ? "✓ Completed" : "Mark lesson complete") + '</button><button class="button" data-action="simple-explain" data-lesson="' + escapeHtml(lesson.id) + '">Explain more simply (AI) ↗</button><button class="button button-quiet" data-action="ask-lesson" data-lesson="' + escapeHtml(lesson.id) + '">Ask AI about this lesson</button></div><div class="question-meta" style="margin-top:12px">SOURCE: ' + escapeHtml(lesson.source) + "</div></article></div>";
    mathTypeset(root);
  }
  function renderFlashcards() {
    const card = data.flashcards[state.flashIndex];
    root.innerHTML = pageHeading("ACTIVE RECALL · " + data.flashcards.length + " CARDS", "Flashcards", "Flip through essential laws, theorems, and formulas. Tap the card or press Enter to flip.") +
      '<div class="flashcard-layout"><div class="flashcard-top"><span>FLASHCARD ' + String(state.flashIndex + 1).padStart(2, "0") + " / " + String(data.flashcards.length).padStart(2, "0") + '</span><span>◈ CORE CONCEPTS</span></div><div class="flashcard-scene" role="button" tabindex="0" aria-label="Flip flashcard"><div class="flashcard ' + (state.flipped ? "flipped" : "") + '"><div class="flash-face front"><span class="flash-index">QUESTION</span><div class="flash-symbol">?</div><h2>' + escapeHtml(card.front) + '</h2><span class="flash-hint">Click to reveal answer ↻</span></div><div class="flash-face back"><span class="flash-index">ANSWER</span><div class="flash-symbol">✓</div><p>' + escapeHtml(card.back) + '</p><span class="flash-hint">Click to flip back ↻</span></div></div></div><div class="flash-controls"><button class="button" data-action="flash-prev">← Previous</button><button class="button button-primary" data-action="flash-flip">Flip card</button><button class="button" data-action="flash-next">Next →</button></div><div class="flash-dots">' + data.flashcards.map(function (_, index) { return '<span class="flash-dot ' + (index === state.flashIndex ? "active" : "") + '"></span>'; }).join("") + "</div></div>";
    mathTypeset(root);
  }
  function getQuestions(tab) { return data.questions[tab] || []; }
  function currentQuestion() {
    const questions = getQuestions(state.practiceTab);
    return questions[state.questionIndex] || questions[0];
  }
  function renderPractice() {
    const questions = getQuestions(state.practiceTab);
    if (state.questionIndex >= questions.length) state.questionIndex = Math.max(0, questions.length - 1);
    const question = currentQuestion();
    const mock = state.practiceTab === "exams" && state.mock;
    const headingAction = '<button class="button button-quiet" data-action="settings">⚙ AI setup</button>';
    let markup = pageHeading("TRY FIRST · REVEAL ONLY WHEN READY", "Practice hub", "Four separate collections from your course files. Work it out first; every solution starts hidden.", headingAction);
    markup += '<div class="practice-tabs" role="tablist" aria-label="Practice collection">' + data.practiceTabs.map(function (tab) { return '<button class="practice-tab ' + (tab.id === state.practiceTab ? "active" : "") + '" role="tab" aria-selected="' + (tab.id === state.practiceTab) + '" data-practice-tab="' + tab.id + '"><strong>' + escapeHtml(tab.label) + '</strong><small>' + escapeHtml(tab.sublabel) + "</small></button>"; }).join("") + "</div>";
    if (mock) {
      markup += '<section class="mock-panel"><div><strong>AI mock exam · ' + escapeHtml(mock.title || "Course-modelled paper") + '</strong><small>Time limit: ' + mock.duration + ' minutes · Submit to reveal all solutions</small></div><div class="mock-side"><div class="mock-timer" id="mockTimer"></div>' + (mock.submitted ? '<span class="question-badge">SUBMITTED</span>' : '<button class="button button-small button-primary" data-action="submit-mock">Submit exam</button>') + '</div></section>';
      if (state.mock.submitted) markup += '<div class="mock-submission">Exam submitted. Solutions are now revealed for review.</div>';
    }
    markup += '<div class="practice-toolbar"><span class="question-count">' + (question ? "PROBLEM " + String(state.questionIndex + 1).padStart(2, "0") + " / " + String(questions.length).padStart(2, "0") : "NO PROBLEMS") + '</span><div class="practice-tools">';
    if (state.practiceTab === "exams") markup += '<button class="button button-small" data-action="generate-mock">✦ Generate Mock Exam (AI)</button>';
    markup += '<button class="button button-small button-primary" data-action="generate-extra">✦ Generate Extra Question</button></div></div>';
    if (!question) markup += '<div class="panel empty-state">No questions in this collection yet. Add them in data.js or generate one with AI.</div>';
    else markup += renderQuestion(question, mock);
    root.innerHTML = markup;
    if (mock) startMockTimer();
    mathTypeset(root);
  }
  function renderQuestion(question, mock) {
    const key = state.practiceTab + ":" + question.id;
    const isRevealed = question.revealed || (mock && mock.submitted);
    const isGenerated = question.generated === true;
    return '<article class="question-card"><div class="question-header"><div><div class="question-meta"><span>' + escapeHtml(question.topic) + '</span><span>·</span><span>' + escapeHtml(question.source || "AI-generated practice") + '</span></div><h2>' + escapeHtml(question.title) + '</h2></div><span class="question-badge">' + (isGenerated ? "AI GENERATED" : "TRY FIRST") + '</span></div><div class="question-prompt" dir="auto">' + escapeHtml(question.prompt) + '</div>' + (question.image ? '<img class="question-image" src="' + escapeHtml(question.image) + '" alt="Circuit diagram for ' + escapeHtml(question.title) + '" loading="lazy" onerror="this.hidden=true">' : "") +
      '<section class="required-box"><h3>Required <span>/ المطاليب</span></h3><ul>' + (question.required || []).map(function (item) { return '<li dir="auto">' + escapeHtml(item) + "</li>"; }).join("") + "</ul></section>" +
      '<div class="scratch-area"><label for="scratch-' + escapeHtml(question.id) + '">Your working / scratchpad</label><textarea id="scratch-' + escapeHtml(question.id) + '" data-scratch-key="' + escapeHtml(key) + '" placeholder="Write your setup, equations, or notes here...">' + escapeHtml(scratch[key] || "") + '</textarea><div class="scratch-saved">Saved automatically on this device</div></div>' +
      '<div class="solution-wrap">' + (isRevealed ? '<section class="solution-details"><h3>Solution & answer</h3><ol>' + (question.solution || []).map(function (step) { return '<li dir="auto">' + escapeHtml(step) + "</li>"; }).join("") + "</ol></section>" : '<button class="button button-primary" data-action="show-solution" data-question="' + escapeHtml(question.id) + '">Show Solution / إظهار الحل</button>') + '</div><div class="question-actions"><button class="button button-small" data-action="mark-solved" data-question="' + escapeHtml(question.id) + '">' + (progress.solvedQuestions.includes(question.id) ? "✓ Marked solved" : "Mark as solved") + "</button>" + (state.practiceTab === "sections" ? '<button class="button button-small" data-action="mark-section" data-question="' + escapeHtml(question.id) + '">' + (progress.completedSections.includes(question.id) ? "✓ Section reviewed" : "Mark section complete") + "</button>" : "") + '<button class="button button-small" data-action="ask-question" data-question="' + escapeHtml(question.id) + '">Ask AI about this problem ↗</button>' +
      (getQuestions(state.practiceTab).length > 1 ? '<button class="button button-small button-quiet" data-action="next-question">Next problem →</button>' : "") + "</div></article>";
  }
  function startMockTimer() {
    const mock = state.mock;
    if (!mock || mock.submitted) return;
    if (mock.endsAt == null) {
      mock.endsAt = Date.now() + mock.duration * 60000;
      saveJson(KEYS.mock, mock);
    }
    function tick() {
      if (!state.mock || state.mock.id !== mock.id) { window.clearInterval(mock.interval); return; }
      const node = document.getElementById("mockTimer");
      const remaining = Math.max(0, mock.endsAt - Date.now());
      const minutes = Math.floor(remaining / 60000);
      const seconds = Math.floor(remaining / 1000) % 60;
      if (node) node.textContent = String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
      if (remaining <= 0) submitMock(true);
    }
    if (mock.interval) window.clearInterval(mock.interval);
    mock.interval = window.setInterval(tick, 1000);
    tick();
  }
  function submitMock(auto) {
    if (!state.mock || state.mock.submitted) return;
    state.mock.submitted = true;
    if (state.mock.interval) window.clearInterval(state.mock.interval);
    saveJson(KEYS.mock, state.mock);
    toast(auto ? "Time is up. Mock exam submitted; solutions are revealed." : "Mock exam submitted. Solutions are now revealed.");
    if (state.page === "practice") renderPractice();
  }
  function markComplete(lessonId) {
    const lesson = data.lectures.find(function (item) { return item.id === lessonId; });
    if (!lesson) return;
    const list = lesson.sourceType === "section" ? progress.completedSections : progress.completedLectures;
    if (list.includes(lessonId)) {
      if (lesson.sourceType === "section") progress.completedSections = list.filter(function (id) { return id !== lessonId; });
      else progress.completedLectures = list.filter(function (id) { return id !== lessonId; });
    } else list.push(lessonId);
    saveJson(KEYS.progress, progress);
    updateProgress();
    renderLearn();
  }
  function markSectionComplete(questionId) {
    if (!progress.completedSections.includes(questionId)) progress.completedSections.push(questionId);
    saveJson(KEYS.progress, progress);
    updateProgress();
    renderPractice();
  }
  function showSolution(questionId) {
    const question = getQuestions(state.practiceTab).find(function (entry) { return entry.id === questionId; });
    if (!question) return;
    question.revealed = true;
    renderPractice();
  }
  function markQuestionSolved(questionId) {
    if (!progress.solvedQuestions.includes(questionId)) progress.solvedQuestions.push(questionId);
    saveJson(KEYS.progress, progress);
    updateProgress();
    renderPractice();
  }
  function openSettings() {
    document.getElementById("apiKeyInput").value = localStorage.getItem(KEYS.apiKey) || "";
    document.getElementById("settingsStatus").textContent = "";
    document.getElementById("settingsDialog").showModal();
  }
  function getApiKey() {
    const key = localStorage.getItem(KEYS.apiKey);
    if (!key) { openSettings(); toast("Add your Gemini API key in AI settings to use AI features."); return null; }
    return key;
  }
  async function gemini(prompt, history) {
    const key = getApiKey();
    if (!key) throw new Error("A Google Gemini API key is required. Add one in AI settings.");
    const contents = (history || []).map(function (message) { return { role: message.role, parts: [{ text: message.text }] }; });
    contents.push({ role: "user", parts: [{ text: prompt }] });
    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({ contents: contents, systemInstruction: { parts: [{ text: data.aiCourseContext + " Respond in clear Arabic with English technical terms as appropriate. Be accurate, concise, and do not invent facts missing from the source." }] }, generationConfig: { temperature: 0.55 } })
    });
    let result;
    try { result = await response.json(); } catch (error) { throw new Error("Gemini returned an unreadable response. Check your connection and try again."); }
    if (!response.ok) {
      const detail = result && result.error && result.error.message ? result.error.message : "Request failed (" + response.status + ").";
      throw new Error(detail);
    }
    const text = result && result.candidates && result.candidates[0] && result.candidates[0].content && result.candidates[0].content.parts
      ? result.candidates[0].content.parts.map(function (part) { return part.text || ""; }).join("").trim()
      : "";
    if (!text) throw new Error("Gemini did not return an explanation. Try a more specific prompt.");
    return text;
  }
  function openChat(context, label) {
    state.chatContext = context;
    state.chatHistory = [];
    document.getElementById("chatContext").textContent = label;
    document.getElementById("chatMessages").innerHTML = "";
    document.getElementById("chatDialog").showModal();
    document.getElementById("chatInput").focus();
  }
  async function askChat(event) {
    event.preventDefault();
    const input = document.getElementById("chatInput");
    const prompt = input.value.trim();
    if (!prompt) return;
    const messages = document.getElementById("chatMessages");
    const addMessage = function (text, type) {
      const node = document.createElement("div");
      node.className = "chat-message " + type;
      node.textContent = text;
      messages.appendChild(node);
      messages.scrollTop = messages.scrollHeight;
      return node;
    };
    input.value = "";
    addMessage(prompt, "user");
    const pending = addMessage("Thinking through the course method…", "pending");
    try {
      const reply = await gemini("Course context:\n" + state.chatContext + "\n\nStudent question:\n" + prompt, state.chatHistory);
      pending.remove();
      addMessage(reply, "assistant");
      state.chatHistory.push({ role: "user", text: prompt }, { role: "model", text: reply });
      mathTypeset(messages);
    } catch (error) {
      pending.remove();
      addMessage("Could not get an answer: " + error.message, "assistant");
    }
  }
  async function explainSimply(lesson) {
    const context = lesson.title + "\n" + lesson.summary + "\n" + lesson.sections.map(function (section) { return section.heading + ": " + section.body + (section.formula ? " Formula: " + section.formula : ""); }).join("\n");
    openChat(context, "Explaining simply: " + lesson.title);
    document.getElementById("chatInput").value = "Explain this lesson more simply, one idea at a time, and give a small example.";
    document.getElementById("chatInput").focus();
  }
  function parseJsonPayload(text) {
    const cleaned = text.replace(/```(?:json)?/gi, "").replace(/```/g, "").trim();
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start < 0 || end <= start) throw new Error("AI response was not valid JSON. Please try generating again.");
    try { return JSON.parse(cleaned.slice(start, end + 1)); }
    catch (error) { throw new Error("AI response contained invalid JSON. Please generate again."); }
  }
  async function generateExtra(button) {
    const tab = state.practiceTab;
    const label = data.practiceTabs.find(function (entry) { return entry.id === tab; }).label;
    const existing = getQuestions(tab);
    const context = existing.map(function (question) { return question.title + ": " + question.prompt + " Required: " + question.required.join("; "); }).join("\n");
    button.disabled = true;
    button.textContent = "Creating a problem…";
    try {
      const output = await gemini("Create ONE new original practice problem for the " + label + " collection, on the same current course topic. Do not copy the existing problem. Use only the course methods below. Include clear given values and enough data to solve. Return JSON only with keys title, topic, prompt, required (array of 2-4 strings), solution (array of short ordered strings). Keep solution out of the prompt. Existing topic examples:\n" + context, []);
      const item = parseJsonPayload(output);
      if (typeof item.title !== "string" || typeof item.prompt !== "string" || !Array.isArray(item.required) || !item.required.length || !Array.isArray(item.solution) || !item.solution.length) throw new Error("Generated problem is missing a required field. Try again.");
      item.id = "ai-" + Date.now();
      item.generated = true;
      item.source = "AI-generated · " + label;
      item.revealed = false;
      existing.push(item);
      state.questionIndex = existing.length - 1;
      renderPractice();
      toast("A new try-first problem is ready. Its solution is hidden.");
    } catch (error) { toast(error.message, true); button.disabled = false; button.textContent = "✦ Generate Extra Question"; }
  }
  async function generateMock(button) {
    const existing = data.questions.exams;
    const sourceQuestions = existing.map(function (question) { return question.title + "\n" + question.prompt + "\nRequired: " + question.required.join("; "); }).join("\n\n");
    button.disabled = true;
    button.textContent = "Building your exam…";
    try {
      const output = await gemini("Generate a full 5-question timed mock exam modeled on this Electric Circuits course and the past-exam/question-bank style. It must cover a reasonable mix of KCL/nodal, KVL/mesh, Thevenin, power/sign convention, and sinusoidal impedance where appropriate. Every question must have enough explicit numerical information to solve without an unavailable diagram. Return JSON only: {\"title\":\"...\",\"duration\":45,\"questions\":[{\"title\":\"...\",\"topic\":\"...\",\"prompt\":\"...\",\"required\":[\"...\"],\"solution\":[\"...\"]}]}. Solutions must be stepwise, and not embedded in prompts. Course examples:\n" + sourceQuestions, []);
      const exam = parseJsonPayload(output);
      if (!Array.isArray(exam.questions) || exam.questions.length !== 5 || exam.questions.some(function (q) { return typeof q.prompt !== "string" || !Array.isArray(q.required) || !q.required.length || !Array.isArray(q.solution) || !q.solution.length; })) {
        throw new Error("The generated mock exam did not contain five complete questions. Please try again.");
      }
      exam.duration = Math.max(10, Math.min(180, Number(exam.duration) || 45));
      exam.id = "mock-" + Date.now();
      exam.submitted = false;
      exam.endsAt = Date.now() + exam.duration * 60000;
      state.mock = exam;
      data.questions.exams = exam.questions.map(function (question, index) {
        question.id = "mock-q-" + index;
        question.topic = question.topic || "Mock Exam";
        question.source = "AI Mock Exam";
        question.generated = true;
        question.revealed = false;
        return question;
      });
      state.questionIndex = 0;
      saveJson(KEYS.mock, { id: exam.id, title: exam.title, duration: exam.duration, endsAt: exam.endsAt, submitted: false, questions: data.questions.exams });
      renderPractice();
      toast("Your 5-question mock exam is ready. Timer started.");
    } catch (error) { toast(error.message, true); button.disabled = false; button.textContent = "✦ Generate Mock Exam (AI)"; }
  }
  function init() {
    const savedTheme = localStorage.getItem(KEYS.theme) || "dark";
    document.documentElement.dataset.theme = savedTheme;
    document.getElementById("themeIcon").textContent = savedTheme === "dark" ? "☼" : "☾";
    document.getElementById("todayLabel").textContent = new Intl.DateTimeFormat("en", { weekday: "short", month: "short", day: "numeric" }).format(new Date()).toUpperCase();
    const savedMock = loadJson(KEYS.mock, null);
    if (savedMock && !savedMock.submitted && Array.isArray(savedMock.questions) && savedMock.questions.length === 5 && savedMock.endsAt > Date.now()) {
      state.mock = savedMock;
      data.questions.exams = savedMock.questions;
    } else if (savedMock) localStorage.removeItem(KEYS.mock);
    updateProgress();
    renderDashboard();

    document.addEventListener("click", function (event) {
      const target = event.target.closest("[data-page], [data-action], [data-practice-tab], [data-learn-index], .flashcard-scene");
      if (!target) return;
      if (target.classList.contains("flashcard-scene")) { state.flipped = !state.flipped; renderFlashcards(); return; }
      if (target.dataset.page) { navigate(target.dataset.page); return; }
      if (target.dataset.practiceTab) {
        if (state.practiceTab === "exams" && state.mock && !state.mock.submitted) {
          const leave = window.confirm("Leave the active mock exam? Its timer will keep running.");
          if (!leave) return;
        }
        state.practiceTab = target.dataset.practiceTab;
        state.questionIndex = 0;
        renderPractice();
        return;
      }
      if (target.dataset.learnIndex != null) { state.learnIndex = Number(target.dataset.learnIndex); renderLearn(); return; }
      const action = target.dataset.action;
      if (action === "settings") openSettings();
      if (action === "theme") {
        const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        document.documentElement.dataset.theme = theme;
        localStorage.setItem(KEYS.theme, theme);
        document.getElementById("themeIcon").textContent = theme === "dark" ? "☼" : "☾";
      }
      if (action === "toggle-complete") markComplete(target.dataset.lesson);
      if (action === "mark-section") markSectionComplete(target.dataset.question);
      if (action === "mark-solved") markQuestionSolved(target.dataset.question);
      if (action === "show-solution") showSolution(target.dataset.question);
      if (action === "flash-prev") { state.flashIndex = (state.flashIndex + data.flashcards.length - 1) % data.flashcards.length; state.flipped = false; renderFlashcards(); }
      if (action === "flash-next") { state.flashIndex = (state.flashIndex + 1) % data.flashcards.length; state.flipped = false; renderFlashcards(); }
      if (action === "flash-flip") { state.flipped = !state.flipped; renderFlashcards(); }
      if (action === "next-question") { state.questionIndex = (state.questionIndex + 1) % getQuestions(state.practiceTab).length; renderPractice(); }
      if (action === "generate-extra") generateExtra(target);
      if (action === "generate-mock") generateMock(target);
      if (action === "submit-mock") submitMock(false);
      if (action === "close-chat") document.getElementById("chatDialog").close();
      if (action === "ask-question") {
        const question = getQuestions(state.practiceTab).find(function (item) { return item.id === target.dataset.question; });
        if (question) openChat(question.title + "\n" + question.prompt + "\nRequired: " + question.required.join("; ") + (question.revealed ? "\nSolution: " + question.solution.join("\n") : "\nSolution is currently hidden. Do not reveal it unless the student specifically asks."), question.title + " · " + question.topic);
      }
      if (action === "ask-lesson" || action === "simple-explain") {
        const lesson = data.lectures.find(function (item) { return item.id === target.dataset.lesson; });
        if (lesson && action === "simple-explain") explainSimply(lesson);
        if (lesson && action === "ask-lesson") openChat(lesson.title + "\n" + lesson.sections.map(function (section) { return section.heading + ": " + section.body + (section.formula ? " Formula: " + section.formula : ""); }).join("\n"), lesson.title + " · " + lesson.lecture);
      }
    });

    document.addEventListener("input", function (event) {
      if (event.target.matches("[data-scratch-key]")) {
        scratch[event.target.dataset.scratchKey] = event.target.value;
        saveJson(KEYS.scratch, scratch);
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.target.closest && event.target.closest(".flashcard-scene") && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); state.flipped = !state.flipped; renderFlashcards(); }
    });

    document.getElementById("toggleKeyVisibility").addEventListener("click", function () {
      const input = document.getElementById("apiKeyInput");
      input.type = input.type === "password" ? "text" : "password";
      this.textContent = input.type === "password" ? "Show" : "Hide";
    });
    document.getElementById("saveSettings").addEventListener("click", function () {
      const value = document.getElementById("apiKeyInput").value.trim();
      if (value) localStorage.setItem(KEYS.apiKey, value);
      else localStorage.removeItem(KEYS.apiKey);
      document.getElementById("settingsStatus").textContent = "Preferences saved on this device.";
      toast("AI preferences saved.");
    });
    document.getElementById("removeApiKey").addEventListener("click", function () {
      localStorage.removeItem(KEYS.apiKey);
      document.getElementById("apiKeyInput").value = "";
      document.getElementById("settingsStatus").textContent = "API key removed from this device.";
    });
    document.getElementById("chatForm").addEventListener("submit", askChat);
    document.getElementById("settingsDialog").addEventListener("click", function (event) { if (event.target === this) this.close(); });
    document.getElementById("chatDialog").addEventListener("click", function (event) { if (event.target === this) this.close(); });
  }
  init();
}());
