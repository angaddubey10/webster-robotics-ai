const home = document.querySelector('[data-home]');
const toggle = document.querySelector('#motion-toggle');
const label = document.querySelector('#motion-label');
const description = document.querySelector('#motion-description');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
const reveals = [...home.querySelectorAll('[data-reveal]')];
const scene = home.querySelector('.hero-scene');
let userPaused = false;
let revealObserver;
let pointerFrame = 0;

function resetPointer() {
  cancelAnimationFrame(pointerFrame);
  pointerFrame = 0;
  scene.style.removeProperty('--pointer-x');
  scene.style.removeProperty('--pointer-y');
}

function revealAll() {
  revealObserver?.disconnect();
  reveals.forEach((element) => element.classList.add('is-visible'));
  home.classList.remove('reveal-enabled');
}

function updateMotion() {
  const paused = reducedMotion.matches || userPaused;
  home.dataset.motion = paused ? 'paused' : 'playing';
  toggle.setAttribute('aria-pressed', String(paused));
  toggle.disabled = reducedMotion.matches;
  label.textContent = reducedMotion.matches ? 'Reduced motion on' : paused ? 'Resume animations' : 'Pause animations';
  description.textContent = reducedMotion.matches
    ? 'Decorative animations are off because your system requests reduced motion.'
    : 'Pause decorative motion. All content and navigation remain available.';
  if (paused) {
    revealAll();
    resetPointer();
  } else if ('IntersectionObserver' in window) {
    revealObserver?.disconnect();
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });
    reveals.filter((element) => !element.classList.contains('is-visible')).forEach((element) => revealObserver.observe(element));
    home.classList.add('reveal-enabled');
  }
}

toggle.addEventListener('click', () => {
  userPaused = !userPaused;
  updateMotion();
});
reducedMotion.addEventListener('change', updateMotion);
finePointer.addEventListener('change', resetPointer);
home.addEventListener('focusin', (event) => {
  const element = event.target.closest('[data-reveal]');
  if (element) {
    element.classList.add('is-visible');
    revealObserver?.unobserve(element);
  }
});

scene.addEventListener('pointermove', (event) => {
  if (reducedMotion.matches || userPaused || !finePointer.matches || event.pointerType !== 'mouse') return;
  cancelAnimationFrame(pointerFrame);
  const bounds = scene.getBoundingClientRect();
  const x = Math.max(-1, Math.min(1, (event.clientX - bounds.left) / bounds.width * 2 - 1));
  const y = Math.max(-1, Math.min(1, (event.clientY - bounds.top) / bounds.height * 2 - 1));
  pointerFrame = requestAnimationFrame(() => {
    scene.style.setProperty('--pointer-x', `${(x * 7).toFixed(2)}px`);
    scene.style.setProperty('--pointer-y', `${(y * 5).toFixed(2)}px`);
    pointerFrame = 0;
  });
});
scene.addEventListener('pointerleave', resetPointer);
document.addEventListener('visibilitychange', () => {
  home.classList.toggle('page-inactive', document.hidden);
  if (document.hidden) resetPointer();
});

if ('IntersectionObserver' in window) {
  const heroObserver = new IntersectionObserver(([entry]) => {
    home.classList.toggle('hero-out-of-view', !entry.isIntersecting);
  }, { rootMargin: '80px' });
  heroObserver.observe(home.querySelector('.hero'));
}

updateMotion();
toggle.hidden = false;
