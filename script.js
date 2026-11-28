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

// Lightweight Swarm-style cursor trail: three decorative cursors follow the real pointer.
// It is disabled on touch devices and for users who prefer reduced motion.
(() => {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const layer = document.createElement('div');
  layer.className = 'swarm-cursor-layer';
  layer.setAttribute('aria-hidden', 'true');
  const colors = ['#35b8ff', '#ff704d', '#a879ff'];
  const cursors = colors.map((color, index) => {
    const node = document.createElement('div');
    node.className = `swarm-cursor cursor-${index + 1}`;
    node.innerHTML = `<svg viewBox="0 0 24 30" aria-hidden="true"><path d="M2 1.5 21.5 16 12.8 17.2 8.3 27.5Z" fill="${color}" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
    layer.appendChild(node);
    return { node, x: -80, y: -80, tx: -80, ty: -80 };
  });
  document.body.appendChild(layer);

  let active = false;
  let raf = 0;
  const offsets = [{ x: 0, y: 0 }, { x: -34, y: 22 }, { x: 28, y: 34 }];
  const move = event => {
    if (event.pointerType === 'touch') return;
    active = true;
    layer.classList.add('is-active');
    cursors.forEach((cursor, i) => {
      cursor.tx = event.clientX + offsets[i].x;
      cursor.ty = event.clientY + offsets[i].y;
      cursor.node.classList.add('is-visible');
    });
    if (!raf) raf = requestAnimationFrame(animate);
  };
  function animate() {
    let moving = false;
    cursors.forEach(cursor => {
      cursor.x += (cursor.tx - cursor.x) * .22;
      cursor.y += (cursor.ty - cursor.y) * .22;
      if (Math.abs(cursor.tx - cursor.x) + Math.abs(cursor.ty - cursor.y) > .4) moving = true;
      cursor.node.style.transform = `translate3d(${cursor.x}px,${cursor.y}px,0)`;
    });
    if (moving || active) raf = requestAnimationFrame(animate);
    else raf = 0;
  }
  window.addEventListener('pointermove', move, { passive: true });
  window.addEventListener('blur', () => {
    active = false;
    layer.classList.remove('is-active');
    cursors.forEach(cursor => cursor.node.classList.remove('is-visible'));
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      active = false;
      layer.classList.remove('is-active');
      cursors.forEach(cursor => cursor.node.classList.remove('is-visible'));
    }
  });
})();
