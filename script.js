const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const navLinks = document.querySelectorAll('.nav-link');

menuButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    navLinks.forEach(item => item.classList.remove('active'));
    link.classList.add('active');
  });
});

document.querySelectorAll('[data-goto]').forEach(link => {
  link.addEventListener('click', () => {
    const target = link.getAttribute('data-goto');
    navLinks.forEach(item => item.classList.toggle('active', item.dataset.page === target));
  });
});

const form = document.querySelector('.contact-form');
form?.addEventListener('submit', event => {
  event.preventDefault();
  const note = form.querySelector('.form-note');
  note.textContent = 'شكراً لتواصلك معنا! تم تجهيز رسالتك، اربطي النموذج ببريد الشركة لاستقبال الرسائل فعلياً.';
  form.reset();
});

const sections = document.querySelectorAll('main section[id]');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => observer.observe(section));
// Product Slider
const productCards = document.querySelectorAll(".product-card");
const prevSlide = document.getElementById("prevSlide");
const nextSlide = document.getElementById("nextSlide");

let currentSlide = 0;
let sliderTimer;

function showProductSlide(index) {
    if (!productCards.length) return;

    currentSlide = (index + productCards.length) % productCards.length;

    productCards.forEach((card, i) => {
        card.style.display = i === currentSlide ? "block" : "none";
    });
}

function startSlider() {
    clearInterval(sliderTimer);
    sliderTimer = setInterval(() => {
        showProductSlide(currentSlide + 1);
    }, 4000);
}

if (productCards.length && prevSlide && nextSlide) {
    showProductSlide(0);
    startSlider();

    nextSlide.addEventListener("click", () => {
        showProductSlide(currentSlide + 1);
        startSlider();
    });

    prevSlide.addEventListener("click", () => {
        showProductSlide(currentSlide - 1);
        startSlider();
    });
}
// ORGA DU Hero Slider
const heroSlides = document.querySelectorAll(".hero-slide");

let heroCurrentSlide = 0;

if (heroSlides.length > 1) {
  setInterval(() => {
    heroSlides[heroCurrentSlide].classList.remove("active");

    heroCurrentSlide++;

    if (heroCurrentSlide >= heroSlides.length) {
      heroCurrentSlide = 0;
    }

    heroSlides[heroCurrentSlide].classList.add("active");
  }, 3000);
}
