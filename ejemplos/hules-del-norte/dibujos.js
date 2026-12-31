/* Piezas de hule en 400 x 400. Con numeros=true se ven las medidas. */
function dibujarPieza(tipo, numeros) {
  const N = "#1c1a1d", L = "#4b464e", M = "#c9d1d6", R = "#d63a1e";
  const marca = (n, x, y, trazo) => `<path d="${trazo}" fill="none" stroke="${R}" stroke-width="4" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="19" fill="${R}"/><text x="${x}" y="${y + 9}" fill="#fff" font-size="25" font-weight="900" text-anchor="middle">${n}</text>`;
  const aspas = Array.from({ length: 8 }, (_, i) => `<path d="M186 142C176 104 188 74 214 52c10-8 26 2 20 14-14 26-22 48-14 78z" transform="rotate(${i * 45} 200 200)"/>`).join("");
  const piezas = {
    reten: [`<circle cx="200" cy="200" r="150" fill="${N}"/><circle cx="200" cy="200" r="134" fill="none" stroke="${L}" stroke-width="5"/><circle cx="200" cy="200" r="104" fill="none" stroke="${M}" stroke-width="12"/><circle cx="200" cy="200" r="104" fill="none" stroke="#7d8890" stroke-width="12" stroke-dasharray="3 6"/><path d="M200 116a84 84 0 1 0 .1 0zm0 22a62 62 0 1 1-.1 0z" fill="${L}"/><circle cx="200" cy="200" r="62" fill="var(--fondo)"/>`,
      marca(1, 200, 200, "M144 200H256") + marca(2, 200, 376, "M50 200V376H350V200") + marca(3, 372, 72, "M312 100L352 82")],
    empaque: [`<path fill-rule="evenodd" fill="${N}" d="M80 70h240q46 0 46 46v168q0 46-46 46H80q-46 0-46-46V116q0-46 46-46zm42 60q-28 0-28 28v84q0 28 28 28h156q28 0 28-28v-84q0-28-28-28zM68 88a15 15 0 1 0 .1 0zm264 0a15 15 0 1 0 .1 0zM68 282a15 15 0 1 0 .1 0zm264 0a15 15 0 1 0 .1 0z"/><path d="M100 84h200" fill="none" stroke="${L}" stroke-width="7" stroke-linecap="round"/>`,
      marca(1, 200, 376, "M36 344V376H364V344") + marca(2, 200, 40, "M68 100V40H332V100") + marca(3, 380, 200, "M352 200H364")],
    sellador: [`<circle cx="200" cy="200" r="128" fill="none" stroke="${N}" stroke-width="46"/><path d="M84 160A124 124 0 0 1 240 84" fill="none" stroke="${L}" stroke-width="8" stroke-linecap="round"/>`,
      marca(1, 200, 200, "M96 200H304") + marca(2, 352, 66, "M274 128L308 94")],
    tapon: [`<path d="M84 104L122 318q78 34 156 0L316 104z" fill="${N}"/><ellipse cx="200" cy="104" rx="116" ry="38" fill="${L}"/><ellipse cx="200" cy="104" rx="86" ry="25" fill="${N}"/><path d="M112 156l26 146" stroke="${L}" stroke-width="8" stroke-linecap="round"/>`,
      marca(1, 200, 36, "M84 84V36H316V84") + marca(2, 200, 376, "M122 344V376H278V344") + marca(3, 362, 216, "M362 104V326")],
    manguera: [`<path d="M112 92C112 330 290 80 290 290" fill="none" stroke="${N}" stroke-width="104"/><path d="M80 104C84 262 140 262 196 224" fill="none" stroke="${L}" stroke-width="8" stroke-linecap="round"/><ellipse cx="112" cy="92" rx="52" ry="20" fill="${L}"/><ellipse cx="112" cy="92" rx="34" ry="12" fill="${N}"/><path d="M238 284v14q52 34 104 0v-14z" fill="${N}"/>`,
      marca(1, 112, 40, "M78 92V40H146V92") + marca(2, 290, 366, "M238 330V366H342V330") + marca(3, 306, 110, "M196 92C300 100 352 160 366 240")],
    rodillo: [`<path d="M14 184h372v32H14z" fill="${M}"/><path d="M14 206h372v10H14z" fill="#8c979e"/><rect x="62" y="110" width="276" height="180" rx="22" fill="${N}"/><path d="M88 134h224" stroke="${L}" stroke-width="10" stroke-linecap="round"/><path d="M100 118v164M300 118v164" stroke="${L}" stroke-width="4"/>`,
      marca(1, 200, 200, "M200 114V286") + marca(2, 200, 350, "M62 304V350H338V304") + marca(3, 368, 130, "M368 184V130")],
    impelente: [`<g fill="${N}">${aspas}<circle cx="200" cy="200" r="74"/></g><circle cx="200" cy="200" r="58" fill="none" stroke="${L}" stroke-width="6"/><circle cx="200" cy="200" r="32" fill="${M}"/><circle cx="200" cy="200" r="20" fill="var(--fondo)"/><path d="M192 176h16v14h-16z" fill="var(--fondo)"/>`,
      marca(1, 200, 380, "M46 220V380H354V220") + marca(2, 200, 200, "M172 200H228") + marca(3, 366, 52, "M326 118L354 70")],
    laina: [`<g transform="translate(26 30)"><path d="M60 40h250v230H220V150h-70v120H60z" fill="${L}"/></g><g transform="translate(12 15)"><path d="M60 40h250v230H220V150h-70v120H60z" fill="#2c292e"/></g><path d="M60 40h250v230H220V150h-70v120H60z" fill="${N}"/>`,
      marca(1, 185, 90, "M66 90H304") + marca(2, 185, 210, "M150 210H220") + marca(3, 362, 330, "M310 270L336 300")],
  };
  return `<svg viewBox="0 0 400 400" aria-hidden="true">${piezas[tipo][0]}${numeros ? `<g class="numeros">${piezas[tipo][1]}</g>` : ""}</svg>`;
}
