// --- 1. XỬ LÝ SÁNG / TỐI & TỰ ĐỔI ICON ---
function updateThemeUI(theme) {
    const icon = document.getElementById('themeIcon');
    if (!icon) return;
    icon.className = theme === 'light' ? 'fas fa-sun' : 'fas fa-moon';
}

function initTheme() {
    const savedTheme = localStorage.getItem('site_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeUI(savedTheme);
}

function toggleDarkMode() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('site_theme', newTheme);
    updateThemeUI(newTheme);
}

// --- 2. XỬ LÝ ĐA NGÔN NGỮ KHÔNG GIỰT (CACHE SESSIONSTORAGE) ---
function updateLangUI(lang) {
    const btnVi = document.getElementById('btnVi');
    const btnEn = document.getElementById('btnEn');
    if (!btnVi || !btnEn) return;

    btnVi.classList.toggle('active', lang !== 'en');
    btnEn.classList.toggle('active', lang === 'en');
}

function applyTranslationsToDOM(translations) {
    if (!translations) return;
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[key]) {
            element.innerHTML = translations[key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        if (translations[key]) {
            element.placeholder = translations[key];
        }
    });
}

async function changeLanguage(lang) {
    localStorage.setItem('preferred_lang', lang);
    updateLangUI(lang);

    // 1. Áp dụng ngay từ cache nếu đã có để không bị nháy chữ
    const cacheKey = `i18n_cache_${lang}`;
    const cachedRaw = sessionStorage.getItem(cacheKey);
    if (cachedRaw) {
        try {
            applyTranslationsToDOM(JSON.parse(cachedRaw));
        } catch (e) {}
    }

    // 2. Chỉ fetch nếu là tiếng Anh hoặc chưa có trong cache
    if (!cachedRaw) {
        try {
            const response = await fetch(`./assets/locales/${lang}.json`);
            const translations = await response.json();
            sessionStorage.setItem(cacheKey, JSON.stringify(translations));
            applyTranslationsToDOM(translations);
        } catch (e) {
            console.error("Lỗi chuyển đổi ngôn ngữ:", e);
        }
    }

    if (typeof allContractsGlobal !== 'undefined' && Array.isArray(allContractsGlobal)) {
        if (typeof populateMonthFilter === 'function') populateMonthFilter(allContractsGlobal);
        if (typeof renderTable === 'function') renderTable(allContractsGlobal);
    }

    const bubble = document.getElementById('aiSuggestion');
    if (bubble && bubble.style.display === 'block') {
        const userName = localStorage.getItem('admin_name') || 'Anh/Chị';
        bubble.innerHTML = lang === 'en'
            ? `Hello <strong id="userName">${userName}</strong>! 👋 How can I help you?`
            : `Dạ chào <strong id="userName">${userName}</strong>! 👋 Em hỗ trợ được gì không ạ?`;
    }
}

function initLanguage() {
    const savedLang = localStorage.getItem('preferred_lang') || 'vi';
    updateLangUI(savedLang);
    // Nếu đang là tiếng Việt mặc định và chưa từng chuyển sang EN thì không cần fetch lại gây giật
    if (savedLang === 'vi' && !sessionStorage.getItem('i18n_cache_vi')) {
        return;
    }
    changeLanguage(savedLang);
}

// Chạy ngay khi script được nạp (không đợi chậm trễ)
initTheme();
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initLanguage();
});
