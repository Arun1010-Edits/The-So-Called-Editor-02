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


// Four-image showreel carousel: auto-advances, with manual arrow and dot controls.
(() => {
  const carousel = document.querySelector('[data-showreel-carousel]');
  if (!carousel) return;

  const track = carousel.querySelector('.showreel-track');
  const slides = Array.from(carousel.querySelectorAll('.showreel-slide'));
  const dots = Array.from(carousel.querySelectorAll('.showreel-dot'));
  const prev = carousel.querySelector('.showreel-prev');
  const next = carousel.querySelector('.showreel-next');
  const title = carousel.querySelector('.showreel-caption strong');
  const subtitle = carousel.querySelector('.showreel-caption small');
  const count = carousel.querySelector('.showreel-count');
  const captions = [
    ['Creative Editor Studio', 'Personal Branding · Cinematic Studio'],
    ['Neon Editor Workspace', 'Blue Neon · Software Showcase'],
    ['Cinematic Editor Portrait', 'Orange & Blue · Film Grade'],
    ['Creative Editor Poster', 'Portfolio Artwork · Visual Identity']
  ];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let active = 0;
  let timer = null;

  function showSlide(index) {
    active = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${active * 100}%)`;
    slides.forEach((slide, i) => slide.setAttribute('aria-hidden', String(i !== active)));
    dots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === active);
      if (i === active) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    title.textContent = captions[active][0];
    subtitle.textContent = captions[active][1];
    count.innerHTML = `${String(active + 1).padStart(2, '0')} <i>/</i> ${String(slides.length).padStart(2, '0')}`;
  }

  function stopAutoplay() {
    if (timer) window.clearInterval(timer);
    timer = null;
  }
  function startAutoplay() {
    stopAutoplay();
    if (reducedMotion || document.hidden) return;
    timer = window.setInterval(() => showSlide(active + 1), 4500);
  }
  function manualMove(index) {
    showSlide(index);
    startAutoplay();
  }

  prev.addEventListener('click', () => manualMove(active - 1));
  next.addEventListener('click', () => manualMove(active + 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => manualMove(i)));
  carousel.addEventListener('mouseenter', stopAutoplay);
  carousel.addEventListener('mouseleave', startAutoplay);
  carousel.addEventListener('focusin', stopAutoplay);
  carousel.addEventListener('focusout', event => {
    if (!carousel.contains(event.relatedTarget)) startAutoplay();
  });
  document.addEventListener('visibilitychange', () => document.hidden ? stopAutoplay() : startAutoplay());
  carousel.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); manualMove(active - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); manualMove(active + 1); }
  });

  showSlide(0);
  startAutoplay();
})();
