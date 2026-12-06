const fs = require('fs');
const vm = require('vm');
const peliculaHtml = fs.readFileSync('pelicula.html', 'utf8');

const storage = new Map();
const context = {
  window: {},
  localStorage: {
    getItem(key) { return storage.has(key) ? storage.get(key) : null; },
    setItem(key, value) { storage.set(key, value); }
  }
};

vm.runInNewContext(fs.readFileSync('data.js', 'utf8'), context);
vm.runInNewContext(fs.readFileSync('app.js', 'utf8'), context);
const app = context.window.PantallaApp;
const title = 'La Nueva Focker';

if (!app.searchMovies('focker').some(movie => movie.title === title)) throw new Error('La búsqueda por título falló');
if (!app.searchMovies('familia').some(movie => movie.title === title)) throw new Error('La búsqueda por texto falló');
if (app.isSaved(title)) throw new Error('La lista no inicia vacía');
if (!app.toggleSaved(title) || !app.isSaved(title)) throw new Error('No se pudo guardar en Mi lista');
if (!JSON.parse(storage.get('pantalla-adentro-mi-lista')).includes(title)) throw new Error('Mi lista no persistió en localStorage');
if (app.toggleSaved(title) || app.isSaved(title)) throw new Error('No se pudo quitar de Mi lista');
if (app.goToMovie.toString().indexOf('pelicula.html?movie=') === -1) throw new Error('La ruta de ficha no es válida');
if (!peliculaHtml.includes('Formatos e idioma: consultar en la fuente oficial.')) throw new Error('Falta el aviso honesto de disponibilidad');
if (peliculaHtml.includes("formatTags.map(tag=>`<span class=\"time\">") || peliculaHtml.includes("languageTag</span>")) throw new Error('Las tarjetas todavía parecen funciones confirmadas');
if (!peliculaHtml.includes('place-source') || !peliculaHtml.includes('target="_blank"')) throw new Error('Falta el enlace oficial de la cadena');

console.log('QA P1 lista, búsqueda y rutas: PASS');
