// Scroll reveal: elements fade and slide in once, the first time they enter the viewport.
// Must stay in sync with the selectors in global.css ("Scroll reveal").
const S = 'main > section:not([data-hero])';
const SELECTOR = [`${S} > :not(:has(.lift))`, `${S} > :has(.lift) > :not(:has(.lift)):not(.lift)`, `${S} .lift`].join(',');
const STEP_MS = 60;
const MAX_DELAY_MS = 360;

const root = document.documentElement;
if (root.classList.contains('reveal')) {
  const observer = new IntersectionObserver(
    (entries) => {
      // Elements entering together are staggered top-to-bottom, then left-to-right.
      const entering = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left);
      entering.forEach((entry, i) => {
        const el = entry.target as HTMLElement;
        const delay = Math.min(i * STEP_MS, MAX_DELAY_MS);
        el.style.setProperty('--reveal-delay', `${delay}ms`);
        el.dataset.revealDelay = String(delay);
        el.dataset.revealed = '';
        observer.unobserve(el);
      });
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.06 },
  );
  document.querySelectorAll(SELECTOR).forEach((el) => observer.observe(el));
  // Tells the head script's safety net that the reveal is running.
  root.dataset.revealReady = '';
}
