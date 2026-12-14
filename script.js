// أسماء الصور الأساسية. يجرّب الموقع الامتدادات الشائعة تلقائياً.
const imageExtensions = ["png", "jpg", "jpeg", "webp"];
function loadNamedImages() {
  document.querySelectorAll("img[data-image]").forEach((img) => {
    const name = img.dataset.image;
    let attempt = 0;
    const tryNext = () => {
      if (attempt >= imageExtensions.length) {
        img.alt = img.alt + " (الصورة غير موجودة داخل مجلد assets)";
        img.style.display = "none";
        return;
      }
      img.src = `assets/${name}.${imageExtensions[attempt++]}`;
    };
    img.onerror = tryNext;
    tryNext();
  });
}

const slides = [
  {
    image: "dashboard-orga",
    title: "حلول تقنية متكاملة تدعم نجاح أعمالك",
    text: "نقدم حلولاً رقمية تساعد منشأتك على التطور والنمو بكفاءة."
  },
  {
    image: "medical",
    title: "حلول رقمية للقطاع الطبي",
    text: "أنظمة تساعد على تنظيم الأعمال ورفع كفاءة الخدمات الطبية."
  },
  {
    image: "construction",
    title: "حلول متكاملة لقطاع المقاولات",
    text: "تقنيات تدعم إدارة المشاريع وتنظيم عمليات العمل."
  }
];

function setupSlider() {
  const image = document.getElementById("slide-image");
  if (!image) return;
  const title = document.getElementById("slide-title");
  const text = document.getElementById("slide-text");
  const dots = [...document.querySelectorAll(".dot")];
  let current = 0;
  function showSlide(index) {
    current = index;
    image.dataset.image = slides[index].image;
    image.removeAttribute("src");
    title.textContent = slides[index].title;
    text.textContent = slides[index].text;
    dots.forEach((dot, i) => dot.classList.toggle("active", i === index));
    loadNamedImages();
  }
  dots.forEach((dot) => dot.addEventListener("click", () => showSlide(Number(dot.dataset.slide))));
  showSlide(0);
  window.setInterval(() => showSlide((current + 1) % slides.length), 6000);
}

document.addEventListener("DOMContentLoaded", () => {
  loadNamedImages();
  setupSlider();
});