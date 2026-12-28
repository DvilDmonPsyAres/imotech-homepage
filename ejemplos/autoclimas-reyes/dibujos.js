/* Tablero con dos rejillas, la perilla del clima y una corona colgada del espejo. */
const dibujarTablero = () => {
  const rejilla = (x) => `<g transform="translate(${x} 262)"><circle r="82" fill="#1d0628"/><circle r="82" fill="none" stroke="#8a5ca5" stroke-width="9"/><path d="M-66-30H66M-76 0H76M-66 30H66" stroke="#5b2a75" stroke-width="13" stroke-linecap="round"/><circle r="15" fill="#8a5ca5"/></g>`;
  const viento = (x) => `<g class="viento" stroke="currentColor" stroke-width="11" fill="none" stroke-linecap="round"><path d="M${x - 40} 196c-22-34 22-54 0-92s14-42 6-64"/><path d="M${x} 188c-22-34 22-54 0-96s16-46 4-72"/><path d="M${x + 40} 196c-22-34 22-54 0-92s14-42 6-64"/></g>`;
  const marcas = [-80, -30, 20, 70].map((g) => `<path transform="rotate(${g} 380 306)" d="M380 200v-16" stroke="#8ff0dd" stroke-width="7" stroke-linecap="round"/>`).join("");
  return `<svg viewBox="0 0 760 420" aria-hidden="true"><path d="M0 420V214C120 150 250 132 380 132S640 150 760 214V420z" fill="#351046"/><path d="M0 222C120 158 250 140 380 140S640 158 760 222" stroke="#5b2a75" stroke-width="10" fill="none"/>
${viento(150)}${viento(610)}${rejilla(150)}${rejilla(610)}
<path d="M300 0h160v18a16 16 0 0 1-16 16H316a16 16 0 0 1-16-16z" fill="#2b0c3a"/><path d="M380 34v30" stroke="#2b0c3a" stroke-width="3"/><path d="M344 112l-6-44 24 20 18-28 18 28 24-20-6 44z" fill="#ffc83d"/><path d="M344 112h72v9h-72z" fill="#e0a51c"/><circle cx="380" cy="98" r="6" fill="#ff5468"/>
${marcas}<circle cx="380" cy="306" r="88" fill="#1d0628"/><g id="perilla"><circle cx="380" cy="306" r="70" fill="#f3ecf7"/><path d="M380 246v34" stroke="#ff5468" stroke-width="11" stroke-linecap="round"/><path d="M322 306h116" stroke="#d3c2de" stroke-width="26" stroke-linecap="round"/></g></svg>`;
};
