/* Plano visto desde arriba: veranda, pista, 30 mesas ordenadas desde la pista, árboles y luces. */
const dibujarPlano = () => {
  const lugares = [];
  for (let f = 0; f < 5; f++) for (let c = 0; c < 8; c++) {
    if (f > 0 && f < 4 && c > 2 && c < 5) continue;
    lugares.push({ x: 111 + c * 74, y: 180 + f * 86 });
  }
  lugares.sort((a, b) => Math.hypot(a.x - 370, a.y - 352) - Math.hypot(b.x - 370, b.y - 352));
  const sillas = Array.from({ length: 10 }, (_, i) => `<circle r="5.500" transform="rotate(${i * 36}) translate(28 0)" fill="#1d3b2a"/>`).join("");
  const mesa = ({ x, y }) => `<g transform="translate(${x} ${y})"><g class="mesa">${sillas}<circle r="21" fill="#fff"/><circle cx="-3" cy="-3" r="5" fill="#c2185b"/><circle cx="4" cy="-1" r="4.500" fill="#e8649a"/><circle cx="0" cy="4" r="4.500" fill="#f7b5cf"/></g></g>`;
  const arbol = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><circle r="46" fill="#4f8a43"/><circle cx="-15" cy="-13" r="25" fill="#66a354"/><circle cx="17" cy="12" r="19" fill="#5b974b"/><g fill="#c2185b"><circle cx="-22" cy="13" r="4"/><circle cx="8" cy="-24" r="4"/><circle cx="26" cy="-4" r="4"/><circle cx="-4" cy="28" r="4"/></g></g>`;
  const guia = (y) => `<path d="M60 ${y}Q370 ${y + 34} 680 ${y}" fill="none" stroke="#1d3b2a" stroke-width="2"/>${Array.from({ length: 13 }, (_, i) => { const t = (i + 0.5) / 13; return `<circle cx="${60 + 620 * t}" cy="${y + 68 * t * (1 - t)}" r="5" fill="#ffd34d"/>`; }).join("")}`;
  const losas = Array.from({ length: 12 }, (_, i) => `<path d="M${58 + i * 52} 14V104" stroke="#e0b98f" stroke-width="3"/>`).join("");
  return `<svg viewBox="0 0 740 620" aria-hidden="true"><rect x="22" y="60" width="696" height="540" rx="36" fill="#a9d277"/><rect x="22" y="14" width="696" height="90" rx="10" fill="#f3d6b3"/>${losas}<path d="M22 59H718" stroke="#e0b98f" stroke-width="3"/><path d="M22 104H718" stroke="#1d3b2a" stroke-width="9"/>${Array.from({ length: 7 }, (_, i) => `<rect x="${32 + i * 109}" y="94" width="20" height="20" rx="4" fill="#1d3b2a"/>`).join("")}<path d="M306 226H434V478H306z" fill="#f3d6b3" stroke="#fff" stroke-width="8"/><path d="M338 226V478M370 226V478M402 226V478M306 268H434M306 310H434M306 352H434M306 394H434M306 436H434" stroke="#e0b98f" stroke-width="3"/>${lugares.slice(0, 30).map(mesa).join("")}${guia(222)}${guia(394)}${arbol(48, 556, 1)}${arbol(694, 560, 0.95)}${arbol(34, 330, 0.62)}${arbol(710, 320, 0.66)}</svg>`;
};
