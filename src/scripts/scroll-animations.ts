const REVEAL_SELECTOR = '[data-reveal], [data-reveal-stagger]';

function getDelay(el: Element): number {
  const raw = el.getAttribute('data-reveal-delay');
  return raw ? Number.parseInt(raw, 10) || 0 : 0;
}

function revealElement(el: Element): void {
  const delay = getDelay(el);
  if (delay > 0) {
    window.setTimeout(() => el.classList.add('is-visible'), delay);
  } else {
    el.classList.add('is-visible');
  }
}

function observeElements(
  observer: IntersectionObserver,
  root: ParentNode = document,
): void {
  root.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
    if (el.classList.contains('is-visible')) return;
    if (el.getAttribute('data-reveal-on') === 'load' || el.getAttribute('data-reveal') === 'load') return;
    observer.observe(el);
  });
}

export function initScrollAnimations(): void {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('[data-reveal-on="load"], [data-reveal="load"]').forEach(revealElement);

  if (reduced) {
    document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        revealElement(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -48px 0px' },
  );

  observeElements(observer);

  const mo = new MutationObserver((mutations) => {
    mutations.forEach((m) => {
      m.addedNodes.forEach((node) => {
        if (!(node instanceof Element)) return;
        if (node.matches(REVEAL_SELECTOR)) {
          if (node.getAttribute('data-reveal-on') === 'load' || node.getAttribute('data-reveal') === 'load') {
            revealElement(node);
            return;
          }
          observer.observe(node);
        }
        observeElements(observer, node);
      });
    });
  });

  mo.observe(document.body, { childList: true, subtree: true });
}

initScrollAnimations();
