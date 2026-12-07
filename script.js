// عدّلي الصور والنصوص من هذه القائمة فقط
const sectionHeader = {
  eyebrow: "حلولنا المتكاملة",
  title: "أنظمة ذكية تناسب أعمالك",
  description: "حلول تقنية متكاملة تساعدك على إدارة أعمالك بكفاءة وسهولة."
};

const slides = [
  {
    image: "p-01.jpg",
    eyebrow: "01",
    title: "نظام ORGA للعيادات والمستشفيات والمراكز الطبية",
    description: "إدارة المواعيد والملفات الطبية والفوترة ومتابعة رحلة المريض في مكان واحد.",
    linkText: "اعرف المزيد"
  },
  {
    image: "p-02.jpg",
    eyebrow: "02",
    title: "نظام متكامل لشركات المقاولات",
    description: "تتبع المشاريع والتكاليف والمقاولين والموارد من لوحة تحكم واحدة.",
    linkText: "اعرف المزيد"
  },
  {
    image: "p-03.jpg",
    eyebrow: "03",
    title: "نظام إدارة الحجوزات والاشتراكات",
    description: "تنظيم الحجوزات والاشتراكات والمدفوعات مع تجربة عملاء سلسة.",
    linkText: "اعرف المزيد"
  }
];
];

let activeSlide = 0;
let timer;

const hero = document.querySelector(".hero");
const eyebrow = document.getElementById("slideEyebrow");
const title = document.getElementById("slideTitle");
const description = document.getElementById("slideDescription");
const current = document.getElementById("currentSlide");
const dots = document.getElementById("sliderDots");

function showSlide(index) {
  activeSlide = (index + slides.length) % slides.length;
  const slide = slides[activeSlide];
  hero.style.backgroundImage =
    `linear-gradient(270deg, rgba(9,27,57,.86), rgba(9,27,57,.58) 48%, rgba(9,27,57,.12)), url("${slide.image}")`;
  eyebrow.textContent = slide.eyebrow;
  title.innerHTML = slide.title;
  description.textContent = slide.description;
  current.textContent = String(activeSlide + 1).padStart(2, "0");
  [...dots.children].forEach((dot, i) => dot.classList.toggle("selected", i === activeSlide));
}

slides.forEach((_, i) => {
  const dot = document.createElement("button");
  dot.setAttribute("aria-label", `انتقل إلى الشريحة ${i + 1}`);
  dot.addEventListener("click", () => { showSlide(i); restartTimer(); });
  dots.appendChild(dot);
});

function restartTimer() {
  clearInterval(timer);
  timer = setInterval(() => showSlide(activeSlide + 1), 4000);
}
document.getElementById("prevSlide").addEventListener("click", () => { showSlide(activeSlide - 1); restartTimer(); });
document.getElementById("nextSlide").addEventListener("click", () => { showSlide(activeSlide + 1); restartTimer(); });
showSlide(0);
restartTimer();

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});
document.querySelectorAll(".main-nav a").forEach(link => {
  link.addEventListener("click", () => document.getElementById("mainNav").classList.remove("open"));
});
