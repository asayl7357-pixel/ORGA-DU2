document.addEventListener("DOMContentLoaded", () => {
  // 1. سلايدر الصفحة الرئيسية (3 شرائح فقط)
  const slides = [
    {
      image: "p-01.jpg",
      eyebrow: "01 — حلولنا المتكاملة",
      title: "نظام ORGA للعيادات والمستشفيات والمراكز الطبية",
      description: "إدارة المواعيد والملفات الطبية والفوترة ومتابعة رحلة المريض في مكان واحد."
    },
    {
      image: "p-02.jpg",
      eyebrow: "02 — حلولنا المتكاملة",
      title: "نظام متكامل لشركات المقاولات",
      description: "تتبع المشاريع والتكاليف والمقاولين والموارد من لوحة تحكم واحدة."
    },
    {
      image: "p-03.jpg",
      eyebrow: "03 — حلولنا المتكاملة",
      title: "نظام إدارة الحجوزات والاشتراكات",
      description: "تنظيم الحجوزات والاشتراكات والمدفوعات مع تجربة عملاء سلسة."
    }
  ];

  const heroSection = document.getElementById("home");
  const slideEyebrow = document.getElementById("slideEyebrow");
  const slideTitle = document.getElementById("slideTitle");
  const slideDescription = document.getElementById("slideDescription");
  const prevBtn = document.getElementById("prevSlide");
  const nextBtn = document.getElementById("nextSlide");
  const dotsContainer = document.getElementById("sliderDots");
  const currentSlideEl = document.getElementById("currentSlide");

  let currentIndex = 0;

  function renderDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = "";
    slides.forEach((_, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = idx === currentIndex ? "dot active" : "dot";
      dot.setAttribute("aria-label", `الشريحة ${idx + 1}`);
      dot.addEventListener("click", () => {
        currentIndex = idx;
        updateSlider();
      });
      dotsContainer.appendChild(dot);
    });
  }

  function updateSlider() {
    const slide = slides[currentIndex];
    if (!slide) return;

    if (heroSection) {
      heroSection.style.backgroundImage = `url('${slide.image}')`;
    }
    if (slideEyebrow) slideEyebrow.textContent = slide.eyebrow;
    if (slideTitle) slideTitle.textContent = slide.title;
    if (slideDescription) slideDescription.textContent = slide.description;
    if (currentSlideEl) {
      currentSlideEl.textContent = String(currentIndex + 1).padStart(2, "0");
    }

    if (dotsContainer) {
      const dots = dotsContainer.querySelectorAll("button");
      dots.forEach((dot, idx) => {
        dot.classList.toggle("active", idx === currentIndex);
      });
    }
  }

  if (slides.length > 0 && slideTitle) {
    renderDots();
    updateSlider();

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        updateSlider();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        currentIndex = (currentIndex + 1) % slides.length;
        updateSlider();
      });
    }
  }

  // 2. قائمة الجوال وتحديث الرابط النشط في الهيدر
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav") || document.querySelector(".main-nav");
  const navLinks = document.querySelectorAll(".main-nav a");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      mainNav.classList.toggle("active");
      menuToggle.classList.toggle("open");
    });
  }

  // 3. تمرير سلس لروابط الأقسام (#home, #about, #services, #contact)
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      if (targetId && targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });

          navLinks.forEach((a) => a.classList.remove("active"));
          if (link.closest(".main-nav")) {
            link.classList.add("active");
          }

          if (mainNav) mainNav.classList.remove("active");
        }
      }
    });
  });

  // 4. ظهور ناعم لبطاقات (عن ORGA / من نحن) و (خدماتنا) و (تواصل معنا) عند التمرير
  const animatedElements = document.querySelectorAll(
    ".about-hero, .about-box, .value-item, .info-card, .services-hero, .service-card, .why-orga, .contact-hero, .contact-card, .contact-form-box, .contact-bottom-bar"
  );

  if ("IntersectionObserver" in window && animatedElements.length > 0) {
    animatedElements.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(16px)";
      el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    });

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    animatedElements.forEach((el) => observer.observe(el));
  }

  // 5. معالجة إرسال نموذج "أرسل لنا رسالة" في قسم تواصل معنا
  const contactForm = document.querySelector(".orga-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const fullName = document.getElementById("fullName")?.value.trim() || "";
      const email = document.getElementById("email")?.value.trim() || "";
      const phone = document.getElementById("phone")?.value.trim() || "";
      const message = document.getElementById("message")?.value.trim() || "";

      if (!fullName || !email || !phone || !message) {
        alert("يرجى تعبئة جميع الحقول المطلوبة.");
        return;
      }

      // رسالة تأكيد للمستخدم وتفريغ الحقول
      alert(`شكرًا لك يا ${fullName}، تم استلام رسالتك بنجاح وسيتواصل معك فريق ORGA قريبًا.`);
      contactForm.reset();
    });
  }
});
