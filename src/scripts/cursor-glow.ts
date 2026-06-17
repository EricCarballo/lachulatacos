export function initCursorGlow(): void {
  const glow = document.getElementById('cursor-glow');
  const orb = glow?.firstElementChild as HTMLElement | null;

  if (!glow || !orb || !window.matchMedia('(pointer: fine)').matches) return;

  let visible = false;
  let ticking = false;
  let lastX = 0;
  let lastY = 0;

  const paint = () => {
    orb.style.left = `${lastX}px`;
    orb.style.top = `${lastY}px`;
    if (!visible) {
      glow.style.opacity = '1';
      visible = true;
    }
    ticking = false;
  };

  const move = (e: MouseEvent) => {
    lastX = e.clientX;
    lastY = e.clientY;
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(paint);
    }
  };

  document.addEventListener('mousemove', move, { passive: true });
  document.addEventListener('mouseleave', () => {
    glow.style.opacity = '0';
    visible = false;
  });
}

if (typeof window !== 'undefined') {
  const start = () => initCursorGlow();
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(start);
  } else {
    setTimeout(start, 1);
  }
}
