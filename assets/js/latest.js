/* Latest work cards (home page and /work/), built by tools/build.py from tools/latest_work.json. */
(() => {
  // A video card: a click opens the YouTube player, with sound, over the page at the film's own shape.
  // Without JavaScript (or <dialog>) the card is a plain link to the video on YouTube.
  document.querySelectorAll('.latest-media[data-video]').forEach((link) => {
    link.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button || !window.HTMLDialogElement) return;
      e.preventDefault();
      const [w, h] = link.dataset.ratio.split('/');
      const label = link.getAttribute('aria-label') || '';
      const dialog = document.createElement('dialog');
      dialog.className = 'latest-player';
      dialog.style.setProperty('--ratio', w / h);
      dialog.setAttribute('aria-label', label);
      const frame = document.createElement('iframe');
      frame.title = label;
      frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
      frame.allowFullscreen = true;
      frame.src = `https://www.youtube-nocookie.com/embed/${link.dataset.video}?autoplay=1&playsinline=1&rel=0`;
      const close = document.createElement('button');
      close.type = 'button';
      close.className = 'latest-close';
      close.setAttribute('aria-label', document.documentElement.lang === 'ar' ? 'إغلاق' : 'Close');
      close.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
      dialog.append(close, frame);
      document.body.appendChild(dialog);
      const overflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = 'hidden';
      close.addEventListener('click', () => dialog.close());
      dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); }); // the dark area around the film
      dialog.addEventListener('close', () => { // also Esc and the phone's back gesture; removing the player stops the sound
        dialog.remove();
        document.documentElement.style.overflow = overflow;
        link.focus();
      });
      dialog.showModal();
    });
  });

  // An image gallery: swipe (it is a scroll-snap strip), or use the arrows, which wrap around.
  document.querySelectorAll('.latest-gallery').forEach((gallery) => {
    const track = gallery.querySelector('.latest-slides');
    const count = gallery.querySelector('.latest-count');
    const total = track.children.length;
    if (total < 2) return;
    const at = () => Math.round(track.scrollLeft / track.clientWidth);
    const go = (i) => track.scrollTo({ left: ((i + total) % total) * track.clientWidth });
    gallery.querySelectorAll('.latest-nav').forEach((button) => {
      button.hidden = false;
      button.addEventListener('click', () => go(at() + (button.classList.contains('latest-next') ? 1 : -1)));
    });
    track.addEventListener('scroll', () => { count.textContent = `${at() + 1} / ${total}`; }, { passive: true });
  });
})();
