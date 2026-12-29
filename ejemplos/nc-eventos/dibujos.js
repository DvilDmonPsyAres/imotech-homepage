/* Pastel de tres pisos. Cada cifra de la edad es una vela. */
const dibujarPastel = (edad) => {
  const piso = (y, ancho, alto, color, betun) => {
    const x = 300 - ancho / 2, n = Math.round(ancho / 44), w = ancho / n;
    const gotas = Array.from({ length: n }, (_, i) => `v${i % 2 ? 14 : 30}a${w / 2} ${w / 2} 0 0 1-${w} 0v-${i % 2 ? 14 : 30}`).join("");
    return `<rect x="${x}" y="${y}" width="${ancho}" height="${alto}" rx="16" fill="${color}"/><path d="M${x + ancho} ${y + 18}${gotas}q0-26 20-26h${ancho - 40}q20 0 20 26z" fill="${betun}"/>`;
  };
  const chispas = [[150, 452], [208, 474], [268, 454], [330, 476], [392, 456], [446, 474], [206, 350], [262, 366], [338, 352], [394, 366]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="22" height="8" rx="4" transform="rotate(${(i * 47) % 180} ${x + 11} ${y + 4})" fill="${["#6a1236", "#ffe066", "#19a5a0", "#fff"][i % 4]}"/>`).join("");
  const cifras = [...edad], paso = 92;
  const velas = cifras.map((n, i) => {
    const x = 300 + (i - (cifras.length - 1) / 2) * paso;
    return `<text x="${x}" y="206" text-anchor="middle" font-family="Sniglet, sans-serif" font-weight="800" font-size="150" fill="#19a5a0" stroke="#fff" stroke-width="12" paint-order="stroke" stroke-linejoin="round">${n}</text><path d="M${x} 92V76" stroke="#6a1236" stroke-width="5"/><g class="llama"><path d="M${x} 14c28 32 20 62 0 62s-28-30 0-62z" fill="#ff6b2c"/><path d="M${x} 42c12 14 9 30 0 30s-12-16 0-30z" fill="#ffe9a3"/></g>`;
  }).join("");
  return `<svg viewBox="0 0 600 560" role="img" aria-label="Pastel con una vela del ${edad}"><g>${velas}</g>
${piso(200, 220, 116, "#fff", "#ff8fab")}${piso(300, 320, 116, "#ff8fab", "#fff")}${piso(402, 420, 130, "#fff", "#19a5a0")}${chispas}
<path d="M36 524h528q-8 36-60 36H96q-52 0-60-36z" fill="#6a1236"/></svg>`;
};
