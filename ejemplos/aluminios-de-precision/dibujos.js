/* Cada pieza se dibuja dos veces: por fuera (metal) y en corte (paredes rayadas
   y paso interior de color). Un recorte vertical decide cuánto se ve de cada una. */
const CORTE = { colector: [17, 1183], bomba: [17, 1183] };

function dibujarCorte(tipo) {
  const doble = (formas) => `<g class="hueco-borde">${formas}</g><g class="hueco">${formas}</g>`;
  const tornillo = (x, y, r = 15) => `<g class="tornillo"><circle cx="${x}" cy="${y}" r="${r}"/><path d="M${x - r * .5} ${y - r * .28}v${r * .56}l${r * .5} ${r * .3} ${r * .5}-${r * .3}v-${r * .56}l-${r * .5}-${r * .3}z"/></g>`;
  const ductos = [240, 480, 720, 960];

  const colector = {
    fuera: `${ductos.map((x) => `<path class="tubo-v" d="M${x - 78} 130Q${x - 60} 190 ${x - 60} 240V366H${x + 60}V240Q${x + 60} 190 ${x + 78} 130z"/>`).join("")}
      <path class="tubo-h" d="M76 44H1088a52 64 0 0 1 0 128H76z"/><path class="brillo" d="M130 74H1090"/>
      <rect class="tubo-h" x="40" y="26" width="42" height="164" rx="5"/>
      <rect class="brida" x="118" y="352" width="964" height="52" rx="8"/>
      ${[148, 360, 600, 840, 1052].map((x) => tornillo(x, 378)).join("")}${ductos.map((x) => `<path class="junta" d="M${x - 66} 352h132"/>`).join("")}`,
    dentro: `<g class="pared">${ductos.map((x) => `<path d="M${x - 78} 130Q${x - 60} 190 ${x - 60} 240V366H${x + 60}V240Q${x + 60} 190 ${x + 78} 130z"/>`).join("")}<path d="M76 44H1088a52 64 0 0 1 0 128H76z"/><rect x="40" y="26" width="42" height="164" rx="5"/><rect x="118" y="352" width="964" height="52" rx="8"/></g>
      <g class="pared sin-borde">${ductos.map((x) => `<rect x="${x - 57}" y="150" width="114" height="230"/>`).join("")}<rect x="60" y="62" width="60" height="92"/></g>
      ${doble(`<path d="M40 68H1084a40 40 0 0 1 0 80H40z"/>${ductos.map((x) => `<path d="M${x - 58} 140Q${x - 40} 190 ${x - 40} 240V404H${x + 40}V240Q${x + 40} 190 ${x + 58} 140z"/>`).join("")}`)}
      <g class="flujo">${ductos.map((x) => `<path d="M60 108H${x - 30}Q${x} 108 ${x} 140V360"/><path class="punta" d="M${x - 13} 356h26l-13 24z"/>`).join("")}</g>`,
  };

  const [cx, cy] = [520, 218];
  const orejas = [[-128, 118], [128, 122], [-160, -64]];
  const oreja = orejas.map(([x, y]) => `<circle cx="${cx + x}" cy="${cy + y}" r="34"/>`).join("");
  const cuerpo = `<path d="M${cx} 34H930V154H${cx + 150}A168 168 0 1 1 ${cx} 34z"/>`;
  const aspas = Array.from({ length: 7 }, (_, i) => `<path d="M${cx + 30} ${cy - 8}q42-4 58 34" transform="rotate(${i * 360 / 7} ${cx} ${cy})"/>`).join("");
  const bomba = {
    fuera: `<g class="metal">${oreja}</g><path class="tubo-h" d="M${cx} 34H930V154H${cx}z"/><circle class="disco" cx="${cx}" cy="${cy}" r="168"/>
      <path class="brillo" d="M${cx + 90} 62H920"/><rect class="tubo-h" x="926" y="14" width="46" height="160" rx="5"/>
      <circle class="disco2" cx="${cx}" cy="${cy}" r="112"/><circle class="disco" cx="${cx}" cy="${cy}" r="72"/><circle class="hoyo" cx="${cx}" cy="${cy}" r="44"/>
      ${orejas.map(([x, y]) => tornillo(cx + x, cy + y, 17)).join("")}${[30, 102, 174, 246, 318].map((g) => tornillo(cx + 92 * Math.cos(g * Math.PI / 180), cy + 92 * Math.sin(g * Math.PI / 180), 9)).join("")}`,
    dentro: `<g class="pared">${oreja}<path d="M${cx} 34H930V154H${cx}z"/><circle cx="${cx}" cy="${cy}" r="168"/><rect x="926" y="14" width="46" height="160" rx="5"/></g>
      <g class="pared sin-borde"><circle cx="${cx}" cy="${cy}" r="165"/><rect x="${cx + 60}" y="37" width="340" height="114"/></g>
      ${doble(`<circle cx="${cx}" cy="${cy + 6}" r="136"/><path d="M${cx} 64H972V126H${cx}z"/>`)}
      <circle class="metal2" cx="${cx}" cy="${cy}" r="34"/><g class="aspas">${aspas}</g>
      <g class="flujo"><path d="M${cx - 112} ${cy + 20}A114 114 0 0 1 ${cx} 95H916"/><path class="punta" d="M912 82v26l26-13z"/></g>
      ${orejas.map(([x, y]) => `<circle class="hoyo" cx="${cx + x}" cy="${cy + y}" r="13"/>`).join("")}`,
  };

  const p = { colector, bomba }[tipo];
  const titulo = { colector: "Colector de admisión de ejemplo: a la izquierda del corte se ve el paso del aire, a la derecha el exterior", bomba: "Cuerpo de bomba de ejemplo: a la izquierda del corte se ve el paso del líquido, a la derecha el exterior" }[tipo];
  return `<svg viewBox="0 0 1200 430" role="img" aria-label="${titulo}">
    <defs>
      <linearGradient id="gh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8f9aa5"/><stop offset=".22" stop-color="#fbfcfd"/><stop offset=".55" stop-color="#bcc5cd"/><stop offset="1" stop-color="#717d89"/></linearGradient>
      <linearGradient id="gv" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7d8893"/><stop offset=".3" stop-color="#f7f9fa"/><stop offset=".62" stop-color="#b7c0c9"/><stop offset="1" stop-color="#6b7783"/></linearGradient>
      <linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f8fafb"/><stop offset=".5" stop-color="#b5bfc8"/><stop offset="1" stop-color="#7b8792"/></linearGradient>
      <linearGradient id="gd2" x1="1" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#eef2f4"/><stop offset="1" stop-color="#98a4af"/></linearGradient>
      <pattern id="rayas" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="11" height="11" fill="#f3f5f6"/><path d="M0 0V11" stroke="#262b33" stroke-width="3"/></pattern>
      <clipPath id="c-fuera"><rect id="r-fuera" y="0" height="430"/></clipPath><clipPath id="c-dentro"><rect id="r-dentro" x="0" y="0" height="430"/></clipPath>
    </defs>
    <g clip-path="url(#c-fuera)">${p.fuera}</g><g clip-path="url(#c-dentro)">${p.dentro}</g>
    <g id="cuchilla"><path d="M0 0V430"/><circle cy="215" r="25"/><path class="flechas" d="M-7 -9l-8 9 8 9M7 -9l8 9-8 9" transform="translate(0 215)"/></g></svg>`;
}
