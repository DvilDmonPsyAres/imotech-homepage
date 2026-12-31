/* Ilustraciones propias en SVG. */
const arco = (x, y, a, h) => `M${x} ${y + h}V${y + a / 2}a${a / 2} ${a / 2} 0 0 1 ${a} 0V${y + h}z`;

const dibujarEscena = () => {
  const estrellas = [[640, 60], [702, 128], [760, 48], [838, 92], [905, 40], [960, 120], [1150, 58], [1172, 190], [600, 190], [560, 90]]
    .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 2 : 3}"/>`).join("");
  let ventanas = "", marcos = "";
  for (const [fila, y] of [[0, 306], [1, 392]]) for (let i = 0; i < 6; i++) {
    const x = 670 + i * 45;
    marcos += arco(x - 4, y - 4, 34, 56);
    ventanas += `<path class="${(i * 2 + fila) % 5 ? "luz" : "apagada"}" d="${arco(x, y, 26, 48)}"/>`;
  }
  return `<svg viewBox="0 0 1200 750" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <defs><linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#241a55"/><stop offset=".55" stop-color="#58307c"/><stop offset=".82" stop-color="#d0587a"/><stop offset="1" stop-color="#ffab66"/></linearGradient>
  <linearGradient id="haz"><stop offset="0" stop-color="#fff2c9" stop-opacity=".85"/><stop offset="1" stop-color="#fff2c9" stop-opacity="0"/></linearGradient></defs>
  <path d="M0 0h1200v560H0z" fill="url(#cielo)"/><g fill="#fff">${estrellas}</g>
  <path d="M0 470l90-52 70 30 120-92 96 70 82-38 120 88 110-62 130 66 140-96 112 74 130-58v160H0z" fill="#46296b"/>
  <path d="M0 520l150-40 170 36 190-44 220 50 240-46 230 40v60H0z" fill="#301f55"/>
  <g><path d="M656 288c0-10 12-16 26-13 8-20 34-20 42 0 14-4 26 0 34 8 12-26 64-26 76 0 8-8 20-12 34-8 8-20 34-20 42 0 14-3 26 3 26 13v270H656z" fill="#f07f3c" stroke="#fff2dc" stroke-width="14"/><path d="M656 288c0-10 12-16 26-13 8-20 34-20 42 0 14-4 26 0 34 8 12-26 64-26 76 0 8-8 20-12 34-8 8-20 34-20 42 0 14-3 26 3 26 13v270H656z" fill="#f07f3c"/>
    <path d="M902 300h34v258h-34z" fill="#c9561f"/>
    <path d="M640 368h312v12H640zM640 456h312v14H640z" fill="#1f5b50"/>
    <path d="${marcos}" fill="#fff2dc"/>${ventanas}
    <path d="M649 536h294v24H649z" fill="#b94f20"/>
    <path d="${arco(760, 480, 80, 80)}" fill="#fff2dc"/><path class="luz" d="${arco(768, 488, 64, 72)}"/><path d="M799 488h3v72h-3z" fill="#b94f20"/>
    <path class="luz" d="${arco(676, 488, 44, 46)}"/><path class="luz" d="${arco(880, 488, 44, 46)}"/></g>
  <g><path d="M1046 250h14v310h-14z" fill="#1b1340"/><rect x="972" y="150" width="172" height="112" rx="18" fill="#1b1340"/><rect class="neon-marco" x="981" y="159" width="154" height="94" rx="12" fill="none" stroke="#ffc24a" stroke-width="4"/>
    <g class="neon" text-anchor="middle"><text x="1058" y="205" font-family="Yellowtail, cursive" font-size="32" fill="#fff0d0">Mario's Inn</text><text x="1058" y="239" font-family="Pathway Extreme, sans-serif" font-weight="900" font-size="25" fill="#ffc24a">Hotel</text></g></g>
  <path d="M0 556h1200v26H0z" fill="#7a5a86"/><path d="M0 582h1200v168H0z" fill="#1d1838"/><path d="M0 590h1200" stroke="#ffc24a" stroke-width="4"/>
  <path d="M0 668h1200" stroke="#fff" stroke-width="7" stroke-dasharray="64 46"/>
  <g id="coche"><path d="M168 24L390 2v62L168 40z" fill="url(#haz)"/>
    <path d="M4 44c0-14 6-18 22-20L48 4C52 1 56 0 62 0h46c6 0 10 2 14 6l16 18 24 4c8 2 10 6 10 14v14H4z" fill="#38c0b6"/><path d="M40 24L56 8h20v16zM84 24V8h22l14 16z" fill="#d9f6f2"/>
    <circle cx="42" cy="56" r="15" fill="#0e0b20"/><circle cx="42" cy="56" r="6" fill="#d9d4ea"/><circle cx="136" cy="56" r="15" fill="#0e0b20"/><circle cx="136" cy="56" r="6" fill="#d9d4ea"/><path d="M160 28h12v11h-10z" fill="#fff2c9"/><path d="M4 32h7v11H4z" fill="#ff5a4a"/></g>
</svg>`;
};

/* Habitación vista desde arriba: una cama por cada elemento de "camas". */
const dibujarCuarto = (camas) => {
  const ancho = { matrimonial: 78, individual: 52 };
  const total = camas.reduce((s, c) => s + ancho[c], 0) + 22 * (camas.length - 1);
  let x = (260 - total) / 2;
  return `<svg viewBox="0 0 260 170" aria-hidden="true"><path d="M8 8h244v154H8z" fill="#2f2269"/><path d="M8 8h244v10H8z" fill="#f07f3c"/>${camas.map((c) => {
    const w = ancho[c], x0 = x;
    x += w + 22;
    const almohadas = c === "matrimonial" ? `<rect x="${x0 + 7}" y="34" width="29" height="19" rx="5"/><rect x="${x0 + 42}" y="34" width="29" height="19" rx="5"/>` : `<rect x="${x0 + 9}" y="34" width="34" height="19" rx="5"/>`;
    return `<rect x="${x0}" y="24" width="${w}" height="120" rx="6" fill="#fff2dc"/><g fill="#d9cbee">${almohadas}</g><path d="M${x0} 66h${w}v72a6 6 0 0 1-6 6H${x0 + 6}a6 6 0 0 1-6-6z" fill="#38c0b6"/><path d="M${x0} 66h${w}v14H${x0}z" fill="#ffc24a"/>`;
  }).join("")}</svg>`;
};
