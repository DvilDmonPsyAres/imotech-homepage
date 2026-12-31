/* Planta: una rama con hoja por servicio, de abajo hacia arriba y alternando lados.
   Cada grupo tiene su hoja: masajes, rostro (con flor) y nutrición (con fruto). */
const TALLO = (k) => [220 + Math.sin(k * 5) * 16, 470 - k * 372];
function dibujarPlanta(elegidos, ultimo) {
  const total = elegidos.length, tope = 0.2 + 0.8 * Math.min(1, total / 9);
  const tallo = Array.from({ length: 31 }, (_, i) => TALLO((i / 30) * tope).map((v) => v.toFixed(1)).join(" ")).join("L");
  const hojas = elegidos.map((p, i) => {
    const [x, y] = TALLO(tope * ((i + 1) / total));
    const s = i % 2 ? -1 : 1, largo = 158 - i * 7, verde = ["#4f9a3e", "#77b83f", "#2f7a3a"][i % 3];
    const adorno = {
      rostro: `<g transform="translate(${largo + 6} -44)">${[0, 72, 144, 216, 288].map((g) => `<ellipse cy="-15" rx="10" ry="15" fill="#ff8d6b" transform="rotate(${g})"/>`).join("")}<circle r="8" fill="#ffd34d"/></g>`,
      nutricion: `<path d="M${largo * 0.62} 0v16" stroke="#2f7a3a" stroke-width="4"/><circle cx="${largo * 0.62}" cy="32" r="18" fill="#e2452c"/><path d="M${largo * 0.62 - 8} 26q2-7 8-8" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>`,
    }[p.grupo] ?? "";
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s} 1)"><g${p.id === ultimo ? ' class="nueva"' : ""}><path d="M0 0Q${largo * 0.3} -76 ${largo} -40Q${largo * 0.66} 32 0 0z" fill="${verde}"/><path d="M0 0Q${largo * 0.5} -26 ${largo * 0.86} -36" fill="none" stroke="#dff0c8" stroke-width="4" stroke-linecap="round"/>${adorno}</g></g>`;
  }).join("");
  return `<path d="M${tallo}" fill="none" stroke="#2f7a3a" stroke-width="11" stroke-linecap="round"/>${hojas}
    <path d="M118 470h204l-22 152q-2 18-20 18H160q-18 0-20-18z" fill="#cf6238"/><path d="M104 452h232v44H104z" fill="#e57a4d"/><path d="M150 528q70 26 140 0M154 562q66 24 132 0" fill="none" stroke="#f6d4c3" stroke-width="8" stroke-linecap="round"/>`;
}
