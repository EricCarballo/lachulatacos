export function initNavbarMenu(): void {
  const toggle = document.getElementById('nav-toggle');
  const panel = document.getElementById('nav-mobile-panel');
  const drawer = document.getElementById('nav-mobile-drawer');
  const backdrop = document.getElementById('nav-backdrop');
  const iconOpen = document.getElementById('nav-icon-open');
  const iconClose = document.getElementById('nav-icon-close');
  const links = document.querySelectorAll('.nav-mobile-link');

  if (!toggle || !panel || !drawer || !backdrop) return;

  const menuToggle = toggle;
  const menuPanel = panel;
  const menuDrawer = drawer;
  const menuBackdrop = backdrop;

  let open = false;

  function setOpen(next: boolean): void {
    open = next;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute(
      'aria-label',
      open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación',
    );
    menuPanel.hidden = !open;
    menuPanel.classList.toggle('pointer-events-none', !open);
    document.body.classList.toggle('overflow-hidden', open);

    if (open) {
      menuPanel.classList.remove('pointer-events-none');
      menuBackdrop.classList.remove('opacity-0');
      menuDrawer.classList.remove('opacity-0', 'translate-y-[-8px]');
      iconOpen?.classList.add('hidden');
      iconClose?.classList.remove('hidden');
    } else {
      menuBackdrop.classList.add('opacity-0');
      menuDrawer.classList.add('opacity-0', 'translate-y-[-8px]');
      iconOpen?.classList.remove('hidden');
      iconClose?.classList.add('hidden');
    }
  }

  menuToggle.addEventListener('click', () => setOpen(!open));
  menuBackdrop.addEventListener('click', () => setOpen(false));
  links.forEach((link) => link.addEventListener('click', () => setOpen(false)));

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && open) setOpen(false);
  });

  window.matchMedia('(min-width: 768px)').addEventListener('change', (e) => {
    if (e.matches && open) setOpen(false);
  });
}

initNavbarMenu();
