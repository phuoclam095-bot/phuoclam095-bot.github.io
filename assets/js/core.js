// --- 1. KHÓA GIAO DIỆN SÁNG / TỐI NGAY LẬP TỨC TRONG <HEAD> ---
function syncMobileThemeColor(theme) {
    const color = theme === 'light' ? '#ffffff' : '#0f1117';
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
        meta = document.createElement('meta');
        meta.name = 'theme-color';
        document.head.appendChild(meta);
    }
    meta.content = color;
}

(function () {
    const savedTheme = localStorage.getItem('site_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    syncMobileThemeColor(savedTheme);
})();

function updateThemeUI(theme) {
    const icon = document.getElementById('themeIcon');
    if (icon) {
        icon.className = theme === 'light' ? 'fas fa-sun' : 'fas fa-moon';
    }
    syncMobileThemeColor(theme);
}

function toggleDarkMode() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('site_theme', newTheme);
    updateThemeUI(newTheme);
}

// --- 2. ĐỒNG BỘ NGÔN NGỮ TOÀN HỆ THỐNG (KHÔNG GIỰT KHI CHUYỂN TAB) ---
function getActiveLang() {
    return localStorage.getItem('preferred_lang') || localStorage.getItem('site_lang') || 'vi';
}

function updateLangUI(lang) {
    const btnVi = document.getElementById('btnVi');
    const btnEn = document.getElementById('btnEn');
    if (!btnVi || !btnEn) return;

    btnVi.classList.toggle('active', lang !== 'en');
    btnEn.classList.toggle('active', lang === 'en');
}
function getTranslation(key) {
    const activeLang = getActiveLang();
    const cached = localStorage.getItem(`i18n_dict_${activeLang}`);
    if (!cached) return '';
    try {
        const dict = JSON.parse(cached);
        return dict[key] || '';
    } catch (e) {
        return '';
    }
}
function applyTranslations(lang) {
    const activeLang = lang || getActiveLang();
    updateLangUI(activeLang);

    const cacheKey = `i18n_dict_${activeLang}`;
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
        try {
            const translations = JSON.parse(cached);
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (translations[key]) el.innerHTML = translations[key];
            });
            document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
                const key = el.getAttribute('data-i18n-placeholder');
                if (translations[key]) el.placeholder = translations[key];
            });
            document.querySelectorAll('[data-i18n-title]').forEach(el => {
                const key = el.getAttribute('data-i18n-title');
                if (translations[key]) el.title = translations[key];
            });
            // --- DÁN THÊM VÀO ĐÂY ---
            document.querySelectorAll('[data-i18n-value]').forEach(el => {
                const key = el.getAttribute('data-i18n-value');
                if (translations[key]) el.value = translations[key];
            });
        } catch (e) {}
    }
}

async function changeLanguage(lang) {
    localStorage.setItem('preferred_lang', lang);
    localStorage.setItem('site_lang', lang);
    updateLangUI(lang);

    const cacheKey = `i18n_dict_${lang}`;
    if (localStorage.getItem(cacheKey)) {
        applyTranslations(lang);
    }

    try {
        const response = await fetch(`./assets/locales/${lang}.json`);
        if (response.ok) {
            const translations = await response.json();
            localStorage.setItem(cacheKey, JSON.stringify(translations));
            applyTranslations(lang);
        }
    } catch (e) {
        console.error("Lỗi tải từ điển ngôn ngữ:", e);
    }

    const bubble = document.getElementById('aiSuggestion');
    if (bubble && bubble.style.display === 'block') {
        const userName = localStorage.getItem('admin_name') || (lang === 'en' ? 'there' : 'Anh/Chị');
        bubble.innerHTML = lang === 'en'
            ? `Hello <strong id="userName">${userName}</strong>! 👋 How can I help you?`
            : `Dạ chào <strong id="userName">${userName}</strong>! 👋 Em hỗ trợ được gì không ạ?`;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('site_theme') || 'dark';
    updateThemeUI(savedTheme);

    const currentLang = getActiveLang();
    localStorage.setItem('preferred_lang', currentLang);
    localStorage.setItem('site_lang', currentLang);
    updateLangUI(currentLang);

    // Chỉ gọi fetch khi cần hoặc áp dụng ngay từ localStorage để không nháy màn hình
    if (localStorage.getItem(`i18n_dict_${currentLang}`)) {
        // Chỉ áp dụng ngay từ cache, không gọi fetch ghi đè lại gây giật layout
        applyTranslations(currentLang);
    } else if (currentLang === 'en') {
        changeLanguage(currentLang);
    } else {
        // Nạp ngầm vi.json vào cache cho các lần chuyển đổi sau
        fetch('./assets/locales/vi.json')
            .then(r => r.ok ? r.json() : null)
            .then(data => { if (data) localStorage.setItem('i18n_dict_vi', JSON.stringify(data)); })
            .catch(() => {});
    }
});
