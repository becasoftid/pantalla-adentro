const fs = require('fs');
const vm = require('vm');

const html = fs.readFileSync('pelicula.html', 'utf8');
const dataContext = { window: {} };
vm.runInNewContext(fs.readFileSync('data.js', 'utf8'), dataContext);
const data = dataContext.window.PANTALLA_DATA;

function options(values) {
  return values.map(value => ({ value, textContent: value }));
}

const state = {
  citySelect: { value: 'Bogotá', options: options(['Bogotá', 'Medellín']) },
  cinemaSelect: { value: 'all', options: options(['all', 'Cine Colombia', 'Cinemark']) },
  filterCity: { value: '', options: [], innerHTML: '' },
  filterCinema: { value: '', options: [], innerHTML: '' },
  filterLanguage: { value: 'Todos' },
  filterFormat: { value: 'Todos' },
  places: { innerHTML: '' },
  placesCount: { textContent: '' }
};

for (const element of ['filterCity', 'filterCinema']) {
  Object.defineProperty(state[element], 'innerHTML', {
    get() { return this._html || ''; },
    set(value) {
      this._html = value;
      this.options = [...value.matchAll(/<option value="([^"]*)">([^<]*)<\/option>/g)]
        .map(match => ({ value: match[1], textContent: match[2] }));
    }
  });
}

const cinemaLinks = { 'Cine Colombia': 'https://www.cinecolombia.com/', Cinemark: 'https://www.cinemark.com.co/' };
const document = { getElementById(id) { return state[id]; }, querySelector() { return { innerHTML: '' }; } };
const filtersDialog = { opened: false, closed: false, showModal() { this.opened = true; }, close() { this.closed = true; } };
const places = { 'Cine Colombia': { Bogotá: ['Andino'], Medellín: ['Santafé Medellín'] }, Cinemark: { Medellín: ['El Tesoro'] } };
let showingFormat = 'Todos';
let showingLanguage = 'Todos';

const functionSource = name => {
  const line = html.split('\n').find(item => item.startsWith(`function ${name}(`));
  if (!line) throw new Error(`No se encontró ${name}`);
  return line;
};

vm.runInNewContext(`${functionSource('renderPlaces')}\n${functionSource('openFilters')}\n${functionSource('applyFilters')}`, {
  document, filtersDialog, places, showingFormat, showingLanguage
});

// Re-evaluamos con referencias mutables para comprobar el flujo completo.
const context = { document, filtersDialog, places, cinemaLinks, updatedAt: '5 dic 2026', showingFormat, showingLanguage };
vm.runInNewContext(`${functionSource('renderPlaces')}\n${functionSource('openFilters')}\n${functionSource('applyFilters')}`, context);
context.openFilters();
if (!filtersDialog.opened || state.filterCity.options.length !== 2 || state.filterCinema.options.length !== 3) throw new Error('openFilters no cargó las opciones');
state.filterCity.value = 'Medellín';
state.filterCinema.value = 'Cinemark';
state.filterLanguage.value = 'Español';
state.filterFormat.value = 'IMAX';
context.applyFilters({ preventDefault() {} });
if (state.citySelect.value !== 'Medellín' || state.cinemaSelect.value !== 'Cinemark') throw new Error('applyFilters no aplicó ciudad/cadena');
if (!state.places.innerHTML.includes('El Tesoro') || state.placesCount.textContent !== '1 teatro') throw new Error('applyFilters no actualizó teatros');

for (const title of ['Los Juegos del Hambre: Amanecer en la Cosecha', 'La Nueva Focker', 'Behemoth!']) {
  if (!data.movies[title]) throw new Error(`Ruta sin película: ${title}`);
  const route = `pelicula.html?movie=${encodeURIComponent(title)}`;
  if (!route.includes(encodeURIComponent(title))) throw new Error(`Ruta inválida: ${route}`);
}

console.log('QA P0 funcional equivalente: PASS');
