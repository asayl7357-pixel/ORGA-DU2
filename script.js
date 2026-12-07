// عدّلي الصور والنصوص من هذه القائمة فقط
const slides = [
  {
    image: "p-01.jpg",
    eyebrow: "حلول تقنية متكاملة",
    title: "نحو مستقبل رقمي أفضل",
    description: "نقدم حلولًا تقنية مبتكرة تساعدك على تطوير أعمالك وتحقيق أهدافك."
  },
  {
    image: "p-02.jpg",
    eyebrow: "نبتكر لنطور",
    title: "تقنية تصنع الفرق",
    description: "نواكب التطور ونقدم خدمات تقنية تواكب احتياجات المستقبل."
  },
  {
    image: "p-03.jpg",
    eyebrow: "شريكك التقني",
    title: "معًا نحو النجاح",
    description: "نساعدك على بناء تجربة رقمية مميزة بخدمات احترافية."
  },
  {
    image: "p-04.jpg",
    eyebrow: "خبرة وابتكار",
    title: "حلول تناسب طموحك",
    description: "نضع خبرتنا في خدمتك لنقدم لك أفضل الحلول."
  },
  {
    image: "p-05.jpg",
    eyebrow: "خدماتنا",
    title: "نطور أعمالك",
    description: "خدمات تقنية تساعدك على الوصول إلى أهدافك."
  },
  {
    image: "p-06.jpg",
    eyebrow: "رؤية مستقبلية",
    title: "نصنع فرصًا جديدة",
    description: "نؤمن بأن التقنية هي أساس التطور والتميز."
  },
  {
    image: "p-07.jpg",
    eyebrow: "الجودة أولويتنا",
    title: "تميز في كل خطوة",
    description: "نعمل لنقدم تجربة رقمية متكاملة."
  },
  {
    image: "p-08.jpg",
    eyebrow: "حلول رقمية",
    title: "أفكار تتحول إلى إنجازات",
    description: "نحول أفكارك إلى حلول تقنية عملية."
  },
  {
    image: "p-09.jpg",
    eyebrow: "نحوّل التحديات إلى فرص",
    title: "ابتكار بلا حدود",
    description: "نساعدك على مواكبة التغيرات التقنية."
  },
  {
    image: "p-10.jpg",
    eyebrow: "ORGA",
    title: "شريكك في التحول الرقمي",
    description: "نرافقك في رحلتك نحو مستقبل رقمي."
  },
  {
    image: "p-11.jpg",
    eyebrow: "تواصل معنا",
    title: "رحلتك تبدأ من هنا",
    description: "يسعدنا أن نكون جزءًا من نجاحك."
  }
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
