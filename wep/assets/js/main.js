
/**
 * =============================================
 * دليل فعاليات الجامعة الافتراضية
 * JavaScript الرئيسي
 * =============================================
 */

document.addEventListener('DOMContentLoaded', function() {

    // ========== 1. الوضع الليلي (Dark Mode) ==========
    const darkModeToggle = document.getElementById('darkModeToggle');
    
    // استعادة تفضيلات المستخدم من localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        if (darkModeToggle) {
            darkModeToggle.innerHTML = '☀️ وضع نهاري';
        }
    }
    
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            
            if (document.body.classList.contains('dark-mode')) {
                localStorage.setItem('theme', 'dark');
                darkModeToggle.innerHTML = '☀️ وضع نهاري';
            } else {
                localStorage.setItem('theme', 'light');
                darkModeToggle.innerHTML = '🌙 وضع ليلي';
            }
        });
    }

    // ========== 2. زر العودة للأعلى ==========
    const backToTopBtn = document.getElementById('backToTop');
    if (backToTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                backToTopBtn.style.display = 'flex';
            } else {
                backToTopBtn.style.display = 'none';
            }
        });
        
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ========== 3. فلترة الفعاليات ==========
    const filterButtons = document.querySelectorAll('.filter-btn');
    const eventItems = document.querySelectorAll('.event-item');
    const searchInput = document.getElementById('searchInput');
    const dateFilter = document.getElementById('dateFilter');
    const locationFilter = document.getElementById('locationFilter');
    const resetBtn = document.getElementById('resetFilters');
    const noResultsMsg = document.getElementById('noResults');

    // دالة الفلترة الرئيسية
    function filterEvents() {
        if (!eventItems.length) return;
        
        const activeFilter = document.querySelector('.filter-btn.active')?.getAttribute('data-filter') || 'all';
        const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
        const dateValue = dateFilter ? dateFilter.value : 'all';
        const locationValue = locationFilter ? locationFilter.value : 'all';
        
        let visibleCount = 0;
        
        eventItems.forEach(item => {
            const category = item.getAttribute('data-category');
            const eventDate = item.getAttribute('data-date') || '';
            const eventLocation = item.getAttribute('data-location') || '';
            const cardTitle = item.querySelector('.card-title')?.textContent.toLowerCase() || '';
            const cardText = item.querySelector('.card-text')?.textContent.toLowerCase() || '';
            
            let show = true;
            
            // فلترة التصنيف
            if (activeFilter !== 'all' && category !== activeFilter) {
                show = false;
            }
            
            // فلترة التاريخ
            if (dateValue !== 'all' && !eventDate.includes(dateValue)) {
                show = false;
            }
            
            // فلترة المكان
            if (locationValue !== 'all' && eventLocation !== locationValue) {
                show = false;
            }
            
            // فلترة البحث
            if (searchTerm && !cardTitle.includes(searchTerm) && !cardText.includes(searchTerm)) {
            show = false;
            }
            
            item.style.display = show ? 'block' : 'none';
            if (show) visibleCount++;
        });
        
        // إظهار رسالة عدم وجود نتائج
        if (noResultsMsg) {
            if (visibleCount === 0) {
                noResultsMsg.classList.remove('d-none');
            } else {
                noResultsMsg.classList.add('d-none');
            }
        }
    }

    // أزرار التصنيف
    if (filterButtons.length) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                filterButtons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                filterEvents();
            });
        });
    }
    
    // البحث والفلترة
    if (searchInput) searchInput.addEventListener('input', filterEvents);
    if (dateFilter) dateFilter.addEventListener('change', filterEvents);
    if (locationFilter) locationFilter.addEventListener('change', filterEvents);
    
    // إعادة ضبط الفلاتر
    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            filterButtons.forEach(b => b.classList.remove('active'));
            document.querySelector('.filter-btn[data-filter="all"]')?.classList.add('active');
            if (searchInput) searchInput.value = '';
            if (dateFilter) dateFilter.value = 'all';
            if (locationFilter) locationFilter.value = 'all';
            filterEvents();
        });
    }

    // ========== 4. التحقق من نموذج الاتصال ==========
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            const alertBox = document.getElementById('formAlert');
            
            // إعادة تعيين التنبيه
            alertBox.innerHTML = '';
            alertBox.className = '';
            
            // التحقق من الحقول الفارغة
            if (!name || !email||  !message)
                 {
                showFormAlert('يرجى ملء جميع الحقول المطلوبة.', 'danger', alertBox);
                return;
            }
            
            // التحقق من صحة البريد الإلكتروني
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                showFormAlert('يرجى إدخال بريد إلكتروني صحيح (مثال: name@domain.com).', 'danger', alertBox);
                return;
            }
            
            // نجاح التحقق
            showFormAlert('✅ تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.', 'success', alertBox);
            
            // إعادة تعيين النموذج
            contactForm.reset();
            
            // إخفاء رسالة النجاح بعد 5 ثواني
            setTimeout(() => {
                alertBox.innerHTML = '';
                alertBox.className = '';
            }, 5000);
        });
    }
    
    function showFormAlert(message, type, element) {
        element.className =` alert alert-${type} mt-3`;
        element.innerHTML = message;
    }

    // ========== 5. تحسينات إضافية ==========
    
    // تنشيط الروابط النشطة في النافبار
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // تأثيرات التمرير للبطاقات
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });

});
// ========== 6. دوال مساعدة عامة ==========

// دالة نسخ النص إلى الحافظة
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('تم نسخ الرابط إلى الحافظة!');
    }).catch(() => {
        prompt('انسخ الرابط يدوياً:', text);
    });
}

// دالة حفظ تفضيلات التصنيف (Bonus)
function saveCategoryPreference(category) {
    localStorage.setItem('preferredCategory', category);
}

function loadCategoryPreference() {
    return localStorage.getItem('preferredCategory') || 'all';
}