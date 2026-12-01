const navLinks = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('.page');
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

function showPage(pageId) {
  const target = document.getElementById(pageId);
  if (!target) return;

  pages.forEach(page => page.classList.toggle('active', page.id === pageId));
  navLinks.forEach(link => {
    const selected = link.dataset.page === pageId;
    link.classList.toggle('active', selected);
    if (selected) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

navLinks.forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    const pageId = link.dataset.page;
    history.replaceState(null, '', `#${pageId}`);
    showPage(pageId);
  });
});

menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

const initialPage = location.hash.replace('#', '');
showPage(['home', 'about', 'services', 'contact'].includes(initialPage) ? initialPage : 'home');
document.getElementById('year').textContent = new Date().getFullYear();
