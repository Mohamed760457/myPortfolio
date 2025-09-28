// Mohamed Alii — One-page Portfolio Interactions
// - Mobile nav toggle
// - Smooth scroll active state
// - Reveal on scroll
// - Parallax hero background

// Utility: throttle
function throttle(fn, wait) {
  let inThrottle = false;
  return function throttled() {
    if (inThrottle) return;
    inThrottle = true;
    fn.apply(this, arguments);
    setTimeout(() => (inThrottle = false), wait);
  };
}

// Mobile menu toggle
const navToggle = document.querySelector('.nav-toggle');
const body = document.body;
if (navToggle) {
  navToggle.addEventListener('click', () => {
    const isOpen = body.classList.toggle('menu-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    body.classList.remove('menu-open');
    navToggle && navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Active link on scroll
const sections = document.querySelectorAll('main.section, section.section');
const navLinks = document.querySelectorAll('.nav-links a');
const sectionMap = Array.from(sections).map((sec) => ({ id: sec.id, el: sec }));

function setActiveLink() {
  const scrollPos = window.scrollY + 70; // account for navbar
  let current = sectionMap[0]?.id || 'home';
  for (const { id, el } of sectionMap) {
    if (el.offsetTop <= scrollPos) current = id;
  }
  navLinks.forEach((a) => {
    if (a.getAttribute('href') === `#${current}`) a.classList.add('active');
    else a.classList.remove('active');
  });
}
window.addEventListener('scroll', throttle(setActiveLink, 150));
window.addEventListener('load', setActiveLink);

// Reveal on scroll (IntersectionObserver)
const revealEls = document.querySelectorAll('.reveal');
const io = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      io.unobserve(entry.target);
    }
  });
}, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }) : null;

if (io) {
  revealEls.forEach((el) => io.observe(el));
} else {
  // Fallback: make all visible
  revealEls.forEach((el) => el.classList.add('visible'));
}

// Parallax hero background
const heroBg = document.querySelector('.hero-bg');
function parallax() {
  const y = window.scrollY * 0.2; // subtle parallax
  if (heroBg) heroBg.style.transform = `translateY(${y}px)`;
}
window.addEventListener('scroll', throttle(parallax, 16));

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear().toString();

// Prevent default submit (demo purpose)
const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name');
    alert(`Thanks, ${name}! Your message has been sent.`);
    form.reset();
  });
}


