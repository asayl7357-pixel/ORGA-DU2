document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const sliderContainer = document.querySelector('.slider-container');
    
    let currentSlide = 0;
    const slideIntervalTime = 4000; // 4000 مللي ثانية = 4 ثواني
    let slideInterval;

    // دالة عرض الشريحة المطلوبة
    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            dots[i].classList.remove('active');
        });
        
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }

    // الانتقال للشريحة التالية
    function nextSlide() {
        let next = (currentSlide + 1) % slides.length;
        showSlide(next);
    }

    // إعادة ضبط المؤقت التلقائي
    function resetTimer() {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, slideIntervalTime);
    }

    // تفعيل النقر على النقاط السفلية للتنقل اليدوي
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            resetTimer();
        });
    });

    // إيقاف التبديل التلقائي مؤقتاً عند تمرير الفأرة فوق السلايدر (ميزة إضافية مفيدة للمستخدم)
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', () => {
            clearInterval(slideInterval);
        });

        sliderContainer.addEventListener('mouseleave', () => {
            resetTimer();
        });
    }

    // بدء التشغيل التلقائي كل 4 ثواني
    slideInterval = setInterval(nextSlide, slideIntervalTime);
});
document.querySelectorAll('.orga-navy-btn').forEach(function (button) {
    button.addEventListener('click', function () {
        const targetUrl = this.getAttribute('data-target');
        if (targetUrl) {
            window.location.href = targetUrl;
        }
    });
});
