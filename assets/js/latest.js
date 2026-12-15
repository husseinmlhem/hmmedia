/* Latest work cards (home page and /work/), built by tools/build.py from tools/latest_work.json. */
(() => {
  // A video card: a click swaps the thumbnail for the YouTube player, with sound.
  // Without JavaScript the card is a plain link to the video on YouTube.
  document.querySelectorAll('.latest-media[data-video]').forEach((link) => {
    link.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      e.preventDefault();
      const id = link.dataset.video;
      const box = document.createElement('div');
      box.className = 'latest-media';
      box.style.cssText = link.style.cssText;
      const frame = document.createElement('iframe');
      frame.title = link.getAttribute('aria-label') || '';
      frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
      frame.allowFullscreen = true;
      frame.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`;
      box.appendChild(frame);
      link.replaceWith(box);
      frame.focus();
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
