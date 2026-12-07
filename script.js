// عدّلي الصور والنصوص من هذه القائمة فقط
const slides = [
  {
    image: "png/الرئيسيه.png",
    eyebrow: "حلول تقنية متكاملة",
    title: "نطوّر أعمالك<br>بحلول رقمية ذكية",
    description: "حلول تقنية متكاملة تساعدك على إدارة أعمالك بكفاءة وسهولة."
  },
  {
    image: "png/الرئيسيه1.png",
    eyebrow: "نبتكر لنصنع الفرق",
    title: "تقنية أسهل<br>ومستقبل أكثر تطوراً",
    description: "نصمم تجارب رقمية تساعد منشأتك على النمو ومواكبة التغيير."
  },
  {
    image: "png/الرئيسيه 2.png",
    eyebrow: "شريك نجاحك",
    title: "حلول تناسب أعمالك<br>وتحقق طموحاتك",
    description: "نضع احتياجاتك في المقدمة ونقدم لك حلولاً عملية ومرنة."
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