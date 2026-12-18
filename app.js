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
    examDuration: 60,
    chatContext: null,
    chatHistory: [],
    hints: {}
  };
  const sourcePastExams = data.questions.pastExams.slice();
  const KEYS = {
    progress: "circuits-study-progress-v1",
    scratch: "circuits-study-scratch-v1",
    theme: "circuits-study-palette-v1",
    themeMode: "circuits-study-theme-mode-v1",
    legacyTheme: "circuits-study-theme-v1",
    language: "circuits-study-language-v1",
    apiKey: "circuits-study-gemini-key-v1",
    model: "circuits-study-gemini-model-v1",
    mock: "circuits-study-mock-v1"
  };
  const GEMINI_MODELS = ["gemini-3.5-flash-lite", "gemini-3.6-flash", "gemini-3.8-flash", "gemini-4-hydrogen"];
  const DEFAULT_GEMINI_MODEL = "gemini-3.5-flash-lite";
  const GEMINI_TIMEOUT_MS = 30000;
  const GEMINI_UNAVAILABLE_MESSAGE = "Gemini is busy or temporarily unavailable. Please switch to another model in AI & preferences and try again.";
  const UI_AR = {
    "Lime Dark": "ليموني داكن",
    "Ocean Blue": "أزرق المحيط",
    "Midnight Purple": "بنفسجي منتصف الليل",
    "Warm Amber": "كهرماني دافئ",
    "Clean Light": "فاتح نقي",
    "Choose a color theme": "اختر سمة الألوان",
    "Print / Save PDF": "طباعة / حفظ PDF",
    "Ask AI for a Hint": "اطلب تلميحاً من الذكاء الاصطناعي",
    "AI Hint": "تلميح الذكاء الاصطناعي",
    "Add a Google Gemini API key to get a hint.": "أضف مفتاح Google Gemini API للحصول على تلميح.",
    "Open AI settings": "افتح إعدادات الذكاء الاصطناعي",
    "Getting a hint…": "جارٍ إعداد تلميح…",
    "Could not get a hint:": "تعذّر الحصول على تلميح:",
    "Close image preview": "إغلاق معاينة الصورة",
    "Image preview": "معاينة الصورة",
    "Image zoom controls": "أدوات تكبير الصورة",
    "Open image preview": "فتح معاينة الصورة",
    "Zoom out": "تصغير",
    "Reset zoom": "إعادة ضبط التكبير",
    "Zoom in": "تكبير",
    "Gemini model": "نموذج Gemini",
    "Gemini is busy or temporarily unavailable. Please switch to another model in AI & preferences and try again.": "Gemini مشغول أو غير متاح مؤقتاً. يُرجى التبديل إلى نموذج آخر من إعدادات الذكاء الاصطناعي ثم المحاولة مجدداً.",
    "Switch to light mode": "التبديل إلى الوضع الفاتح",
    "Switch to dark mode": "التبديل إلى الوضع الداكن",
    "WORKSPACE": "مساحة الدراسة",
    "YOUR PROGRESS": "إنجازك",
    "Notes reviewed": "ملاحظات تمت مراجعتها",
    "Keep building your course progress.": "واصل التقدم في دراسة المقرر.",
    "Your progress is saved locally": "يُحفظ تقدمك على هذا الجهاز",
    "AI & preferences": "الذكاء الاصطناعي والإعدادات",
    "AI settings": "إعدادات AI",
    "Dashboard": "الرئيسية",
    "Learn": "التعلّم",
    "Flashcards": "البطاقات التعليمية",
    "Practice hub": "مركز التدريب",
    "Home": "الرئيسية",
    "Cards": "البطاقات",
    "Practice": "التدريب",
    "YOUR ELECTRIC CIRCUITS WORKSPACE": "مساحة دراسة الدوائر الكهربائية",
    "Make every circuit": "افهم كل دائرة",
    "make sense.": "بوضوح.",
    "Your focused space to learn, practice, and feel exam-ready. One concept at a time.": "مساحتك للتعلّم والتدرب والاستعداد للاختبار، مفهوماً واحداً في كل مرة.",
    "Continue learning": "تابع التعلّم",
    "Open practice hub": "افتح مركز التدريب",
    "TIME UNTIL YOUR EXAM": "الوقت المتبقي للاختبار",
    "days": "يوم",
    "hrs": "ساعة",
    "min": "دقيقة",
    "sec": "ثانية",
    "Date": "التاريخ",
    "Time": "الوقت",
    "Lectures completed": "محاضرات مكتملة",
    "Sections completed": "سكاشن مكتملة",
    "Questions solved": "مسائل محلولة",
    "course notes reviewed": "من ملاحظات المقرر تمت مراجعتها",
    "Your study space": "مساحة دراستك",
    "Pick up where you left off.": "تابع من حيث توقفت.",
    "Learn & understand": "تعلّم وافهم",
    "Clear explanations, formulas, and worked examples.": "شروحات واضحة وقوانين وأمثلة محلولة.",
    "Recall with flashcards": "راجع بالبطاقات التعليمية",
    "Quick practice for the essential laws and theorems.": "تدريب سريع على القوانين والنظريات الأساسية.",
    "Try-first practice": "تدرّب أولاً",
    "Four focused collections. Solutions stay hidden until you ask.": "أربعة أقسام للتدريب. تظل الحلول مخفية حتى تطلب إظهارها.",
    "Learning progress": "تقدم التعلّم",
    "COMPLETE": "مكتمل",
    "Complete": "مكتمل",
    "Not started": "لم يبدأ",
    "Study activity": "نشاط الدراسة",
    "THIS DEVICE": "هذا الجهاز",
    "Learning progress saved": "تم حفظ تقدم التعلّم",
    "topic": "موضوع",
    "topics": "موضوعات",
    "marked complete": "تم تحديدها كمكتملة",
    "Your completed topics and practice will show up here.": "ستظهر هنا الموضوعات المكتملة وأنشطتك التدريبية.",
    "Course workspace ready": "مساحة المقرر جاهزة",
    "starter lessons ·": "دروس تمهيدية ·",
    "flashcards": "بطاقات تعليمية",
    "COURSE NOTES · STARTER COLLECTION": "ملاحظات المقرر · مجموعة تمهيدية",
    "Explore the core circuit methods with structured explanations and worked examples.": "استكشف طرق تحليل الدوائر مع شروحات منظمة وأمثلة محلولة.",
    "COURSE NOTE": "ملاحظة للمقرر",
    "SEPARATE FROM PRACTICE": "شرح مستقل عن التدريب",
    "✓ Completed": "✓ مكتمل",
    "Mark lesson complete": "حدّد الدرس كمكتمل",
    "Explain more simply (AI) ↗": "اشرحها ببساطة (ذكاء اصطناعي) ↗",
    "Ask AI about this lesson": "اسأل الذكاء الاصطناعي عن الدرس",
    "SOURCE:": "المصدر:",
    "ACTIVE RECALL ·": "مراجعة نشطة ·",
    "CARDS": "بطاقات",
    "FLASHCARD": "بطاقة تعليمية",
    "Flip through essential laws, theorems, and formulas. Tap the card or press Enter to flip.": "راجع القوانين والنظريات والمعادلات الأساسية. اضغط البطاقة أو Enter لقلبها.",
    "CORE CONCEPTS": "مفاهيم أساسية",
    "QUESTION": "سؤال",
    "ANSWER": "إجابة",
    "Click to reveal answer ↻": "اضغط لإظهار الإجابة ↻",
    "Click to flip back ↻": "اضغط للعودة ↻",
    "← Previous": "← السابق",
    "Flip card": "اقلب البطاقة",
    "Next →": "التالي →",
    "TRY FIRST · REVEAL ONLY WHEN READY": "جرّب أولاً · أظهر الحل عندما تكون مستعداً",
    "Work it out first; every solution starts hidden.": "حاول حل المسألة أولاً؛ جميع الحلول مخفية.",
    "Four separate collections from your course files. Work it out first; every solution starts hidden.": "أربعة أقسام منفصلة من ملفات المقرر. حاول أولاً؛ جميع الحلول مخفية.",
    "AI setup": "إعداد الذكاء الاصطناعي",
    "AI mock exam ·": "اختبار تجريبي بالذكاء الاصطناعي ·",
    "Past exam": "اختبار سابق",
    "Course-modelled paper": "اختبار وفق نمط المقرر",
    "Time limit": "المدة",
    "Exam duration": "مدة الاختبار",
    "minutes": "دقيقة",
    "answered": "تمت الإجابة",
    "Time remaining": "الوقت المتبقي",
    "Exam questions": "أسئلة الاختبار",
    "Question": "السؤال",
    "Flagged for review": "معلّم للمراجعة",
    "Flag for review": "علّم للمراجعة",
    "Choose one answer": "اختر إجابة واحدة",
    "Correct answer": "الإجابة الصحيحة",
    "Your answer is incorrect": "إجابتك غير صحيحة",
    "Incorrect answer": "إجابة غير صحيحة",
    "No answer selected": "لم يتم اختيار إجابة",
    "Step-by-step explanation": "شرح خطوة بخطوة",
    "Score": "النتيجة",
    "Previous": "السابق",
    "Next": "التالي",
    "Start Exam Mode": "ابدأ وضع الاختبار",
    "Preparing past exam…": "جارٍ إعداد الاختبار السابق…",
    "Past exam is ready. Timer started.": "الاختبار السابق جاهز. بدأ المؤقت.",
    "Exit exam": "إنهاء الاختبار",
    "Time limit:": "المدة:",
    "minutes · Submit to reveal all solutions": "دقيقة · سلّم الاختبار لإظهار الحلول",
    "SUBMITTED": "تم التسليم",
    "Submit exam": "تسليم الاختبار",
    "Exam submitted. Solutions are now revealed for review.": "تم تسليم الاختبار. ظهرت الحلول للمراجعة.",
    "PROBLEM": "مسألة",
    "NO PROBLEMS": "لا توجد مسائل",
    "✦ Generate Mock Exam (AI)": "✦ أنشئ اختباراً تجريبياً",
    "✦ Generate Extra Question": "✦ أنشئ سؤالاً إضافياً",
    "No questions in this collection yet. Add them in data.js or generate one with AI.": "لا توجد أسئلة في هذا القسم حالياً. أضفها إلى مجموعة البيانات أو أنشئ سؤالاً بالذكاء الاصطناعي.",
    "AI GENERATED": "مولّد بالذكاء الاصطناعي",
    "TRY FIRST": "جرّب أولاً",
    "Circuit diagram for": "مخطط الدائرة لـ",
    "Required": "المطلوب",
    "Your working / scratchpad": "مسودة الحل / مساحة الكتابة",
    "Write your setup, equations, or notes here...": "اكتب خطواتك أو معادلاتك أو ملاحظاتك هنا...",
    "Saved automatically on this device": "يُحفظ تلقائياً على هذا الجهاز",
    "Solution & answer": "الحل والإجابة",
    "Show Solution / إظهار الحل": "إظهار الحل",
    "✓ Marked solved": "✓ تم الحل",
    "Mark as solved": "حدّدها كمحلولة",
    "✓ Section reviewed": "✓ تمت مراجعة السكشن",
    "Mark section complete": "حدّد السكشن كمكتمل",
    "Ask AI about this problem ↗": "اسأل الذكاء الاصطناعي عن المسألة ↗",
    "Next problem →": "المسألة التالية →",
    "SETTINGS": "الإعدادات",
    "PERSONALIZE YOUR WORKSPACE": "خصّص مساحة دراستك",
    "Google Gemini API key": "مفتاح Google Gemini API",
    "Paste your API key": "ألصق مفتاح API هنا",
    "Show": "إظهار",
    "Hide": "إخفاء",
    "Saved only in this browser's localStorage. The key is sent directly to Google when you use AI features.": "يُحفظ المفتاح في localStorage بهذا المتصفح فقط، ويُرسل مباشرة إلى Google عند استخدام ميزات الذكاء الاصطناعي.",
    "Get a free key ↗": "احصل على مفتاح مجاني ↗",
    "AI responses are generated from the course context, but always verify calculations against your notes.": "تُنشأ الإجابات اعتماداً على محتوى المقرر؛ تحقّق دائماً من الحسابات بمراجعة ملاحظاتك.",
    "Remove key": "إزالة المفتاح",
    "Save preferences": "حفظ الإعدادات",
    "COURSE-CONTEXT ASSISTANT": "مساعد يعتمد على محتوى المقرر",
    "Ask your AI tutor": "اسأل المعلّم الذكي",
    "Ask about a step, law, or concept...": "اسأل عن خطوة أو قانون أو مفهوم...",
    "Send ↗": "إرسال ↗",
    "Answers are based on your current course context and may need verification.": "تعتمد الإجابات على محتوى مقررك وقد تحتاج إلى التحقق.",
    "Preferences saved on this device.": "تم حفظ الإعدادات على هذا الجهاز.",
    "AI preferences saved.": "تم حفظ إعدادات الذكاء الاصطناعي.",
    "Creating a problem…": "جارٍ إنشاء مسألة…",
    "A new try-first problem is ready. Its solution is hidden.": "المسألة الجديدة جاهزة. حلّها مخفي.",
    "Time is up. Exam submitted; solutions are revealed.": "انتهى الوقت. تم تسليم الاختبار وإظهار الحلول.",
    "Exam submitted. Solutions are now revealed.": "تم تسليم الاختبار وإظهار الحلول.",
    "Toggle light and dark mode": "التبديل بين الوضع الفاتح والداكن",
    "Toggle theme": "تبديل السمة",
    "Switch language": "تبديل اللغة",
    "Close settings": "إغلاق الإعدادات",
    "Close tutor": "إغلاق المعلّم",
    "Flip flashcard": "اقلب البطاقة التعليمية",
    "Lecture PDFs": "ملفات المحاضرات",
    "Section PDFs": "ملفات السكاشن",
    "Finals & reviews": "الاختبارات والمراجعات",
    "Lectures": "المحاضرات",
    "Sections": "السكاشن",
    "Question Bank": "بنك الأسئلة",
    "Past Exams": "الاختبارات السابقة",
    "STUDY WORKSPACE": "مساحة الدراسة",
    "Engineering student": "طالب هندسة",
    "ELE 141 · Circuits": "ELE 141 · دوائر كهربائية",
    "Main navigation": "التنقل الرئيسي",
    "Circuits Study home": "الرئيسية · دراسة الدوائر",
    "Exam submitted. Solutions are now revealed for review.": "تم تسليم الاختبار. ظهرت الحلول للمراجعة.",
    "minutes · Submit to reveal all solutions": "دقيقة · سلّم الاختبار لإظهار الحلول",
    "Time limit:": "المدة:",
    "PROBLEM": "مسألة",
    "SOURCE:": "المصدر:",
    "Time is up. Mock exam submitted; solutions are revealed.": "انتهى الوقت. تم تسليم الاختبار وإظهار الحلول.",
    "Building your exam…": "جارٍ إعداد الاختبار…",
    "Thinking through the course method…": "جارٍ التفكير في طريقة الحل…",
    "Could not get an answer:": "تعذّر الحصول على إجابة:",
    "API key removed from this device.": "تمت إزالة مفتاح API من هذا الجهاز.",
    "No lesson data available.": "لا تتوفر بيانات لهذا الدرس.",
    "AI-generated practice": "تدريب مولّد بالذكاء الاصطناعي"
  };
  const UI_EN = Object.keys(UI_AR).reduce(function (result, english) {
    result[UI_AR[english]] = english;
    return result;
  }, {});
  const IMAGE_ZOOM_MIN = 1;
  const IMAGE_ZOOM_MAX = 5;
  const IMAGE_ZOOM_STEP = 0.25;
  let imageZoom = IMAGE_ZOOM_MIN;
  let imagePanX = 0;
  let imagePanY = 0;
  let imageDrag = null;
  function uiText(value) {
    const dictionary = language === "ar" ? UI_AR : UI_EN;
    return dictionary[value] || value;
  }
  let language = localStorage.getItem(KEYS.language) === "ar" ? "ar" : "en";
  const THEME_OPTIONS = ["lime-dark", "ocean-blue", "midnight-purple", "warm-amber", "clean-light"];
  const savedTheme = localStorage.getItem(KEYS.theme);
  let selectedTheme = THEME_OPTIONS.includes(savedTheme) ? savedTheme : "lime-dark";
  const legacyMode = localStorage.getItem(KEYS.legacyTheme);
  let themeMode = localStorage.getItem(KEYS.themeMode) || (legacyMode === "light" ? "light" : "dark");
  if (themeMode !== "light" && themeMode !== "dark") themeMode = "dark";
  function applyTheme() {
    document.documentElement.dataset.theme = selectedTheme;
    document.documentElement.dataset.mode = themeMode;
    const themeColors = {
      "lime-dark": themeMode === "dark" ? "#101311" : "#f3f5ef",
      "ocean-blue": themeMode === "dark" ? "#081521" : "#f3f5ef",
      "midnight-purple": themeMode === "dark" ? "#151320" : "#f3f5ef",
      "warm-amber": themeMode === "dark" ? "#1a1712" : "#f3f5ef",
      "clean-light": themeMode === "light" ? "#f3f5ef" : "#111827"
    };
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.content = themeColors[selectedTheme];
    const picker = document.getElementById("themePicker");
    if (picker) picker.value = selectedTheme;
    const icon = document.getElementById("themeIcon");
    if (icon) icon.textContent = themeMode === "dark" ? "☼" : "☾";
    const toggle = document.querySelector(".theme-toggle");
    if (toggle) {
      const label = themeMode === "dark" ? "Switch to light mode" : "Switch to dark mode";
      toggle.setAttribute("aria-label", uiText(label));
      toggle.setAttribute("title", uiText(label));
    }
  }
  function localizeEntry(entry, collection, key) {
    if (language !== "ar") return entry;
    const translated = data.translations && data.translations.ar && data.translations.ar[collection]
      ? data.translations.ar[collection][key]
      : null;
    return translated ? Object.assign({}, entry, translated) : entry;
  }
  function applyLanguage() {
    const arabic = language === "ar";
    document.documentElement.lang = arabic ? "ar" : "en";
    document.documentElement.dir = arabic ? "rtl" : "ltr";
    document.documentElement.dataset.language = language;
    document.title = arabic ? "دراسة الدوائر — الدوائر الكهربائية" : "Circuits Study — Electric Circuits";
    const toggle = document.getElementById("languageToggle");
    if (toggle) {
      toggle.textContent = arabic ? "AR / EN" : "EN / AR";
      toggle.setAttribute("aria-label", arabic ? "التبديل إلى الإنجليزية" : "Switch language to Arabic");
      toggle.setAttribute("title", arabic ? "التبديل إلى الإنجليزية" : "Switch language to Arabic");
    }
    const picker = document.getElementById("themePicker");
    if (picker) {
      picker.setAttribute("aria-label", arabic ? "اختر سمة الألوان" : "Choose a color theme");
      Array.from(picker.options).forEach(function (option) {
        option.textContent = uiText(option.dataset.label || option.value);
      });
      applyTheme();
    }
    const dictionary = arabic ? UI_AR : UI_EN;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const dictionaryKeys = Object.keys(dictionary).sort(function (a, b) { return b.length - a.length; });
    function translate(value) {
      if (dictionary[value]) return dictionary[value];
      let result = value;
      dictionaryKeys.forEach(function (key) {
        if (key.length < 4 || !result.includes(key)) return;
        const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const boundary = new RegExp("(^|[^A-Za-z0-9])(" + escaped + ")(?=$|[^A-Za-z0-9])", "g");
        result = result.replace(boundary, function (_match, prefix) { return prefix + dictionary[key]; });
      });
      return result;
    }
    let node;
    while ((node = walker.nextNode())) {
      if (!node.nodeValue.trim() || node.parentElement.closest("script, style, textarea, mjx-container, [dir='ltr']")) continue;
      const translated = translate(node.nodeValue);
      if (translated !== node.nodeValue) node.nodeValue = translated;
    }
    document.querySelectorAll("input[placeholder], textarea[placeholder]").forEach(function (element) {
      const original = element.getAttribute("placeholder");
      const translated = translate(original);
      if (translated !== original) element.setAttribute("placeholder", translated);
    });
    document.querySelectorAll("[aria-label], [title], img[alt]").forEach(function (element) {
      ["aria-label", "title", "alt"].forEach(function (attribute) {
        if (!element.hasAttribute(attribute)) return;
        const original = element.getAttribute(attribute);
        const translated = translate(original);
        if (translated !== original) element.setAttribute(attribute, translated);
      });
    });
  }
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
  function formatContent(value) {
    const escaped = escapeHtml(value);
    if (language !== "ar") return escaped;
    return escaped.replace(/(?:\$\$[\s\S]*?\$\$|\$[^$]+?\$|\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]|\b(?:V|I|R|Z|P|Q|C|L|E)_?(?:\d+|\{\d+\})\b|\b\d+(?:\.\d+)?\s*(?:k?Ω|ohms?|mA|A|V|mW|W|Hz|µF|μF|mH|H|F|S)(?=$|[^A-Za-z0-9])|∠\s*-?\d+(?:\.\d+)?°?|j(?=[\s\dωΩ]))/g, function (part) {
      return '<span class="ltr-inline" dir="ltr">' + part + "</span>";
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
    node.textContent = uiText(message);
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
    applyLanguage();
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
    root.innerHTML = '<div class="dashboard-hero"><div class="circuit-orbit"></div><div class="hero-content"><div class="eyebrow">YOUR ELECTRIC CIRCUITS WORKSPACE</div><h1>Make every circuit<br>make sense.</h1><p>Your focused space to learn, practice, and feel exam-ready. One concept at a time.</p><div class="hero-actions"><button class="button button-primary" data-page="learn">Continue learning <span>↗</span></button><button class="button button-quiet" data-page="practice">Open practice hub</button></div></div><div class="countdown-card"><div class="countdown-title">TIME UNTIL YOUR EXAM</div><div class="countdown-units" id="countdownUnits"></div><div class="exam-details"><strong dir="ltr">' + escapeHtml(data.examDetails.course) + '</strong><div><span>Date</span><b dir="ltr">' + escapeHtml(data.examDetails.date) + '</b></div><div><span>Time</span><b dir="ltr">' + escapeHtml(data.examDetails.time) + '</b></div></div></div></div>' +
      '<div class="stat-grid"><div class="stat-card"><div class="stat-icon">▤</div><div><strong>' + progress.completedLectures.length + '</strong><span>Lectures completed</span></div></div><div class="stat-card"><div class="stat-icon">▧</div><div><strong>' + progress.completedSections.length + '</strong><span>Sections completed</span></div></div><div class="stat-card"><div class="stat-icon">✓</div><div><strong>' + progress.solvedQuestions.length + '</strong><span>Questions solved</span></div></div><div class="stat-card"><div class="stat-icon">⌁</div><div><strong>' + pct + '%</strong><span>' + (language === "ar" ? completed + " من أصل " + total + " ملاحظة للمقرر تمت مراجعتها" : completed + " of " + total + " course notes reviewed") + '</span></div></div></div>' +
      '<div class="section-heading"><div><h2>Your study space</h2><p>Pick up where you left off.</p></div></div><div class="quick-grid">' +
      '<button class="quick-card" data-page="learn"><span class="quick-top"><span class="quick-icon">▤</span><span class="quick-arrow">↗</span></span><strong>Learn & understand</strong><small>Clear explanations, formulas, and worked examples.</small></button>' +
      '<button class="quick-card" data-page="flashcards"><span class="quick-top"><span class="quick-icon">▧</span><span class="quick-arrow">↗</span></span><strong>Recall with flashcards</strong><small>Quick practice for the essential laws and theorems.</small></button>' +
      '<button class="quick-card" data-page="practice"><span class="quick-top"><span class="quick-icon">⌁</span><span class="quick-arrow">↗</span></span><strong>Try-first practice</strong><small>Four focused collections. Solutions stay hidden until you ask.</small></button></div>' +
      '<div class="dashboard-lower"><section class="panel"><div class="panel-title"><h3>Learning progress</h3><span>' + pct + '% COMPLETE</span></div><div class="topic-progress">' + data.lectures.map(function (source) { const lecture = localizeEntry(source, "lessons", source.id); const done = progress.completedLectures.includes(source.id); return '<div class="topic-row"><div class="topic-row-label"><span>' + formatContent(lecture.title) + '</span><span>' + (done ? "Complete" : "Not started") + '</span></div><div class="progress-track"><span style="width:' + (done ? "100" : "0") + '%"></span></div></div>'; }).join("") + '</div></section><section class="panel"><div class="panel-title"><h3>Study activity</h3><span>THIS DEVICE</span></div><div class="recent-list">' + (completed ? '<div class="recent-item"><span class="recent-marker"></span><div><strong>Learning progress saved</strong><small>' + completed + " topic" + (completed === 1 ? "" : "s") + " marked complete</small></div></div>" : '<p class="empty-state">Your completed topics and practice will show up here.</p>') + '<div class="recent-item"><span class="recent-marker" style="background:var(--blue)"></span><div><strong>Course workspace ready</strong><small>' + (language === "ar" ? data.lectures.length + " درساً تمهيدياً · " + data.flashcards.length + " بطاقة تعليمية" : data.lectures.length + " starter lessons · " + data.flashcards.length + " flashcards") + '</small></div></div></div></section></div>';
    applyLanguage();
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
      const units = language === "ar" ? ["يوم", "ساعة", "دقيقة", "ثانية"] : ["days", "hrs", "min", "sec"];
      const values = [[days, units[0]], [hours, units[1]], [minutes, units[2]], [seconds, units[3]]];
      const container = document.getElementById("countdownUnits");
      if (container) container.innerHTML = values.map(function (unit) { return '<div class="countdown-unit"><strong>' + String(unit[0]).padStart(2, "0") + '</strong><span>' + unit[1] + "</span></div>"; }).join("");
    }
    tick();
    countdownInterval = window.setInterval(tick, 1000);
  }
  function renderLearn() {
    const sourceLesson = data.lectures[state.learnIndex];
    const lesson = sourceLesson && localizeEntry(sourceLesson, "lessons", sourceLesson.id);
    if (!lesson) { root.innerHTML = "<p>No lesson data available.</p>"; return; }
    const completedList = lesson.sourceType === "section" ? progress.completedSections : progress.completedLectures;
    const done = completedList.includes(lesson.id);
    root.innerHTML = pageHeading("COURSE NOTES · STARTER COLLECTION", "Learn & understand", "Explore the core circuit methods with structured explanations and worked examples.") +
      '<div class="learn-layout"><nav class="topic-list" aria-label="Lessons">' + data.lectures.map(function (source, index) { const entry = localizeEntry(source, "lessons", source.id); return '<button class="topic-choice ' + (index === state.learnIndex ? "active" : "") + '" data-learn-index="' + index + '"><strong>' + formatContent(entry.title) + '</strong><small>' + formatContent(entry.lecture) + '</small></button>'; }).join("") + '</nav><article class="learn-article"><div class="article-meta"><span>' + formatContent(lesson.lecture) + '</span><span>COURSE NOTE</span></div><h2>' + formatContent(lesson.title) + '</h2><p class="learn-summary">' + formatContent(lesson.summary) + '</p>' + (lesson.image ? '<img class="article-image" dir="ltr" src="' + escapeHtml(lesson.image) + '" alt="Course circuit diagram for ' + escapeHtml(lesson.title) + '" aria-label="Open image preview" tabindex="0" role="button" aria-haspopup="dialog" loading="lazy">' : "") +
      lesson.sections.map(function (section) { return '<section class="lesson-block"><h3>' + formatContent(section.heading) + '</h3><p dir="auto">' + formatContent(section.body) + '</p>' + (section.formula ? '<div class="formula-box" dir="ltr">$$' + section.formula + "$$</div>" : "") + "</section>"; }).join("") +
      '<section class="example-card"><div class="eyebrow">SEPARATE FROM PRACTICE</div><h3>' + formatContent(lesson.example.title) + '</h3><p dir="auto">' + formatContent(lesson.example.body) + '</p><ol>' + lesson.example.steps.map(function (step) { return '<li dir="auto">' + formatContent(step) + "</li>"; }).join("") + '</ol></section><div class="article-actions"><button class="button button-primary" data-action="toggle-complete" data-lesson="' + escapeHtml(lesson.id) + '">' + (done ? "✓ Completed" : "Mark lesson complete") + '</button><button class="button" data-action="simple-explain" data-lesson="' + escapeHtml(lesson.id) + '">Explain more simply (AI) ↗</button><button class="button button-quiet" data-action="ask-lesson" data-lesson="' + escapeHtml(lesson.id) + '">Ask AI about this lesson</button></div><div class="question-meta" style="margin-top:12px">SOURCE: ' + escapeHtml(lesson.source) + "</div></article></div>" + renderFormulaReference();
    applyLanguage();
    mathTypeset(root);
  }
  function renderFormulaReference() {
    const arabic = language === "ar";
    const total = data.formulaGroups.reduce(function (count, group) { return count + group.formulas.length; }, 0);
    const groups = data.formulaGroups.map(function (group) {
      const cards = group.formulas.map(function (formula) {
        return '<article class="formula-card" data-formula-card><header class="formula-card-header"><span class="formula-card-mark">ƒx</span><h3>' + escapeHtml(formula.title[language]) + '</h3></header>' +
          '<div class="formula-part-label">' + (arabic ? "المعادلة" : "The Equation") + '</div><div class="formula-equation" dir="ltr">\\[' + formula.equation + '\\]</div>' +
          '<div class="formula-part-label">' + (arabic ? "معاني الرموز" : "What each symbol means") + '</div><dl class="formula-symbols">' + formula.symbols.map(function (item) {
            return '<div><dt dir="ltr">' + escapeHtml(item.symbol) + '</dt><dd>' + escapeHtml(item.meaning[language]) + '</dd></div>';
          }).join("") + '</dl><div class="formula-tip"><strong>' + (arabic ? "متى تستخدمها؟" : "When to use it / quick tip") + '</strong><p>' + escapeHtml(formula.tip[language]) + '</p></div></article>';
      }).join("");
      return '<section class="formula-group" data-formula-group><h3 class="formula-group-title">' + escapeHtml(group.title[language]) + '</h3><div class="formula-grid">' + cards + '</div></section>';
    }).join("");
    return '<section class="formula-library" aria-labelledby="formulaLibraryTitle"><div class="formula-library-heading"><div><div class="eyebrow">' + (arabic ? "مرجع سريع" : "QUICK REFERENCE") + '</div><h2 id="formulaLibraryTitle">' + (arabic ? "القوانين والمعادلات" : "Formulas & Laws") + '</h2><p>' + (arabic ? "معادلات مرتبة حسب الموضوع، مع تعريف الرموز ونصيحة سريعة." : "Equations grouped by topic, with symbol definitions and a quick usage tip.") + '</p></div><div class="formula-library-tools"><span class="formula-total" data-formula-count>' + (arabic ? total + " معادلة" : total + (total === 1 ? " formula" : " formulas")) + '</span><button class="button button-small formula-print-button" data-action="print-formulas">' + (arabic ? "طباعة / حفظ PDF" : "Print / Save PDF") + '</button></div></div><label class="formula-search-wrap"><span aria-hidden="true">⌕</span><input id="formulaSearch" type="search" autocomplete="off" placeholder="' + (arabic ? "ابحث عن قانون أو موضوع مثل Thevenin أو Power أو Delta..." : "Search a law or topic, e.g. Thevenin, Power, or Delta...") + '" aria-label="' + (arabic ? "ابحث في القوانين والمعادلات" : "Search formulas and laws") + '"></label><div class="formula-groups">' + groups + '</div><p class="formula-empty" hidden>' + (arabic ? "لا توجد معادلات مطابقة. جرّب كلمة أخرى." : "No matching formulas. Try another search.") + '</p></section>';
  }
  function renderFlashcards() {
    const sourceCard = data.flashcards[state.flashIndex];
    const card = localizeEntry(sourceCard, "flashcards", sourceCard.id || String(state.flashIndex));
    root.innerHTML = pageHeading("ACTIVE RECALL · " + data.flashcards.length + " CARDS", "Flashcards", "Flip through essential laws, theorems, and formulas. Tap the card or press Enter to flip.") +
      '<div class="flashcard-layout"><div class="flashcard-top"><span>FLASHCARD ' + String(state.flashIndex + 1).padStart(2, "0") + " / " + String(data.flashcards.length).padStart(2, "0") + '</span><span>◈ CORE CONCEPTS</span></div><div class="flashcard-scene" role="button" tabindex="0" aria-label="Flip flashcard"><div class="flashcard ' + (state.flipped ? "flipped" : "") + '"><div class="flash-face front"><span class="flash-index">QUESTION</span><div class="flash-symbol">?</div><h2>' + formatContent(card.front) + '</h2><span class="flash-hint">Click to reveal answer ↻</span></div><div class="flash-face back"><span class="flash-index">ANSWER</span><div class="flash-symbol">✓</div><p>' + formatContent(card.back) + '</p><span class="flash-hint">Click to flip back ↻</span></div></div></div><div class="flash-controls"><button class="button" data-action="flash-prev">← Previous</button><button class="button button-primary" data-action="flash-flip">Flip card</button><button class="button" data-action="flash-next">Next →</button></div><div class="flash-dots">' + data.flashcards.map(function (_, index) { return '<span class="flash-dot ' + (index === state.flashIndex ? "active" : "") + '"></span>'; }).join("") + "</div></div>";
    applyLanguage();
    mathTypeset(root);
  }
  function getQuestions(tab) {
    const collection = tab === "bank" ? "questionBank" : tab === "exams" ? "pastExams" : tab;
    return data.questions[collection] || [];
  }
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
      markup += renderExamMode(mock);
      root.innerHTML = markup;
      applyLanguage();
      startMockTimer();
      mathTypeset(root);
      return;
    }
    markup += '<div class="practice-toolbar"><span class="question-count">' + (question ? "PROBLEM " + String(state.questionIndex + 1).padStart(2, "0") + " / " + String(questions.length).padStart(2, "0") : "NO PROBLEMS") + '</span><div class="practice-tools">';
    if (state.practiceTab === "exams") {
      markup += '<label class="exam-duration-label">' + uiText("Time limit") + '<select class="exam-duration-select" data-exam-duration aria-label="' + uiText("Exam duration") + '"><option value="60"' + (state.examDuration === 60 ? " selected" : "") + '>60 ' + uiText("minutes") + '</option><option value="120"' + (state.examDuration === 120 ? " selected" : "") + '>120 ' + uiText("minutes") + '</option></select></label>' +
        '<button class="button button-small button-primary" data-action="start-past-exam">▶ ' + uiText("Start Exam Mode") + '</button>' +
        '<button class="button button-small" data-action="generate-mock">✦ Generate Mock Exam (AI)</button>';
    }
    markup += '<button class="button button-small button-primary" data-action="generate-extra">✦ Generate Extra Question</button></div></div>';
    if (!question) markup += '<div class="panel empty-state">No questions in this collection yet. Add them in data.js or generate one with AI.</div>';
    else markup += renderQuestion(question, null);
    root.innerHTML = markup;
    applyLanguage();
    mathTypeset(root);
  }
  function renderExamMode(exam) {
    const questions = exam.questions;
    const question = questions[state.questionIndex] || questions[0];
    const answered = Object.keys(exam.answers || {}).length;
    const flagged = exam.flags || [];
    const sourceLabel = exam.type === "past" ? uiText("Past exam") : uiText("AI mock exam ·");
    const score = exam.submitted
      ? '<div class="exam-score" role="status"><strong>' + uiText("Score") + ': ' + exam.score.correct + ' / ' + questions.length + '</strong><span>' + exam.score.percent + '% · ' + exam.score.answered + ' ' + uiText("answered") + '</span></div>'
      : "";
    let markup = '<section class="mock-panel"><div><strong>' + escapeHtml(sourceLabel) + ' ' + escapeHtml(exam.title || uiText("Course-modelled paper")) + '</strong><small>' + uiText("Time limit") + ': ' + exam.duration + ' ' + uiText("minutes") + ' · ' + answered + ' / ' + questions.length + ' ' + uiText("answered") + '</small></div><div class="mock-side"><div class="mock-timer" id="mockTimer" role="timer" aria-label="' + uiText("Time remaining") + '"></div>' + (exam.submitted ? '<span class="question-badge">' + uiText("SUBMITTED") + '</span>' : '<button class="button button-small button-primary" data-action="submit-mock">' + uiText("Submit exam") + '</button>') + '<button class="button button-small" data-action="exit-exam">' + uiText("Exit exam") + '</button></div></section>' +
      score + '<nav class="exam-question-nav" aria-label="' + uiText("Exam questions") + '">' +
      questions.map(function (item, index) {
        const selected = exam.answers && exam.answers[item.id];
        const status = exam.submitted ? (selected === item.correctAnswer ? "correct" : selected ? "wrong" : "unanswered") : "";
        return '<button class="exam-nav-button ' + (index === state.questionIndex ? "active " : "") + status + (flagged.includes(item.id) ? " flagged" : "") + '" data-exam-index="' + index + '" aria-current="' + (index === state.questionIndex ? "step" : "false") + '" aria-label="' + uiText("Question") + ' ' + (index + 1) + (flagged.includes(item.id) ? ", " + uiText("Flagged for review") : "") + '">' + (index + 1) + (flagged.includes(item.id) ? '<span aria-hidden="true">⚑</span>' : "") + '</button>';
      }).join("") + '</nav>';
    if (question) {
      const selectedAnswer = exam.answers && exam.answers[question.id];
      const isCorrect = exam.submitted && selectedAnswer === question.correctAnswer;
      const steps = question.explanation || question.solution || [];
      markup += '<article class="question-card exam-question-card' + (flagged.includes(question.id) ? " is-flagged" : "") + '"><div class="question-header"><div><div class="question-meta"><span>' + escapeHtml(question.topic || sourceLabel) + '</span><span>·</span><span>' + escapeHtml(question.source || exam.title) + '</span></div><h2>' + uiText("Question") + ' ' + (state.questionIndex + 1) + '</h2></div><button class="button button-small' + (flagged.includes(question.id) ? " button-flagged" : "") + '" data-action="toggle-flag" data-question="' + escapeHtml(question.id) + '"' + (exam.submitted ? " disabled" : "") + '>' + (flagged.includes(question.id) ? "⚑ " + uiText("Flagged for review") : "⚐ " + uiText("Flag for review")) + '</button></div>' +
        '<div class="question-prompt" dir="auto">' + formatContent(question.prompt || question.question) + '</div>' +
        (question.image ? '<img class="question-image" dir="ltr" src="' + escapeHtml(question.image) + '" alt="' + escapeHtml(uiText("Circuit diagram for") + " " + question.title) + '" aria-label="' + uiText("Open image preview") + '" loading="lazy" onerror="this.hidden=true" tabindex="0" role="button" aria-haspopup="dialog">' : "") +
        '<fieldset class="exam-options"' + (exam.submitted ? " disabled" : "") + '><legend>' + uiText("Choose one answer") + '</legend>' +
        ["A", "B", "C", "D"].map(function (letter) {
          const correct = exam.submitted && letter === question.correctAnswer;
          const wrong = exam.submitted && selectedAnswer === letter && !correct;
          return '<button type="button" class="exam-option' + (selectedAnswer === letter ? " selected" : "") + (correct ? " correct" : "") + (wrong ? " wrong" : "") + '" data-answer="' + letter + '" data-question="' + escapeHtml(question.id) + '"' + (exam.submitted ? " disabled" : "") + ' aria-pressed="' + (selectedAnswer === letter) + '"><span class="exam-option-letter">' + letter + '</span><span dir="auto">' + formatContent(question.options[letter]) + '</span>' + (correct ? '<span class="exam-result-mark" aria-label="' + uiText("Correct answer") + '">✓</span>' : wrong ? '<span class="exam-result-mark" aria-label="' + uiText("Your answer is incorrect") + '">×</span>' : "") + '</button>';
        }).join("") + '</fieldset>';
      if (exam.submitted) {
        markup += '<div class="exam-answer-feedback ' + (isCorrect ? "correct" : "wrong") + '">' +
          (isCorrect ? "✓ " + uiText("Correct answer") : selectedAnswer ? "× " + uiText("Incorrect answer") : uiText("No answer selected")) +
          ' · ' + uiText("Correct answer") + ': <strong>' + escapeHtml(question.correctAnswer) + '</strong></div>' +
          '<section class="solution-details exam-explanation"><h3>' + uiText("Step-by-step explanation") + '</h3><ol>' + steps.map(function (step) { return '<li dir="auto">' + formatContent(step) + '</li>'; }).join("") + '</ol></section>';
      }
      markup += '<div class="exam-navigation-controls"><button class="button button-small" data-exam-index="' + Math.max(0, state.questionIndex - 1) + '"' + (state.questionIndex === 0 ? " disabled" : "") + '>← ' + uiText("Previous") + '</button><span>' + (state.questionIndex + 1) + ' / ' + questions.length + '</span><button class="button button-small" data-exam-index="' + Math.min(questions.length - 1, state.questionIndex + 1) + '"' + (state.questionIndex === questions.length - 1 ? " disabled" : "") + '>' + uiText("Next") + ' →</button></div></article>';
    }
    return markup;
  }
  function renderQuestion(question, mock) {
    question = localizeEntry(question, "questions", question.id);
    const key = state.practiceTab + ":" + question.id;
    const isRevealed = question.revealed || (mock && mock.submitted);
    const isGenerated = question.generated === true;
    const hint = state.hints[key];
    const hintVisible = hint && hint.language === language;
    const hintContent = !hintVisible ? "" : hint.status === "missing-key"
      ? '<p dir="auto">' + uiText("Add a Google Gemini API key to get a hint.") + '</p><button class="button button-small" data-action="settings">' + uiText("Open AI settings") + "</button>"
      : hint.status === "loading"
        ? '<p dir="auto">' + uiText("Getting a hint…") + "</p>"
        : hint.status === "error"
          ? '<p dir="auto">' + uiText("Could not get a hint:") + " " + formatContent(hint.message) + "</p>"
          : '<p dir="auto">' + formatContent(hint.text) + "</p>";
    const hintMarkup = !isRevealed ? '<div class="hint-tools"><button class="button button-small" data-action="ask-hint" data-question="' + escapeHtml(question.id) + '"' + (hintVisible && hint.status === "loading" ? " disabled" : "") + '>' + (hintVisible && hint.status === "loading" ? uiText("Getting a hint…") : uiText("Ask AI for a Hint")) + '</button>' + (hintVisible ? '<details class="hint-box" open><summary>' + uiText("AI Hint") + '</summary><div class="hint-content">' + hintContent + "</div></details>" : "") + "</div>" : "";
    return '<article class="question-card"><div class="question-header"><div><div class="question-meta"><span>' + formatContent(question.topic) + '</span><span>·</span><span>' + formatContent(question.source || "AI-generated practice") + '</span></div><h2>' + formatContent(question.title) + '</h2></div><span class="question-badge">' + (isGenerated ? "AI GENERATED" : "TRY FIRST") + '</span></div><div class="question-prompt" dir="auto">' + formatContent(question.prompt) + '</div>' + (question.image ? '<img class="question-image" dir="ltr" src="' + escapeHtml(question.image) + '" alt="Circuit diagram for ' + escapeHtml(question.title) + '" aria-label="Open image preview" loading="lazy" onerror="this.hidden=true" tabindex="0" role="button" aria-haspopup="dialog">' : "") +
      hintMarkup + '<section class="required-box"><h3>Required <span>/ المطاليب</span></h3><ul>' + (question.required || []).map(function (item) { return '<li dir="auto">' + formatContent(item) + "</li>"; }).join("") + "</ul></section>" +
      '<div class="scratch-area"><label for="scratch-' + escapeHtml(question.id) + '">Your working / scratchpad</label><textarea id="scratch-' + escapeHtml(question.id) + '" data-scratch-key="' + escapeHtml(key) + '" placeholder="Write your setup, equations, or notes here...">' + escapeHtml(scratch[key] || "") + '</textarea><div class="scratch-saved">Saved automatically on this device</div></div>' +
      '<div class="solution-wrap">' + (isRevealed ? '<section class="solution-details"><h3>Solution & answer</h3><ol>' + (question.solution || []).map(function (step) { return '<li dir="auto">' + formatContent(step) + "</li>"; }).join("") + "</ol></section>" : '<button class="button button-primary" data-action="show-solution" data-question="' + escapeHtml(question.id) + '">Show Solution / إظهار الحل</button>') + '</div><div class="question-actions"><button class="button button-small" data-action="mark-solved" data-question="' + escapeHtml(question.id) + '">' + (progress.solvedQuestions.includes(question.id) ? "✓ Marked solved" : "Mark as solved") + "</button>" + (state.practiceTab === "sections" ? '<button class="button button-small" data-action="mark-section" data-question="' + escapeHtml(question.id) + '">' + (progress.completedSections.includes(question.id) ? "✓ Section reviewed" : "Mark section complete") + "</button>" : "") + '<button class="button button-small" data-action="ask-question" data-question="' + escapeHtml(question.id) + '">Ask AI about this problem ↗</button>' +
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
  function saveActiveExam() {
    if (!state.mock) return;
    const exam = state.mock;
    saveJson(KEYS.mock, {
      id: exam.id,
      type: exam.type,
      title: exam.title,
      duration: exam.duration,
      endsAt: exam.endsAt,
      submitted: exam.submitted,
      questions: exam.questions,
      answers: exam.answers || {},
      flags: exam.flags || [],
      score: exam.score || null
    });
  }
  function recordExamAnswer(questionId, answer) {
    if (!state.mock || state.mock.submitted || !["A", "B", "C", "D"].includes(answer)) return;
    if (!state.mock.questions.some(function (question) { return question.id === questionId; })) return;
    state.mock.answers[questionId] = answer;
    saveActiveExam();
    renderPractice();
  }
  function toggleExamFlag(questionId) {
    if (!state.mock || state.mock.submitted) return;
    const flags = state.mock.flags;
    if (flags.includes(questionId)) state.mock.flags = flags.filter(function (id) { return id !== questionId; });
    else flags.push(questionId);
    saveActiveExam();
    renderPractice();
  }
  function submitMock(auto) {
    if (!state.mock || state.mock.submitted) return;
    state.mock.submitted = true;
    const answers = state.mock.answers || {};
    const correct = state.mock.questions.reduce(function (count, question) {
      return count + (answers[question.id] === question.correctAnswer ? 1 : 0);
    }, 0);
    const answered = Object.keys(answers).length;
    state.mock.score = {
      correct: correct,
      answered: answered,
      percent: Math.round(correct / state.mock.questions.length * 100)
    };
    if (state.mock.interval) window.clearInterval(state.mock.interval);
    saveActiveExam();
    toast(auto ? "Time is up. Exam submitted; solutions are revealed." : "Exam submitted. Solutions are now revealed.");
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
  async function askForHint(questionId) {
    const tab = state.practiceTab;
    const question = getQuestions(tab).find(function (entry) { return entry.id === questionId; });
    if (!question) return;
    const hintKey = tab + ":" + questionId;
    if (!localStorage.getItem(KEYS.apiKey)) {
      state.hints[hintKey] = { status: "missing-key", language: language };
      renderPractice();
      return;
    }
    state.hints[hintKey] = { status: "loading", language: language };
    renderPractice();
    const localized = localizeEntry(question, "questions", question.id);
    const instruction = language === "ar"
      ? "قدّم تلميحاً تدريجياً قصيراً من جملة أو جملتين فقط لهذه المسألة. اذكر القانون أو طريقة التحليل التي ينبغي البدء بها، من دون حساب الناتج أو كشف الإجابة النهائية أو خطوات الحل. استخدم قوانين المقرر فقط وأجب بالعربية مع المصطلحات الفنية الإنجليزية عند الحاجة.\n"
      : "Give a short progressive hint in only 1–2 sentences. Suggest which law or analysis method to start with, but do not calculate the result or reveal the final answer or full solution. Use course laws only.\n";
    const prompt = instruction + "Problem: " + localized.prompt + "\nRequired: " + (localized.required || []).join("; ");
    try {
      const text = await gemini(prompt, [], { temperature: 0.25, maxOutputTokens: 120 });
      state.hints[hintKey] = { status: "ready", text: text, language: language };
    } catch (error) {
      state.hints[hintKey] = { status: "error", message: error.message, language: language };
    }
    if (state.page === "practice" && state.practiceTab === tab) renderPractice();
  }
  function markQuestionSolved(questionId) {
    if (!progress.solvedQuestions.includes(questionId)) progress.solvedQuestions.push(questionId);
    saveJson(KEYS.progress, progress);
    updateProgress();
    renderPractice();
  }
  function openSettings() {
    document.getElementById("apiKeyInput").value = localStorage.getItem(KEYS.apiKey) || "";
    const savedModel = localStorage.getItem(KEYS.model);
    document.getElementById("geminiModel").value = GEMINI_MODELS.includes(savedModel) ? savedModel : DEFAULT_GEMINI_MODEL;
    document.getElementById("settingsStatus").textContent = "";
    document.getElementById("settingsDialog").showModal();
  }
  function getApiKey() {
    const key = localStorage.getItem(KEYS.apiKey);
    if (!key) { openSettings(); toast("Add your Gemini API key in AI settings to use AI features."); return null; }
    return key;
  }
  async function gemini(prompt, history, generationConfig) {
    const key = getApiKey();
    if (!key) throw new Error("A Google Gemini API key is required. Add one in AI settings.");
    const contents = (history || []).map(function (message) { return { role: message.role, parts: [{ text: message.text }] }; });
    contents.push({ role: "user", parts: [{ text: prompt }] });
    const model = localStorage.getItem(KEYS.model);
    const selectedModel = GEMINI_MODELS.includes(model) ? model : DEFAULT_GEMINI_MODEL;
    const controller = new AbortController();
    let timedOut = false;
    const timeoutId = window.setTimeout(function () {
      timedOut = true;
      controller.abort();
    }, GEMINI_TIMEOUT_MS);
    let response;
    let result;
    try {
      response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(selectedModel) + ":generateContent", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({ contents: contents, systemInstruction: { parts: [{ text: data.aiCourseContext + (language === "ar" ? " Respond in clear Arabic with English technical terms as appropriate." : " Respond in clear English.") + " Be accurate, concise, and do not invent facts missing from the source." }] }, generationConfig: generationConfig || { temperature: 0.55 } }),
        signal: controller.signal
      });
      if (response.status === 429 || response.status === 503) throw new Error(uiText(GEMINI_UNAVAILABLE_MESSAGE));
      try { result = await response.json(); }
      catch (error) {
        if (timedOut) throw new Error(uiText(GEMINI_UNAVAILABLE_MESSAGE));
        throw new Error("Gemini returned an unreadable response. Check your connection and try again.");
      }
    } catch (error) {
      if (timedOut) throw new Error(uiText(GEMINI_UNAVAILABLE_MESSAGE));
      throw error;
    } finally {
      window.clearTimeout(timeoutId);
    }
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
    const pending = addMessage(uiText("Thinking through the course method…"), "pending");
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
    lesson = localizeEntry(lesson, "lessons", lesson.id);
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
    button.textContent = uiText("Creating a problem…");
    try {
      const instruction = language === "ar"
        ? "أنشئ مسألة تدريبية أصلية واحدة بالعربية لمجموعة " + label + " عن موضوع المقرر الحالي. لا تنسخ المسائل الموجودة. استخدم طرق المقرر فقط واذكر المعطيات بوضوح. أعد JSON فقط بمفاتيح title وtopic وprompt وrequired (مصفوفة من 2 إلى 4 عناصر) وsolution (مصفوفة خطوات قصيرة مرتبة). أبق الحل خارج نص السؤال. أمثلة الموضوعات:\n"
        : "Create ONE new original practice problem for the " + label + " collection, on the same current course topic. Do not copy the existing problem. Use only the course methods below. Include clear given values and enough data to solve. Return JSON only with keys title, topic, prompt, required (array of 2-4 strings), solution (array of short ordered strings). Keep solution out of the prompt. Existing topic examples:\n";
      const output = await gemini(instruction + context, []);
      const item = parseJsonPayload(output);
      if (typeof item.title !== "string" || typeof item.prompt !== "string" || !Array.isArray(item.required) || !item.required.length || !Array.isArray(item.solution) || !item.solution.length) throw new Error("Generated problem is missing a required field. Try again.");
      item.id = "ai-" + Date.now();
      item.generated = true;
      item.source = language === "ar" ? "مولّد بالذكاء الاصطناعي · " + (UI_AR[label] || label) : "AI-generated · " + label;
      item.revealed = false;
      existing.push(item);
      state.questionIndex = existing.length - 1;
      renderPractice();
      toast("A new try-first problem is ready. Its solution is hidden.");
    } catch (error) { toast(error.message, true); button.disabled = false; button.textContent = uiText("✦ Generate Extra Question"); }
  }
  async function generateMock(button) {
    button.disabled = true;
    button.textContent = uiText("Building your exam…");
    try {
      const instruction = language === "ar"
        ? "أنشئ اختباراً تجريبياً كاملاً من 5 أسئلة اختيار من متعدد باللغة العربية في الدوائر الكهربائية. غطِّ KCL/Nodal وKVL/Mesh وThevenin والقدرة وممانعة التيار المتردد عند الملاءمة، مع بيانات رقمية كافية. أعد JSON فقط بالشكل {\"title\":\"...\",\"questions\":[{\"question\":\"...\",\"options\":{\"A\":\"...\",\"B\":\"...\",\"C\":\"...\",\"D\":\"...\"},\"correctAnswer\":\"A\",\"explanation\":[\"خطوة 1...\",\"خطوة 2...\"]}]}. يجب أن تكون الإجابة الصحيحة حرفاً واحداً من A إلى D، والتفسير خطوات مرتبة. أمثلة المقرر:\n"
        : "Generate a complete 5-question multiple-choice mock exam for this Electric Circuits course. Cover a reasonable mix of KCL/nodal, KVL/mesh, Thevenin, power/sign convention, and AC impedance when appropriate; include enough numerical information to solve each question. Return JSON only in this shape: {\"title\":\"...\",\"questions\":[{\"question\":\"...\",\"options\":{\"A\":\"...\",\"B\":\"...\",\"C\":\"...\",\"D\":\"...\"},\"correctAnswer\":\"A\",\"explanation\":[\"Step 1...\",\"Step 2...\"]}]}. correctAnswer must be exactly one letter A, B, C, or D. Explanations must be ordered solution steps. Course examples:\n";
      const sourceQuestions = sourcePastExams.map(function (question) {
        return { title: question.title, question: question.prompt, sourceSolution: question.solution };
      });
      const output = await gemini(instruction + JSON.stringify(sourceQuestions), [], {
        temperature: 0.25,
        maxOutputTokens: 8192,
        responseMimeType: "application/json"
      });
      const exam = parseJsonPayload(output);
      if (!Array.isArray(exam.questions) || exam.questions.length !== 5) {
        throw new Error("The generated mock exam did not contain five questions. Please try again.");
      }
      const questions = exam.questions.map(function (question, index) {
        return normalizeExamQuestion(question, index, null, "AI Mock Exam");
      });
      beginExam({
        type: "mock",
        title: typeof exam.title === "string" ? exam.title : "Course-modelled paper",
        duration: state.examDuration,
        questions: questions
      });
      renderPractice();
      toast("Your 5-question mock exam is ready. Timer started.");
    } catch (error) { toast(error.message, true); button.disabled = false; button.textContent = uiText("✦ Generate Mock Exam (AI)"); }
  }
  function normalizeExamQuestion(question, index, source, sourceLabel) {
    if (!question || typeof question.question !== "string" || !question.question.trim() ||
      !question.options || ["A", "B", "C", "D"].some(function (letter) {
        return typeof question.options[letter] !== "string" || !question.options[letter].trim();
      }) ||
      typeof question.correctAnswer !== "string" || !["A", "B", "C", "D"].includes(question.correctAnswer.trim().toUpperCase())) {
      throw new Error("An exam question is missing its question, four options, or valid correct answer. Please generate the exam again.");
    }
    const optionValues = ["A", "B", "C", "D"].map(function (letter) { return question.options[letter].trim().toLocaleLowerCase(); });
    if (new Set(optionValues).size !== 4) {
      throw new Error("An exam question must have four distinct answer choices. Please generate the exam again.");
    }
    const explanation = Array.isArray(question.explanation)
      ? question.explanation
      : typeof question.explanation === "string" ? [question.explanation] : [];
    if (!explanation.length || explanation.some(function (step) { return typeof step !== "string" || !step.trim(); })) {
      throw new Error("An exam question is missing its step-by-step explanation. Please generate the exam again.");
    }
    return {
      id: source ? source.id : "mock-q-" + index,
      title: source ? source.title : "Question " + (index + 1),
      topic: source ? source.topic : "AI Mock Exam",
      source: source ? source.source : sourceLabel,
      prompt: question.question.trim(),
      options: { A: question.options.A.trim(), B: question.options.B.trim(), C: question.options.C.trim(), D: question.options.D.trim() },
      correctAnswer: question.correctAnswer.trim().toUpperCase(),
      explanation: explanation,
      image: source ? source.image : (typeof question.image === "string" ? question.image : null)
    };
  }
  function beginExam(exam) {
    if (state.mock && state.mock.interval) window.clearInterval(state.mock.interval);
    state.mock = {
      id: (exam.type === "past" ? "past-" : "mock-") + Date.now(),
      type: exam.type,
      title: exam.title,
      duration: exam.duration,
      endsAt: Date.now() + exam.duration * 60000,
      submitted: false,
      questions: exam.questions,
      answers: {},
      flags: [],
      score: null
    };
    data.questions.pastExams = state.mock.questions;
    state.questionIndex = 0;
    saveActiveExam();
  }
  async function startPastExam(button) {
    button.disabled = true;
    button.textContent = uiText("Preparing past exam…");
    try {
      const sourceQuestions = sourcePastExams.map(function (question) {
        return {
          title: question.title,
          question: question.prompt,
          availableSolution: question.solution,
          diagramAvailableInExam: Boolean(question.image)
        };
      });
      const instruction = language === "ar"
        ? "حوّل كل سؤال في أسئلة الاختبارات السابقة التالية إلى سؤال اختيار من متعدد، مع الحفاظ على موضوعه قدر الإمكان. لا تغيّر عدد الأسئلة ولا ترتيبها. استخدم الحل المتاح لحساب الإجابة؛ إذا كانت تفاصيل الرسم غير موجودة في النص، اجعل السؤال مفاهيمياً حول طريقة الحل بدلاً من اختلاق قيم رقمية. أعد JSON فقط بالشكل {\"title\":\"اختبار سابق\",\"questions\":[{\"question\":\"...\",\"options\":{\"A\":\"...\",\"B\":\"...\",\"C\":\"...\",\"D\":\"...\"},\"correctAnswer\":\"A\",\"explanation\":[\"خطوة 1...\",\"خطوة 2...\"]}]}. يجب أن يحتوي كل سؤال على أربعة خيارات متميزة وإجابة صحيحة واحدة مؤكدة، حرفها A أو B أو C أو D، وشرح خطوات الحل. استخدم سياق المقرر:\n"
        : "Convert each supplied Past Exams item into one multiple-choice question while preserving its topic as closely as possible. Keep exactly the same number and order of questions. Use the supplied solution to determine the answer; if essential circuit details are only in the unavailable diagram, ask a conceptual question about the solving method rather than inventing numerical values. Return JSON only: {\"title\":\"Past Exam\",\"questions\":[{\"question\":\"...\",\"options\":{\"A\":\"...\",\"B\":\"...\",\"C\":\"...\",\"D\":\"...\"},\"correctAnswer\":\"A\",\"explanation\":[\"Step 1...\",\"Step 2...\"]}]}. Each question must have four distinct options, one confidently correct answer (a single A/B/C/D letter), and an ordered step-by-step explanation. Course context:\n";
      const output = await gemini(instruction + JSON.stringify(sourceQuestions), [], {
        temperature: 0.2,
        maxOutputTokens: 16384,
        responseMimeType: "application/json"
      });
      const exam = parseJsonPayload(output);
      if (!Array.isArray(exam.questions) || exam.questions.length !== sourcePastExams.length) {
        throw new Error("The converted past exam did not contain a matching question for every source problem. Please try again.");
      }
      const questions = exam.questions.map(function (question, index) {
        return normalizeExamQuestion(question, index, sourcePastExams[index], "Past Exam");
      });
      beginExam({
        type: "past",
        title: typeof exam.title === "string" ? exam.title : "Past Exam",
        duration: state.examDuration,
        questions: questions
      });
      renderPractice();
      toast("Past exam is ready. Timer started.");
    } catch (error) {
      toast(error.message, true);
      button.disabled = false;
      button.textContent = "▶ " + uiText("Start Exam Mode");
    }
  }
  function updateImageLightboxZoom() {
    const image = document.getElementById("imageLightboxImage");
    const stage = document.getElementById("imageLightboxStage");
    image.style.transform = "translate3d(" + imagePanX + "px, " + imagePanY + "px, 0) scale(" + imageZoom + ")";
    stage.classList.toggle("is-zoomed", imageZoom > IMAGE_ZOOM_MIN);
    document.getElementById("imageZoomLevel").textContent = Math.round(imageZoom * 100) + "%";
    document.querySelector('[data-action="image-zoom-out"]').disabled = imageZoom <= IMAGE_ZOOM_MIN;
    document.querySelector('[data-action="image-zoom-in"]').disabled = imageZoom >= IMAGE_ZOOM_MAX;
  }
  function constrainImageLightboxPan() {
    const image = document.getElementById("imageLightboxImage");
    const maxPanX = image.offsetWidth * (imageZoom - IMAGE_ZOOM_MIN) / 2;
    const maxPanY = image.offsetHeight * (imageZoom - IMAGE_ZOOM_MIN) / 2;
    imagePanX = Math.max(-maxPanX, Math.min(maxPanX, imagePanX));
    imagePanY = Math.max(-maxPanY, Math.min(maxPanY, imagePanY));
  }
  function setImageLightboxZoom(zoom) {
    imageZoom = Math.max(IMAGE_ZOOM_MIN, Math.min(IMAGE_ZOOM_MAX, zoom));
    if (imageZoom === IMAGE_ZOOM_MIN) {
      imagePanX = 0;
      imagePanY = 0;
    } else constrainImageLightboxPan();
    updateImageLightboxZoom();
  }
  function resetImageLightboxZoom() {
    imageZoom = IMAGE_ZOOM_MIN;
    imagePanX = 0;
    imagePanY = 0;
    imageDrag = null;
    document.getElementById("imageLightboxStage").classList.remove("is-dragging");
    updateImageLightboxZoom();
  }
  function openImageLightbox(sourceImage) {
    const image = document.getElementById("imageLightboxImage");
    const dialog = document.getElementById("imageLightbox");
    image.src = sourceImage.currentSrc || sourceImage.src;
    image.alt = sourceImage.alt;
    dialog.setAttribute("aria-label", sourceImage.alt || uiText("Image preview"));
    resetImageLightboxZoom();
    dialog.showModal();
  }
  function init() {
    applyTheme();
    document.getElementById("todayLabel").textContent = new Intl.DateTimeFormat(language === "ar" ? "ar" : "en", { weekday: "short", month: "short", day: "numeric" }).format(new Date()).toUpperCase();
    const savedMock = loadJson(KEYS.mock, null);
    const savedQuestionsAreValid = savedMock && Array.isArray(savedMock.questions) && savedMock.questions.length > 0 &&
      savedMock.questions.every(function (question) {
        return question && typeof question.id === "string" && question.options &&
          ["A", "B", "C", "D"].every(function (letter) { return typeof question.options[letter] === "string"; }) &&
          ["A", "B", "C", "D"].includes(question.correctAnswer);
      });
    if (savedMock && savedQuestionsAreValid && (savedMock.submitted || savedMock.endsAt > Date.now())) {
      state.mock = savedMock;
      state.mock.answers = state.mock.answers || {};
      state.mock.flags = state.mock.flags || [];
      state.mock.type = state.mock.type || "mock";
      data.questions.pastExams = savedMock.questions;
    } else if (savedMock) localStorage.removeItem(KEYS.mock);
    updateProgress();
    if (state.mock && !state.mock.submitted) {
      state.practiceTab = "exams";
      navigate("practice");
    } else renderDashboard();
    const imageLightbox = document.getElementById("imageLightbox");
    const lightboxImage = document.getElementById("imageLightboxImage");
    const lightboxStage = document.getElementById("imageLightboxStage");

    document.addEventListener("click", function (event) {
      const sourceImage = event.target.closest("img.article-image, img.question-image");
      if (sourceImage) { openImageLightbox(sourceImage); return; }
      const target = event.target.closest("[data-page], [data-action], [data-practice-tab], [data-learn-index], [data-exam-index], [data-answer], .flashcard-scene");
      if (!target) return;
      if (target.classList.contains("flashcard-scene")) { state.flipped = !state.flipped; renderFlashcards(); return; }
      if (target.dataset.answer) { recordExamAnswer(target.dataset.question, target.dataset.answer); return; }
      if (target.dataset.examIndex != null) { state.questionIndex = Number(target.dataset.examIndex); renderPractice(); return; }
      if (target.dataset.page) { navigate(target.dataset.page); return; }
      if (target.dataset.practiceTab) {
        if (state.practiceTab === "exams" && state.mock && !state.mock.submitted) {
          const leave = window.confirm("Leave the active exam? Its timer will keep running.");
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
      if (action === "language") {
        language = language === "en" ? "ar" : "en";
        state.hints = {};
        localStorage.setItem(KEYS.language, language);
        document.getElementById("todayLabel").textContent = new Intl.DateTimeFormat(language === "ar" ? "ar" : "en", { weekday: "short", month: "short", day: "numeric" }).format(new Date()).toUpperCase();
        if (state.page === "dashboard") renderDashboard();
        if (state.page === "learn") renderLearn();
        if (state.page === "flashcards") renderFlashcards();
        if (state.page === "practice") renderPractice();
        applyLanguage();
      }
      if (action === "theme") {
        themeMode = themeMode === "dark" ? "light" : "dark";
        localStorage.setItem(KEYS.themeMode, themeMode);
        applyTheme();
      }
      if (action === "print-formulas") window.print();
      if (action === "ask-hint") askForHint(target.dataset.question);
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
      if (action === "start-past-exam") startPastExam(target);
      if (action === "submit-mock") submitMock(false);
      if (action === "toggle-flag") toggleExamFlag(target.dataset.question);
      if (action === "exit-exam") {
        if (state.mock && !state.mock.submitted && !window.confirm("Exit this exam? Your answers will be discarded.")) return;
        if (state.mock && state.mock.interval) window.clearInterval(state.mock.interval);
        state.mock = null;
        data.questions.pastExams = sourcePastExams;
        localStorage.removeItem(KEYS.mock);
        state.questionIndex = 0;
        renderPractice();
      }
      if (action === "close-chat") document.getElementById("chatDialog").close();
      if (action === "close-image-lightbox") document.getElementById("imageLightbox").close();
      if (action === "image-zoom-in") setImageLightboxZoom(imageZoom + IMAGE_ZOOM_STEP);
      if (action === "image-zoom-out") setImageLightboxZoom(imageZoom - IMAGE_ZOOM_STEP);
      if (action === "image-zoom-reset") resetImageLightboxZoom();
      if (action === "ask-question") {
        const question = getQuestions(state.practiceTab).find(function (item) { return item.id === target.dataset.question; });
        if (question) {
          const localized = localizeEntry(question, "questions", question.id);
          openChat(localized.title + "\n" + localized.prompt + "\nRequired: " + localized.required.join("; ") + (question.revealed ? "\nSolution: " + localized.solution.join("\n") : "\nSolution is currently hidden. Do not reveal it unless the student specifically asks."), localized.title + " · " + localized.topic);
        }
      }
      if (action === "ask-lesson" || action === "simple-explain") {
        const lesson = data.lectures.find(function (item) { return item.id === target.dataset.lesson; });
        if (lesson && action === "simple-explain") explainSimply(lesson);
        if (lesson && action === "ask-lesson") {
          const localized = localizeEntry(lesson, "lessons", lesson.id);
          openChat(localized.title + "\n" + localized.sections.map(function (section) { return section.heading + ": " + section.body + (section.formula ? " Formula: " + section.formula : ""); }).join("\n"), localized.title + " · " + localized.lecture);
        }
      }
    });

    document.getElementById("themePicker").addEventListener("change", function (event) {
      const theme = event.target.value;
      if (!THEME_OPTIONS.includes(theme)) return;
      selectedTheme = theme;
      themeMode = theme === "clean-light" ? "light" : "dark";
      localStorage.setItem(KEYS.theme, selectedTheme);
      localStorage.setItem(KEYS.themeMode, themeMode);
      applyTheme();
    });

    document.addEventListener("change", function (event) {
      if (event.target.matches("[data-exam-duration]")) {
        const duration = Number(event.target.value);
        if (duration === 60 || duration === 120) state.examDuration = duration;
      }
    });

    document.addEventListener("input", function (event) {
      if (event.target.matches("[data-scratch-key]")) {
        scratch[event.target.dataset.scratchKey] = event.target.value;
        saveJson(KEYS.scratch, scratch);
      }
      if (event.target.matches("#formulaSearch")) {
        const query = event.target.value.trim().toLocaleLowerCase();
        let visibleCount = 0;
        document.querySelectorAll("[data-formula-group]").forEach(function (group) {
          const groupTitle = group.querySelector(".formula-group-title").textContent.toLocaleLowerCase();
          let groupMatches = 0;
          group.querySelectorAll("[data-formula-card]").forEach(function (card) {
            const matches = !query || groupTitle.includes(query) || card.textContent.toLocaleLowerCase().includes(query);
            card.hidden = !matches;
            if (matches) groupMatches++;
          });
          group.hidden = groupMatches === 0;
          visibleCount += groupMatches;
        });
        const count = document.querySelector("[data-formula-count]");
        const empty = document.querySelector(".formula-empty");
        if (count) count.textContent = language === "ar" ? visibleCount + " معادلة" : visibleCount + (visibleCount === 1 ? " formula" : " formulas");
        if (empty) empty.hidden = visibleCount > 0;
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && imageLightbox.open) { event.preventDefault(); imageLightbox.close(); return; }
      if (event.target.closest && event.target.closest(".flashcard-scene") && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); state.flipped = !state.flipped; renderFlashcards(); }
      if (event.target.matches && event.target.matches("img.article-image, img.question-image") && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); openImageLightbox(event.target); }
    });

    imageLightbox.addEventListener("click", function (event) { if (event.target === this) this.close(); });
    imageLightbox.addEventListener("keydown", function (event) {
      if (event.key === "Escape") { event.preventDefault(); this.close(); }
    });
    imageLightbox.addEventListener("close", function () {
      resetImageLightboxZoom();
      lightboxImage.removeAttribute("src");
      lightboxImage.alt = "";
    });
    lightboxStage.addEventListener("wheel", function (event) {
      event.preventDefault();
      setImageLightboxZoom(imageZoom + (event.deltaY < 0 ? IMAGE_ZOOM_STEP : -IMAGE_ZOOM_STEP));
    }, { passive: false });
    lightboxStage.addEventListener("click", function (event) { if (event.target === this) imageLightbox.close(); });
    lightboxImage.addEventListener("pointerdown", function (event) {
      if (imageZoom <= IMAGE_ZOOM_MIN || event.button !== 0) return;
      imageDrag = { pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, panX: imagePanX, panY: imagePanY };
      lightboxImage.setPointerCapture(event.pointerId);
      lightboxStage.classList.add("is-dragging");
    });
    lightboxImage.addEventListener("pointermove", function (event) {
      if (!imageDrag || event.pointerId !== imageDrag.pointerId) return;
      imagePanX = imageDrag.panX + event.clientX - imageDrag.startX;
      imagePanY = imageDrag.panY + event.clientY - imageDrag.startY;
      constrainImageLightboxPan();
      updateImageLightboxZoom();
    });
    function stopImageDrag(event) {
      if (!imageDrag || (event && event.pointerId !== imageDrag.pointerId)) return;
      imageDrag = null;
      lightboxStage.classList.remove("is-dragging");
    }
    lightboxImage.addEventListener("pointerup", stopImageDrag);
    lightboxImage.addEventListener("pointercancel", stopImageDrag);

    document.getElementById("toggleKeyVisibility").addEventListener("click", function () {
      const input = document.getElementById("apiKeyInput");
      input.type = input.type === "password" ? "text" : "password";
      this.textContent = input.type === "password" ? "Show" : "Hide";
    });
    document.getElementById("saveSettings").addEventListener("click", function () {
      const value = document.getElementById("apiKeyInput").value.trim();
      const selectedModel = document.getElementById("geminiModel").value;
      if (value) localStorage.setItem(KEYS.apiKey, value);
      else localStorage.removeItem(KEYS.apiKey);
      localStorage.setItem(KEYS.model, GEMINI_MODELS.includes(selectedModel) ? selectedModel : DEFAULT_GEMINI_MODEL);
      document.getElementById("settingsStatus").textContent = uiText("Preferences saved on this device.");
      toast("AI preferences saved.");
    });
    document.getElementById("removeApiKey").addEventListener("click", function () {
      localStorage.removeItem(KEYS.apiKey);
      document.getElementById("apiKeyInput").value = "";
      document.getElementById("settingsStatus").textContent = uiText("API key removed from this device.");
    });
    document.getElementById("chatForm").addEventListener("submit", askChat);
    document.getElementById("settingsDialog").addEventListener("click", function (event) { if (event.target === this) this.close(); });
    document.getElementById("chatDialog").addEventListener("click", function (event) { if (event.target === this) this.close(); });
  }
  init();
}());
