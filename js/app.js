const subjects = [
  { name: "الرياضيات", icon: "∑", lessons: 12, accent: "#2d82bd", description: "الأعداد، الجبر والهندسة" },
  { name: "علوم الحاسوب", icon: "<>", lessons: 8, accent: "#4b68c7", description: "التقنية والحوسبة" },
  { name: "التربية الإسلامية", icon: "☾", lessons: 10, accent: "#2a9a78", description: "العبادة والقيم والسيرة" },
  { name: "اللغة العربية", icon: "ع", lessons: 14, accent: "#d68b35", description: "القراءة والكتابة والأدب" },
  { name: "اللغة الإنجليزية", icon: "Aa", lessons: 11, accent: "#6a75cf", description: "Listening، Reading & Writing" },
  { name: "العلوم", icon: "⚗", lessons: 13, accent: "#2c9b91", description: "الحياة والطبيعة والكون" },
  { name: "المهارات الرقمية", icon: "▦", lessons: 9, accent: "#5587bb", description: "التصفح والإنتاج الآمن" },
  { name: "البرمجة والذكاء الاصطناعي", icon: "{ }", lessons: 7, accent: "#805bb8", description: "الفكر البرمجي والتقنية" }
];

const lessons = [
  { id: 1, title: "أساسيات علوم الحاسوب", subject: "علوم الحاسوب", stage: "متوسط", duration: "25 دقيقة", color: "#3d77c6", summary: "تعرف على مكونات الحاسوب وكيفية معالجته للمعلومات.", points: ["مكونات الحاسوب", "البيانات والمعلومات", "أنظمة التشغيل"] },
  { id: 2, title: "مقدمة في البرمجة", subject: "البرمجة والذكاء الاصطناعي", stage: "متوسط", duration: "35 دقيقة", color: "#725cc2", summary: "خطوات التفكير البرمجي وحل المشكلات بصورة مرتبة.", points: ["التسلسل", "الشروط", "التكرار"] },
  { id: 3, title: "الدوال الأسية واللوغاريتمية", subject: "الرياضيات", stage: "ثانوي", duration: "40 دقيقة", color: "#2c9aa0", summary: "مدخل مبسط للتفاضل بين الدوال الأسية واللوغاريتمية.", points: ["القاعدة والأساس", "التمثيل البياني", "تطبيقات حياتية"] },
  { id: 4, title: "الطهارة والوضوء", subject: "التربية الإسلامية", stage: "ابتدائي", duration: "20 دقيقة", color: "#3d9d78", summary: "تعلم أحكام الطهارة وأركان الوضوء بطريقة مبسطة.", points: ["أهمية النظافة", "أركان الوضوء", "سنن الوضوء"] },
  { id: 5, title: "مهارات التعلم الرقمي", subject: "المهارات الرقمية", stage: "ابتدائي", duration: "18 دقيقة", color: "#3f83bc", summary: "مبادئ البحث الآمن والتنظيم الرقمي للطلاب.", points: ["البحث المسؤول", "حفظ المصادر", "الأمان الرقمي"] },
  { id: 6, title: "من الحياة إلى الجمل", subject: "اللغة العربية", stage: "متوسط", duration: "30 دقيقة", color: "#d68b35", summary: "تدريب عملي على بناء الجمل وفهم المعنى والسياق.", points: ["أنواع الجمل", "ربط الأفكار", "الكتابة الواضحة"] }
];

const libraryItems = [
  { title: "مختصر علوم الحاسوب", type: "كتاب رقمي", color: "#477cb8" },
  { title: "رياضيات للمستكشفين", type: "ملف تدريبي", color: "#35a3a3" },
  { title: "مبادئ البرمجة", type: "دليل مصور", color: "#7a69b8" },
  { title: "مهارات التعلم الرقمي", type: "نشاط قابل للطباعة", color: "#469c78" }
];

const newsItems = [
  { date: "12 نوفمبر 2026", title: "انطلاق مبادرة المكتبة الرقمية", text: "توفير مصادر تعليمية مبسطة للطلاب في المدينة." },
  { date: "05 نوفمبر 2026", title: "ورشة البرمجة للمرحلة المتوسطة", text: "نشاط جماعي لتطوير منطق حل المشكلات." },
  { date: "28 أكتوبر 2026", title: "يوم المهارات الرقمية الآمنة", text: "جلسات توعوية للممارسات الآمنة على الإنترنت." }
];

