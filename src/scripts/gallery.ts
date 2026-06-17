export function initGallery(): void {
  const filterBtns = document.querySelectorAll<HTMLButtonElement>('.gallery-filter');
  const gridItems = document.querySelectorAll<HTMLElement>('.gallery-item');
  const emptyMsg = document.getElementById('gallery-empty');
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('gallery-lightbox-img') as HTMLImageElement | null;
  const lightboxCaption = document.getElementById('gallery-lightbox-caption');
  const lightboxClose = document.getElementById('gallery-lightbox-close');
  const triggers = document.querySelectorAll<HTMLButtonElement>('.gallery-trigger');

  function setFilter(category: string): void {
    let visible = 0;
    gridItems.forEach((item) => {
      const match = category === 'all' || item.getAttribute('data-category') === category;
      item.classList.toggle('is-hidden', !match);
      if (match) visible++;
    });
    if (emptyMsg) emptyMsg.hidden = visible > 0;

    filterBtns.forEach((btn) => {
      const active = btn.getAttribute('data-filter') === category;
      btn.classList.toggle('is-active', active);
      btn.classList.toggle('border-flame/50', active);
      btn.classList.toggle('bg-flame/15', active);
      btn.classList.toggle('text-flame', active);
      btn.classList.toggle('border-white/10', !active);
      btn.classList.toggle('bg-white/5', !active);
      btn.classList.toggle('text-white/60', !active);
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => setFilter(btn.getAttribute('data-filter') || 'all'));
  });

  function openLightbox(src: string, alt: string, caption: string): void {
    if (!lightbox || !lightboxImg || !lightboxCaption) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightboxCaption.textContent = caption;
    lightbox.hidden = false;
    lightbox.classList.add('is-open');
    document.body.classList.add('overflow-hidden');
  }

  function closeLightbox(): void {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.hidden = true;
    document.body.classList.remove('overflow-hidden');
  }

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      openLightbox(
        btn.getAttribute('data-src') || '',
        btn.getAttribute('data-alt') || '',
        btn.getAttribute('data-caption') || '',
      );
    });
  });

  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
}

initGallery();
