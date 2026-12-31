/* Uña en un cuadro de 60 x 90. "forma" recorta el diseño. */
const FORMA = "M4 88V34Q4 2 30 2t26 32v54q-26 14-52 0z";
let cuentaUnas = 0;
function dibujarUna(diseno, tono) {
  const id = `una-${cuentaUnas++}`;
  const base = { frances: "#f7cdbd", retiro: "#f3c3ae", marmol: "#ffffff" }[diseno] ?? tono;
  const capa = {
    frances: `<path d="M0 0h60v30Q30 12 0 30z" fill="#fff"/>`,
    flores: [[20, 30], [40, 58]].map(([x, y]) => `${[0, 72, 144, 216, 288].map((g) => `<ellipse cx="${x}" cy="${y - 9}" rx="5.5" ry="8" fill="#fff" transform="rotate(${g} ${x} ${y})"/>`).join("")}<circle cx="${x}" cy="${y}" r="4.5" fill="#ffc83d"/>`).join("") + `<circle cx="42" cy="26" r="3" fill="#ffc83d"/><circle cx="18" cy="66" r="3" fill="#ffc83d"/>`,
    brillo: Array.from({ length: 46 }, (_, i) => { const y = 6 + ((i * i * 7) % 60) * (i % 3 ? 0.7 : 1); return `<circle cx="${6 + (i * 17) % 49}" cy="${y.toFixed(1)}" r="${(3.1 - y / 32).toFixed(1)}" fill="${i % 2 ? "#ffe08a" : "#fff"}"/>`; }).join(""),
    marmol: `<path d="M-4 24q22 4 28 22t34 16M10 0q4 20 22 24t30 18M0 62q18 2 24 14t20 14" fill="none" stroke="${tono}" stroke-width="3.5"/><path d="M24 46q-4 18-20 20M32 24q12-8 12-24" fill="none" stroke="${tono}" stroke-width="1.8"/>`,
  }[diseno] ?? "";
  return `<clipPath id="${id}"><path d="${FORMA}"/></clipPath><g clip-path="url(#${id})"><path d="M0 0h60v96H0z" fill="${base}"/>${capa}${diseno === "frances" || diseno === "marmol" ? "" : `<path d="M14 24q2-12 10-15" fill="none" stroke="#ffffffb0" stroke-width="5" stroke-linecap="round"/>`}</g>`;
}
let tonoActual = TONOS[0].color;
const dibujoDe = (p) => p.grupo === "unas" ? `<svg viewBox="0 0 60 90" aria-hidden="true">${dibujarUna(p.id, TONOS[0].color)}</svg>` : "";

// Mano: cada dedo es [x de la base, y de la base, largo, ancho, giro]
const DEDOS = [[176, 372, 176, 64, -13], [262, 336, 226, 68, -4], [350, 334, 218, 68, 4], [430, 366, 170, 60, 13]];
function dibujarMano(disenos, tono) {
  const piel = "#a5603a", sombra = "#8a4b2b";
  const dedo = ([x, y, l, a, g], i) => `<g transform="translate(${x} ${y}) rotate(${g})"><path d="M${-a / 2} 60V${-l + a / 2}a${a / 2} ${a / 2} 0 0 1 ${a} 0V60z" fill="${piel}"/><path d="M${-a * 0.24} ${-l * 0.45}q${a * 0.24} 8 ${a * 0.48} 0" fill="none" stroke="${sombra}" stroke-width="4" stroke-linecap="round"/><g transform="translate(${-a * 0.38} ${-l - 40}) scale(${(a * 0.76 / 60).toFixed(3)} ${(a * 0.92 / 60).toFixed(3)})">${dibujarUna(disenos[i % disenos.length], tono)}</g></g>`;
  return `<circle cx="310" cy="350" r="262" fill="#ffe6d6"/>${DEDOS.map(dedo).join("")}
    <g transform="translate(486 520) rotate(48)"><path d="M-36 10V-96a36 36 0 0 1 72 0V10z" fill="${piel}"/><path d="M-17 -44q17 8 34 0" fill="none" stroke="${sombra}" stroke-width="4" stroke-linecap="round"/><g transform="translate(-28 -170) scale(.93 1.05)">${dibujarUna(disenos[0], tono)}</g></g>
    <path d="M142 372q-8 110 40 170v80h250v-32q30-6 78-43l-44-60q14-50-4-119-60-58-160-60T142 372z" fill="${piel}"/><path d="M430 470q-50 6-78 60" fill="none" stroke="${sombra}" stroke-width="5" stroke-linecap="round"/>
    <path d="M166 566h284v44H166z" fill="#0f7c72"/>`;
}
