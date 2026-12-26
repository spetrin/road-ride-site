(() => {
  const film = document.getElementById('alpine-player');
  if (!film) return;
  document.querySelectorAll('a[data-seek]').forEach(link => {
    link.addEventListener('click', () => {
      const t = Number(link.dataset.seek);
      if (!Number.isFinite(t) || t < 0) return;
      const seek = () => { film.currentTime = Math.min(t, Number.isFinite(film.duration) ? film.duration : t); };
      if (film.readyState >= 1) seek();
      else film.addEventListener('loadedmetadata', seek, { once: true });
    });
  });
})();
