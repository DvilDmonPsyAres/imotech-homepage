/* Pista vista desde arriba con seis carriles. El tramo amarillo es el avance. */
const dibujarPista = () => {
  const ovalo = (m) => { const a = 20 + m, b = 1220 - m, y1 = 20 + m, y2 = 700 - m, r = (y2 - y1) / 2; return `M620 ${y2}H${a + r}A${r} ${r} 0 0 1 ${a + r} ${y1}H${b - r}A${r} ${r} 0 0 1 ${b - r} ${y2}H620`; };
  return `<svg viewBox="0 0 1240 720" aria-hidden="true"><path class="centro" d="${ovalo(92)}z" fill="#fff"/><g fill="none" stroke="#fff" stroke-width="3">${[0, 23, 46, 69].map((m) => `<path d="${ovalo(m)}z"/>`).join("")}</g>
<g fill="#fff">${Array.from({ length: 7 }, (_, i) => `<path d="M${612 + (i % 2) * 10} ${608 + i * 13}h10v13h-10z"/>`).join("")}</g>
<path class="recorrido" id="recorrido" pathLength="100" d="${ovalo(46)}" fill="none" stroke="#ffd84a" stroke-width="22" stroke-dasharray="0 100"/>
<g id="corredor"><circle r="37" fill="#2b1711"/><circle r="31" fill="#ffd84a"/><g stroke="#2b1711" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M4-6L-4 6 6 12 2 23M-4 6L-10 14-20 13M4-6L-9-8-14 1M4-6L11 2 19-2"/></g><circle cx="8" cy="-16" r="6" fill="#2b1711"/></g></svg>`;
};
