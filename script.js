// Mobile nav toggle
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');

hamburger.addEventListener('click', () => {
  const isOpen = navbar.classList.toggle('is-open');
  hamburger.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.mobile-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    navbar.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

// Service dropdown keyboard support
const dropBtn = document.querySelector('.nav__dropbtn');
const dropdown = document.querySelector('.nav__dropdown');
if (dropBtn && dropdown) {
  dropBtn.addEventListener('click', () => {
    const isOpen = dropdown.classList.toggle('is-open');
    dropBtn.setAttribute('aria-expanded', String(isOpen));
  });
  document.addEventListener('click', (e) => {
    if (!dropdown.contains(e.target)) {
      dropdown.classList.remove('is-open');
      dropBtn.setAttribute('aria-expanded', 'false');
    }
  });
}

// Scroll-reveal
const revealEls = document.querySelectorAll('.reveal');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (reduceMotion) {
  revealEls.forEach((el) => el.classList.add('is-visible'));
} else if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}

// Active nav link highlight on scroll
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav__link[href^="#"]');

if ('IntersectionObserver' in window && sections.length) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('nav__link--active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );
  sections.forEach((section) => navObserver.observe(section));
}

// Contact form (no backend — friendly confirmation)
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const button = contactForm.querySelector('button[type="submit"]');
    const originalText = button.innerHTML;
    button.innerHTML = 'Message Sent ✓';
    contactForm.reset();
    setTimeout(() => { button.innerHTML = originalText; }, 2500);
  });
}

document.getElementById('year').textContent = new Date().getFullYear();
