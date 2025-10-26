// نظام اللغات
let currentLanguage = 'ar';

const translations = {
    ar: {
        title: '🚗 مركز المعلومات عن السيارات 🚗',
        description: 'اكتشف مجموعة واسعة من السيارات العالمية',
        searchPlaceholder: '🔍 ابحث عن سيارة...',
        categories: {
            all: 'الكل',
            sedan: 'سيدان',
            suv: 'SUV',
            sports: 'رياضية',
            luxury: 'فاخرة'
        },
        specs: {
            'المحرك': 'المحرك',
            'القوة': 'القوة',
            'السرعة القصوى': 'السرعة القصوى',
            'التسارع': 'التسارع',
            'نوع الدفع': 'نوع الدفع',
            'استهلاك الوقود': 'استهلاك الوقود',
            'نوع المحرك': 'نوع المحرك',
            'البطارية': 'البطارية'
        },
        footer: '© 2024 مركز المعلومات عن السيارات - جميع الحقوق محفوظة',
        noResults: 'لا توجد نتائج',
        noResultsDesc: 'لم نجد أي سيارات تطابق بحثك',
        scrollToTop: 'العودة للأعلى',
        btnEnglish: 'English'
    },
    en: {
        title: '🚗 Car Information Center 🚗',
        description: 'Discover a wide range of global cars',
        searchPlaceholder: '🔍 Search for a car...',
        categories: {
            all: 'All',
            sedan: 'Sedan',
            suv: 'SUV',
            sports: 'Sports',
            luxury: 'Luxury'
        },
        specs: {
            'المحرك': 'Engine',
            'القوة': 'Power',
            'السرعة القصوى': 'Top Speed',
            'التسارع': 'Acceleration',
            'نوع الدفع': 'Drive Type',
            'استهلاك الوقود': 'Fuel Consumption',
            'نوع المحرك': 'Motor Type',
            'البطارية': 'Battery'
        },
        footer: '© 2024 Car Information Center - All Rights Reserved',
        noResults: 'No Results',
        noResultsDesc: 'We couldn\'t find any cars matching your search',
        scrollToTop: 'Back to Top',
        btnEnglish: 'العربية'
    }
};

function setLanguage(lang) {
    currentLanguage = lang;
    const t = translations[lang];
    
    document.getElementById('mainTitle').textContent = t.title;
    document.getElementById('mainDescription').textContent = t.description;
    document.getElementById('searchInput').placeholder = t.searchPlaceholder;
    document.getElementById('footerText').textContent = t.footer;
    document.getElementById('scrollToTop').title = t.scrollToTop;
    document.getElementById('languageBtn').textContent = lang === 'ar' ? t.btnEnglish : 'العربية';
    
    // تحديث أزرار الفئات
    document.querySelectorAll('.filter-btn').forEach(btn => {
        const category = btn.getAttribute('data-category');
        btn.textContent = t.categories[category];
    });
    
    // إذا كان هناك سيارات معروضة، إعادة عرضها
    if (typeof searchCars === 'function') {
        searchCars(currentSearchTerm || '', currentCategory || 'all');
    }
}

// زر تغيير اللغة
document.addEventListener('DOMContentLoaded', function() {
    const languageBtn = document.getElementById('languageBtn');
    languageBtn.addEventListener('click', function() {
        const newLang = currentLanguage === 'ar' ? 'en' : 'ar';
        setLanguage(newLang);
    });
});

function translate(key) {
    return translations[currentLanguage][key] || key;
}

