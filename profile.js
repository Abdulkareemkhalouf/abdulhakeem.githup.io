const toggleBtn = document.getElementById("theme-toggle");

// استرجاع الثيم المحفوظ مسبقاً إن وُجد
if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light-mode");
    toggleBtn.textContent = "🌙 داكن";
}

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    const isLight = document.body.classList.contains("light-mode");
    toggleBtn.textContent = isLight ? "🌙 داكن" : "☀️ فاتح";
    localStorage.setItem("theme", isLight ? "light" : "dark");
});
const translations = {
    ar: {
        brand: "عبدالحيكم خلوف",
        nav_about: "عني",
        nav_skills: "مهاراتي",
        nav_projects: "مشاريعي",
        nav_contact: "تواصل معي",
        hero_title: "أهلاً، أنا عبد الحكيم 👋",
        hero_desc: "طالب هندسة معلوماتية ومطور برمجيات، شغوف ببناء تطبيقات الويب والموبايل.",
        hero_btn: "شاهد أعمالي",
        skills_title: "مهاراتي",
        projects_title: "مشاريعي",
        filter_all: "الكل",
        filter_web: "ويب",
        filter_mobile: "موبايل",
        p1_title: "لوحة إدارة ومتابعة",
        p1_desc: "واجهة ويب متجاوبة لتنظيم البيانات وعرض التقارير بوضوح.",
        p2_title: "تطبيق متابعة ميدانية",
        p2_desc: "تطبيق موبايل يركز على السرعة وسهولة الاستخدام اليومي.",
        p3_title: "صفحة تعريفية تفاعلية",
        p3_desc: "موقع شخصي مبني بـ HTML و CSS و JavaScript مع تبديل المظهر.",
        footer_text: "© 2026 عبد الحكيم - جميع الحقوق محفوظة",
        contact_title:"تواصل معي"
    },
    en: {
        brand: "Abdulhakeem Khalof",
        nav_about: "About",
        nav_skills: "Skills",
        nav_projects: "Projects",
        nav_contact: "Contact",
        hero_title: "Hi, I'm Abdulhakeem 👋",
        hero_desc: "Software Engineering student and developer passionate about building web and mobile apps.",
        hero_btn: "View My Work",
        skills_title: "My Skills",
        projects_title: "My Projects",
        filter_all: "All",
        filter_web: "Web",
        filter_mobile: "Mobile",
        p1_title: "Management & Tracking Dashboard",
        p1_desc: "A responsive web interface for organizing data and displaying clear reports.",
        p2_title: "Field Tracking App",
        p2_desc: "A mobile application focused on speed and everyday usability.",
        p3_title: "Interactive Portfolio",
        p3_desc: "A personal site built with HTML, CSS, and JavaScript featuring theme switching.",
        footer_text: "© 2026 Abdulhakeem - All rights reserved",
        contact_title:"Contact Me"
    }
};

const langBtn = document.getElementById("lang-toggle");
const i18nElements = document.querySelectorAll("[data-i18n]");

function updateThemeButtonLabel(lang) {
    const isLight = document.body.classList.contains("light-mode");
    if (lang === "en") {
        toggleBtn.textContent = isLight ? "🌙 Dark" : "☀️ Light";
    } else {
        toggleBtn.textContent = isLight ? "🌙 داكن" : "☀️ فاتح";
    }
}

function setLanguage(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    i18nElements.forEach((el) => {
        const key = el.dataset.i18n;
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    langBtn.textContent = lang === "ar" ? "EN" : "AR";
    updateThemeButtonLabel(lang);
    localStorage.setItem("lang", lang);
}

// استرجاع اللغة المحفوظة عند فتح الصفحة
const savedLang = localStorage.getItem("lang") || "ar";
setLanguage(savedLang);

// التبديل عند الضغط على الزر
langBtn.addEventListener("click", () => {
    const currentLang = document.documentElement.lang;
    setLanguage(currentLang === "ar" ? "en" : "ar");
});
const typingEl = document.getElementById("typing-text");
const phrases = {
    ar: ["مطور واجهات ويب", "مطور تطبيقات موبايل", "طالب هندسة معلوماتية"],
    en: ["Web Frontend Developer", "Mobile App Developer", "Software Engineering Student"]
};

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeLoop() {
    const lang = document.documentElement.lang || "ar";
    const list = phrases[lang] || phrases.ar;
    const current = list[phraseIndex % list.length];

    if (isDeleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingEl.textContent = current.substring(0, charIndex);

    let speed = isDeleting ? 50 : 95;

    if (!isDeleting && charIndex === current.length) {
        speed = 1500; // توقف قصير بعد اكتمال الجملة
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex++;
        speed = 400;
    }

    setTimeout(typeLoop, speed);
}

typeLoop();
const revealElements = document.querySelectorAll(".card, #skills h2, .skills-list");
revealElements.forEach((el) => el.classList.add("reveal"));

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target); // يظهر مرة واحدة بسلاسة
            }
        });
    },
    { threshold: 0.15 }
);

revealElements.forEach((el) => observer.observe(el));
const progressBar = document.getElementById("scroll-progress");

window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = `${progress}%`;
});
document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);
    });
});
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", (e) => {
        e.stopPropagation(); // يمنع إغلاق القائمة فوراً بسبب مستمع النقر الخارجي
        const isOpen = navMenu.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // إغلاق القائمة عند الضغط على أي رابط بداخلها
    navMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    // إغلاق القائمة عند الضغط خارجها
    document.addEventListener("click", (e) => {
        if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
            navMenu.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });
}
