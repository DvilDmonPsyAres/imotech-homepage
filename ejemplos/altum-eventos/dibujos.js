/* Salón de gran altura: candil enorme, cortinas, mesas pequeñas y una pareja bailando. */
const dibujarSalon = () => {
  const vela = (x, y) => `<path d="M${x} ${y}v-20" stroke="#f3d9a4" stroke-width="5"/><ellipse class="con-luz" cx="${x}" cy="${y - 28}" rx="5" ry="10" fill="currentColor"/>`;
  const aro = (y, rx, n) => `<ellipse cx="0" cy="${y}" rx="${rx}" ry="${rx * 0.16}" fill="none" stroke="#f3d9a4" stroke-width="6"/>${Array.from({ length: n }, (_, i) => { const a = Math.PI * (i / (n - 1)); return vela((Math.cos(a) * rx).toFixed(1), (y + Math.sin(a) * rx * 0.16).toFixed(1)); }).join("")}`;
  const cristales = Array.from({ length: 23 }, (_, i) => { const x = (i - 11) * 13; return `<path d="M${x} 206v${(80 - Math.abs(i - 11) * 5.500).toFixed(0)}" stroke-width="4" stroke-dasharray="5 6"/>`; }).join("");
  const mesa = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-52 0H52L60 44H-60z" fill="#f4ece7"/><ellipse rx="52" ry="11" fill="#fff"/><path d="M0-4v-34" stroke="#f3d9a4" stroke-width="4"/><circle class="con-luz" cy="-46" r="15" fill="currentColor"/></g>`;
  const cortina = (x, g) => `<g transform="translate(${x} 0) scale(${g} 1)"><path d="M0 0H120C120 260 90 420 20 520 34 600 40 660 40 720H0z" fill="#6b3a2b"/><path d="M30 0C30 240 26 380 8 500M66 0C66 240 50 400 16 510M98 0C98 250 74 410 20 516" stroke="#4d271c" stroke-width="7" fill="none"/><path d="M0 508l30 8" stroke="#f3d9a4" stroke-width="9"/></g>`;
  return `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
<defs><radialGradient id="halo"><stop offset="0" stop-color="var(--luz)" stop-opacity=".5"/><stop offset="1" stop-color="var(--luz)" stop-opacity="0"/></radialGradient></defs>
<rect width="1280" height="800" fill="#3a2018"/><path d="M0 652H1280V800H0z" fill="#28140e"/>
<g fill="none" stroke="#5a3427" stroke-width="6"><path d="M600 652V250a130 130 0 0 1 260 0V652M960 652V250a130 130 0 0 1 260 0V652"/></g>
${cortina(610, 1)}${cortina(850, -1)}${cortina(970, 1)}${cortina(1210, -1)}
<ellipse class="con-luz" cx="910" cy="300" rx="520" ry="430" fill="url(#halo)"/><ellipse class="con-luz" cx="910" cy="716" rx="330" ry="54" fill="currentColor" opacity=".5"/>
<g transform="translate(910 0)"><path d="M0-120V150M0 90L-150 182M0 90L150 182M0 40L-90 104M0 40L90 104" stroke="#f3d9a4" stroke-width="5" fill="none"/>${aro(110, 92, 7)}${aro(196, 160, 11)}<g class="con-luz" stroke="currentColor" fill="none">${cristales}</g><circle cy="302" r="11" fill="#f3d9a4"/></g>
${mesa(640, 672, 0.8)}${mesa(1180, 672, 0.8)}${mesa(1090, 660, 0.62)}${mesa(735, 660, 0.62)}
<g transform="translate(900 712)"><path d="M0-66C24-66 52-20 62 4H-52C-44-20-22-66 0-66z" class="con-luz" fill="currentColor"/><path d="M-9-92h18l4 28h-26z" class="con-luz" fill="currentColor"/><circle cy="-106" r="12" fill="#c98a64"/><path d="M-12-108a12 13 0 0 1 24 0c6 12 4 26 0 30-2-14-6-22-12-24-8 0-12-2-12-6z" fill="#28140e"/><path d="M8-86L36-98M-8-86L-22-68" stroke="#c98a64" stroke-width="6" stroke-linecap="round"/><path d="M34-94h22l3 48h-6l2 50H46l-2-44-3 44h-9l3-50h-5z" fill="#17100d"/><circle cx="45" cy="-108" r="12" fill="#a86a48"/><path d="M33-110a12 12 0 0 1 24 0c-8-6-16-6-24 0z" fill="#17100d"/></g></svg>`;
};
