(() => {
 const slides=[
  {img:'assets/images/hero-dashboard.jpg',kicker:'مرحبًا بكم في عالم الأعمال الذكية',title:'لحلول الأعمال ORGA',desc:'نطلق لنظام المحاسبة والمستودعات أون لاين رسميًا في 2026. نركز على ابتكار برامج مميزة ومتكاملة تناسب أنشطتكم التجارية الفريدة، لتجربة استخدام سهلة وعملية.'},
  {img:'assets/images/hero-clinic.jpg',kicker:'حلول متخصصة للقطاع الصحي',title:'نظام ORGA للعيادات والمستشفيات والمراكز الطبية',desc:'من العيادة التخصصية إلى المستشفى الكامل: المرضى والمواعيد والملفات الطبية والمختبر والصيدلية والتنويم والعمليات في منظومة واحدة.'},
  {img:'assets/images/hero-construction.jpg',kicker:'منصة متخصصة لإدارة المشاريع والمقاولات',title:'نظام متكامل لشركات المقاولات',desc:'من العقد إلى التسليم: المشاريع والعقود والمناقصات والمستخلصات والتكاليف والجودة والسلامة والمشتريات في مكان واحد.'},
  {img:'assets/images/hero-bookings.jpg',kicker:'منصة متكاملة للحجوزات والاشتراكات',title:'نظام إدارة الحجوزات والاشتراكات',desc:'نظّم الحجوزات والاشتراكات والمدفوعات ومتابعة العملاء من خلال منصة سهلة تساعدك على إدارة أعمالك بكفاءة.'}
 ];
 const image=document.querySelector('#heroImage');
 if(image){let current=0,timer;const title=document.querySelector('#heroTitle'),desc=document.querySelector('#heroDesc'),kicker=document.querySelector('#heroKicker'),count=document.querySelector('#slideCount'),dots=[...document.querySelectorAll('.dot')];
 const show=(i)=>{current=(i+slides.length)%slides.length;const s=slides[current];image.style.opacity=0;setTimeout(()=>{image.src=s.img;image.alt=s.title;image.style.opacity=1},160);title.textContent=s.title;desc.textContent=s.desc;kicker.textContent=s.kicker;count.textContent=String(current+1).padStart(2,'0')+' / 04';dots.forEach((d,n)=>d.classList.toggle('selected',n===current));};
 const restart=()=>{clearInterval(timer);timer=setInterval(()=>show(current+1),4000)};document.querySelector('#next')?.addEventListener('click',()=>{show(current+1);restart()});document.querySelector('#prev')?.addEventListener('click',()=>{show(current-1);restart()});dots.forEach((d,i)=>d.addEventListener('click',()=>{show(i);restart()}));restart();}
 document.querySelector('.hamb')?.addEventListener('click',()=>document.querySelector('.nav')?.classList.toggle('open'));
 document.querySelector('#contactForm')?.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.currentTarget);const subject=encodeURIComponent(f.get('subject')||'رسالة من موقع ORGA DU');const body=encodeURIComponent(`الاسم: ${f.get('name')}\nالبريد: ${f.get('email')}\nالجوال: ${f.get('phone')}\n\nالرسالة:\n${f.get('message')}`);document.querySelector('#formStatus').textContent='سيتم فتح تطبيق البريد لإرسال رسالتك.';location.href=`mailto:info@orga-du.com?subject=${subject}&body=${body}`;});
})();
const heroImages = [
  "assets/images/dashboard-orga.png",
  "assets/images/medical.jpg",
  "assets/images/construction.jpg",
  "assets/images/hero-bookings.jpg"
];

let currentHeroIndex = 0;
const heroImage = document.getElementById("heroImage");

if (heroImage) {
  setInterval(() => {
    currentHeroIndex = (currentHeroIndex + 1) % heroImages.length;
    heroImage.src = heroImages[currentHeroIndex];
  }, 4000);
}
document.addEventListener('DOMContentLoaded', () => {
  // 1. سلايدر الهيرو (انتقال تلقائي كل 3 ثوانٍ)
  const slider = document.querySelector('.hero-slider');
  if (slider) {
    const slides = Array.from(slider.querySelectorAll('.hero-slide'));
    const dots = Array.from(slider.querySelectorAll('.dot'));
    const INTERVAL_MS = 3000;

    let currentIndex = slides.findIndex((slide) => slide.classList.contains('is-active'));
    if (currentIndex === -1) currentIndex = 0;
    let timerId = null;

    function goToSlide(index) {
      if (!slides.length) return;
      currentIndex = (index + slides.length) % slides.length;

      slides.forEach((slide, i) => {
        slide.classList.toggle('is-active', i === currentIndex);
      });

      dots.forEach((dot, i) => {
        const isActive = i === currentIndex;
        dot.classList.toggle('is-active', isActive);
        dot.setAttribute('aria-selected', String(isActive));
      });
    }

    function startAutoPlay() {
      stopAutoPlay();
      if (slides.length > 1) {
        timerId = setInterval(() => {
          goToSlide(currentIndex + 1);
        }, INTERVAL_MS);
      }
    }

    function stopAutoPlay() {
      if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        goToSlide(index);
        startAutoPlay();
      });
    });

    slider.addEventListener('mouseenter', stopAutoPlay);
    slider.addEventListener('mouseleave', startAutoPlay);
    slider.addEventListener('focusin', stopAutoPlay);
    slider.addEventListener('focusout', startAutoPlay);

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopAutoPlay();
      else startAutoPlay();
    });

    goToSlide(currentIndex);
    startAutoPlay();
  }

  // 2. قائمة الجوال (.hamb)
  const hamb = document.querySelector('.hamb');
  const nav = document.querySelector('.nav');
  if (hamb && nav) {
    hamb.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
  }

  // 3. نموذج التواصل (#contactForm)
  const contactForm = document.querySelector('#contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(e.currentTarget);
      const name = encodeURIComponent(data.get('name') || '');
      const msg = encodeURIComponent(data.get('message') || '');
      window.location.href = `mailto:info@orga-du.com?subject=${name}&body=${msg}`;
    });
  }
});
