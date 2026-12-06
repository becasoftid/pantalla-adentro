(function () {
  const STORAGE_KEY = 'pantalla-adentro-mi-lista';

  function readList() {
    try {
      const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return Array.isArray(value) ? value : [];
    } catch (error) {
      return [];
    }
  }

  function writeList(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...new Set(list)]));
    } catch (error) {
      // localStorage puede estar bloqueado en navegación privada; la UI sigue funcionando.
    }
  }

  function isSaved(title) {
    return readList().includes(title);
  }

  function toggleSaved(title) {
    const list = readList();
    const next = list.includes(title) ? list.filter(item => item !== title) : [...list, title];
    writeList(next);
    return next.includes(title);
  }

  function syncSaveButton(button, title) {
    if (!button || !title) return;
    const saved = isSaved(title);
    button.classList.toggle('saved', saved);
    button.textContent = saved ? '✓ Guardada' : '＋ Mi lista';
    button.setAttribute('aria-pressed', String(saved));
    button.setAttribute('aria-label', saved ? `Quitar ${title} de Mi lista` : `Guardar ${title} en Mi lista`);
  }

  function movies() {
    return Object.values((window.PANTALLA_DATA && window.PANTALLA_DATA.movies) || {});
  }

  function searchableText(movie) {
    return [
      movie.title, movie.lead, movie.synopsis, movie.cardSynopsis, movie.genre,
      ...(movie.cast || []).flat(),
      ...(movie.timeline?.events || []).flat()
    ].join(' ').toLowerCase();
  }

  function searchMovies(query) {
    const term = String(query || '').trim().toLowerCase();
    if (!term) return [];
    return movies().filter(movie => searchableText(movie).includes(term));
  }

  function goToMovie(title) {
    window.location.href = `pelicula.html?movie=${encodeURIComponent(title)}`;
  }

  window.PantallaApp = { readList, isSaved, toggleSaved, syncSaveButton, searchMovies, goToMovie };
})();
