/* El 88 como un camino de huellas: izquierda y derecha alternadas alrededor de cuatro círculos. */
const dibujarOchos = () => {
  const pie = (x, y, g, izq, n) => `<g class="huella" style="animation-delay:${(n * 0.03).toFixed(2)}s"><g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${g.toFixed(1)}) scale(${izq ? -0.62 : 0.62} .62)" fill="#1b3d8f"><path d="M-3-22C12-24 17-10 13 4 10 14 12 22 10 32 8 44-10 44-12 32-14 16-20-18-3-22z"/><circle cx="-13" cy="-31" r="6.500"/><circle cx="-2" cy="-34" r="5"/><circle cx="7" cy="-32" r="4.300"/><circle cx="14" cy="-27" r="3.800"/><circle cx="19" cy="-20" r="3.200"/></g></g>`;
  let n = 0;
  const vuelta = (cx, cy, r, pasos, inicio) => Array.from({ length: pasos }, (_, i) => {
    const a = inicio + (i / pasos) * Math.PI * 2, izq = i % 2 === 0, radio = r + (izq ? -11 : 11);
    if (cy < 200 && Math.sin(a) > 0.8) return ""; // deja libre el cruce del ocho
    return pie(cx + Math.cos(a) * radio, cy + Math.sin(a) * radio, (a * 180) / Math.PI + 180, izq, n++);
  }).join("");
  const ocho = (x) => `<g fill="none" stroke="#d3b384" stroke-width="66"><circle cx="${x}" cy="142" r="88"/><circle cx="${x}" cy="350" r="112"/></g>`;
  return `<svg viewBox="0 0 620 510" role="img" aria-label="Un 88 formado con huellas">${ocho(162)}${ocho(462)}${vuelta(162, 350, 112, 14, -1.35)}${vuelta(162, 142, 88, 11, 1.86)}${vuelta(462, 350, 112, 14, -1.35)}${vuelta(462, 142, 88, 11, 1.86)}</svg>`;
};
