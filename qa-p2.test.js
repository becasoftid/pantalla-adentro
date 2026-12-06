const fs = require('fs');
const vm = require('vm');

const dataSource = fs.readFileSync('data.js', 'utf8');
const context = { window: {} };
vm.runInNewContext(dataSource, context);
const data = context.window.PANTALLA_DATA;

const movies = Object.values(data.movies);
if (movies.length !== 4) throw new Error('La cartelera debe contener cuatro películas');

for (const movie of movies) {
  if (movie.verification?.status !== 'provisional') {
    throw new Error(`Estado de verificación ausente: ${movie.title}`);
  }
  if (!movie.timeline || !Array.isArray(movie.timeline.events)) {
    throw new Error(`Cronología inválida: ${movie.title}`);
  }
  const profiles = data.characterProfiles[movie.title] || {};
  const castNames = movie.cast.map(([name]) => name).sort();
  const profileNames = Object.keys(profiles).sort();
  if (JSON.stringify(castNames) !== JSON.stringify(profileNames)) {
    throw new Error(`Perfiles y reparto desalineados: ${movie.title}`);
  }
}

for (const title of ['Hexed: Bienvenidos a Hexe', 'Behemoth!']) {
  if (data.movies[title].timeline.events.length !== 0) {
    throw new Error(`La película independiente no debe inventar una saga: ${title}`);
  }
}

const index = fs.readFileSync('index.html', 'utf8');
if (!index.includes("link.className='film-link'")) throw new Error('Las tarjetas deben tener enlaces semánticos');
if (!index.includes("count===1?'película':'películas'")) throw new Error('El contador debe respetar el singular');
if (index.includes("filmSearch').value+' '+document.getElementById('navSearch').value")) {
  throw new Error('La búsqueda global no debe alterar el filtro de cartelera');
}
if (!index.includes('window.PANTALLA_DATA.upcomingMovies')) {
  throw new Error('Próximamente debe construirse con el catálogo investigado');
}
if (!index.includes("agenda.id='editorial'")) {
  throw new Error('El contenido editorial debe quedar separado de Próximamente');
}
if (!index.includes('No hay próximos estrenos confirmados')) {
  throw new Error('Próximamente debe tener un estado vacío honesto');
}
if (!Array.isArray(data.upcomingMovies) || data.upcomingMovies.some(movie => !movie.sourceUrl || !movie.verifiedAt)) {
  throw new Error('Cada próximo estreno debe conservar fuente y fecha de verificación');
}

console.log('QA P2 contenido, accesibilidad y regresiones: PASS');