function subjectCardTemplate(subject) {
  return `<button type="button" class="subject-card" data-subject="${subject.name}" style="--accent:${subject.accent}">
    <div class="subject-icon">${subject.icon}</div>
    <h3>${subject.name}</h3><p>${subject.description}</p>
    <span>${subject.lessons} درساً</span>
  </button>`;
}

function renderSubjects() {
  document.getElementById("subjectGrid").innerHTML = subjects.map(subjectCardTemplate).join("");
  const filter = document.getElementById("subjectFilter");
  subjects.forEach(subject => {
    const option = document.createElement("option");
    option.value = subject.name;
    option.textContent = subject.name;
    filter.appendChild(option);
  });
}

function lessonIcon() {
  return `<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="10" y="12" width="44" height="38" rx="5"/><path d="M18 21h28M18 29h18M18 37h23M23 50v5M41 50v5M15 55h34"/></svg>`;
}

function renderLessons() {
  const query = document.getElementById("lessonSearch").value.trim().toLowerCase();
  const subject = document.getElementById("subjectFilter").value;
  const stage = document.getElementById("stageFilter").value;
  const filtered = lessons.filter(item =>
    (subject === "all" || item.subject === subject) &&
    (stage === "all" || item.stage === stage) &&
    (!query || `${item.title} ${item.subject} ${item.summary}`.toLowerCase().includes(query))
  );
  document.getElementById("lessonGrid").innerHTML = filtered.map(item => `
    <article class="lesson-card">
      <div class="lesson-cover" style="background:${item.color}">${lessonIcon()}</div>
      <div class="lesson-info">
        <div class="lesson-meta"><span>${item.subject}</span><span>${item.stage}</span></div>
        <h3>${item.title}</h3><p>${item.duration}</p>
        <button type="button" class="lesson-details" data-id="${item.id}">عرض تفاصيل الدرس ←</button>
      </div>
    </article>`).join("");
  document.getElementById("emptyState").hidden = filtered.length !== 0;
}

function renderLibrary() {
  document.getElementById("libraryGrid").innerHTML = libraryItems.map((item, index) => `
    <article class="library-card">
      <div class="book-cover" style="background:${item.color}">${index + 1}</div>
      <div><h3>${item.title}</h3><p>${item.type}</p><button type="button" class="library-open" data-title="${item.title}">فتح الملف ←</button></div>
    </article>`).join("");
}

function renderNews() {
  const symbols = ["◈", "⌘", "◇"];
  document.getElementById("newsGrid").innerHTML = newsItems.map((item, index) => `
    <article class="news-card">
      <div class="news-image"><span>${symbols[index]}</span></div>
      <div class="news-content"><small>${item.date}</small><h3>${item.title}</h3><p>${item.text}</p></div>
    </article>`).join("");
}

const modal = document.getElementById("lessonModal");
const modalTitle = document.getElementById("modalTitle");
const modalSubject = document.getElementById("modalSubject");
const modalBody = document.getElementById("modalBody");

function openModal(title, subject, body) {
  modalTitle.textContent = title;
  modalSubject.textContent = subject;
  modalBody.innerHTML = body;
  modal.showModal();
  document.body.classList.add("modal-open");
}

function closeModal() {
  modal.close();
  document.body.classList.remove("modal-open");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 3200);
}

