export function initMenuTabs(): void {
  const tabs = document.querySelectorAll<HTMLAnchorElement>('.menu-tab');
  const sections = document.querySelectorAll<HTMLElement>('.menu-section');

  function activateTab(id: string): void {
    tabs.forEach((tab) => {
      const active = tab.getAttribute('data-tab') === id;
      tab.classList.toggle('is-active', active);
      if (active) tab.setAttribute('aria-current', 'true');
      else tab.removeAttribute('aria-current');
    });
  }

  if (sections.length && tabs.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit?.target?.id) activateTab(hit.target.id);
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: [0, 0.2, 0.4] },
    );
    sections.forEach((s) => observer.observe(s));
  }

  const hash = window.location.hash.slice(1);
  if (hash && document.getElementById(hash)) activateTab(hash);
}

initMenuTabs();
