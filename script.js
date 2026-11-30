// QUICK CUSTOMISATION
// 1) Replace your-email@example.com in index.html with your real email.
// 2) Replace the # links on Instagram / Behance / YouTube with your profile URLs.
// 3) To add a showreel later, replace the showreel placeholder in index.html with an iframe or video element.
// No API keys or paid services are needed.

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

nav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

// Gentle reveal animations, with a fallback for browsers without IntersectionObserver.
const revealTargets = document.querySelectorAll('.section-kicker, .intro-grid, .skills-heading, .skill-card, .work-heading, .project-card, .journey-layout, .showreel-box, .contact h2, .contact-bottom');
revealTargets.forEach(el => el.classList.add('reveal'));

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(el => observer.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add('visible'));
}