document.addEventListener("click", event => {
  const subjectButton = event.target.closest(".subject-card");
  if (subjectButton) {
    const subjectName = subjectButton.dataset.subject;
    document.getElementById("subjectFilter").value =
      subjects.some(subject => subject.name === subjectName) ? subjectName : "all";
    document.getElementById("lessonSearch").value = "";
    renderLessons();
    document.getElementById("lessons").scrollIntoView({ behavior: "smooth" });
  }
  const lessonButton = event.target.closest(".lesson-details");
  if (lessonButton) {
    const lesson = lessons.find(item => item.id === Number(lessonButton.dataset.id));
    openModal(lesson.title, `${lesson.subject} · ${lesson.stage}`, `
      <p>${lesson.summary}</p><h3>ماذا سنتعلم؟</h3>
      <ul>${lesson.points.map(point => `<li>${point}</li>`).join("")}</ul>
      <button type="button" class="button button-primary modal-action">بدء الدرس</button>`);
  }
  if (event.target.closest(".modal-action")) {
    closeModal();
    showToast("تم إضافة الدرس إلى رحلتك التعليمية");
  }
  const libraryButton = event.target.closest(".library-open");
  if (libraryButton) openModal(libraryButton.dataset.title, "المكتبة التعليمية", "<p>هذا ملف تجريبي يوضح آلية استعراض المصادر داخل المنصة.</p><button type=\"button\" class=\"button button-primary modal-action\">تم الحفظ للمراجعة</button>");
  const skillButton = event.target.closest(".open-skill");
  if (skillButton) openModal(skillButton.dataset.title, "مسارات تقنية", "<p>اختر المسار المناسب وابدأ بتطبيق مهارة عملية في كل درس.</p><ul><li>برمجة للمبتدئين</li><li>التعامل المسؤول مع الذكاء الاصطناعي</li><li>الأمن الرقمي</li></ul><button type=\"button\" class=\"button button-primary modal-action\">اختيار مسار</button>");
  const quizButton = event.target.closest(".open-quiz, .open-activity");
  if (quizButton) openModal(quizButton.dataset.title, "نشاط تفاعلي تجريبي", "<p>الأنشطة والاختبارات تعمل كنماذج توضيحية قابلة للتطوير دون اتصال بالإنترنت.</p><button type=\"button\" class=\"button button-primary modal-action\">بدء النشاط المحلي</button>");
  const teacherButton = event.target.closest(".open-teacher");
  if (teacherButton) openModal(teacherButton.dataset.title, "مساحة المعلم", "<p>تم تجهيز هذا النموذج للاستخدام المحلي.</p><label style=\"display:grid;gap:6px\">عنوان العمل<input type=\"text\" style=\"padding:10px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink)\"></label><button type=\"button\" class=\"button button-primary modal-action\">حفظ محلياً</button>");
});

document.getElementById("closeModal").addEventListener("click", closeModal);
modal.addEventListener("click", event => {
  if (event.target === modal) closeModal();
});
modal.addEventListener("close", () => document.body.classList.remove("modal-open"));

document.getElementById("lessonSearch").addEventListener("input", renderLessons);
document.getElementById("subjectFilter").addEventListener("change", renderLessons);
document.getElementById("stageFilter").addEventListener("change", renderLessons);

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
navLinks.addEventListener("click", event => {
  if (event.target.matches("a")) {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-links a").forEach(item => item.classList.remove("active"));
    link.classList.add("active");
  });
});

const themeToggle = document.querySelector(".theme-toggle");
function applyTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  themeToggle.setAttribute("aria-label", theme === "dark" ? "تفعيل الوضع النهاري" : "تفعيل الوضع الليلي");
}
const savedTheme = localStorage.getItem("hilaliyah-theme");
applyTheme(savedTheme === "dark" ? "dark" : "light");
themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
  applyTheme(nextTheme);
  localStorage.setItem("hilaliyah-theme", nextTheme);
  showToast(nextTheme === "dark" ? "تم تفعيل الوضع الليلي" : "تم تفعيل الوضع النهاري");
});

const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => backToTop.classList.toggle("visible", window.scrollY > 500));
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();
  const error = document.getElementById("formError");
  if (!name || !email || !message) {
    error.textContent = "يرجى استكمال جميع الحقول.";
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    error.textContent = "يرجى إدخال بريد إلكتروني صحيح.";
    return;
  }
  error.textContent = "";
  form.reset();
  showToast("تم إرسال رسالتك بنجاح");
});

document.getElementById("showLibrary").addEventListener("click", () => {
  document.getElementById("library").scrollIntoView({ behavior: "smooth" });
  showToast("تم عرض مواد المكتبة");
});

document.getElementById("year").textContent = new Date().getFullYear();
renderSubjects();
renderLessons();
renderLibrary();
renderNews();
