/* Pantalla del osciloscopio: trazo sano punteado y trazo de la falla elegida. */
function dibujarSenal(tipo) {
  const W = 720, H = 400, onda = (t) => Math.sin(t * Math.PI * 8);
  const azar = (i) => { const s = Math.sin(i * 127.1) * 43758.5; return s - Math.floor(s) - .5; };
  const formas = {
    sana: onda,
    muerto: (t, i) => azar(i) * .05,
    corta: (t, i) => (t < .56 ? onda(t) : t < .575 ? onda(t) * (1 - (t - .56) / .015) : azar(i) * .05),
    codigo: (t) => onda(t) * .8 + [.19, .44, .69, .94].reduce((s, c, k) => s + (k % 2 ? -1 : 1) * .95 * Math.exp(-(((t - c) / .006) ** 2)), 0),
    ruido: (t, i) => onda(t) * (.55 + .45 * Math.sin(t * 19)) + azar(i) * .42,
  };
  const trazo = (f) => Array.from({ length: 361 }, (_, i) => `${i ? "L" : "M"}${(i * W / 360).toFixed(1)} ${(H / 2 - Math.max(-1.5, Math.min(1.5, f(i / 360, i))) * 116).toFixed(1)}`).join("");
  const lineas = Array.from({ length: 9 }, (_, i) => `M${(i + 1) * 72} 0V${H}`).join("") + Array.from({ length: 4 }, (_, i) => `M0 ${(i + 1) * 80}H${W}`).join("");
  const nombre = { codigo: "con picos", muerto: "plana", corta: "que se corta a la mitad", ruido: "irregular" }[tipo];
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Señal ${nombre}, comparada con una señal normal punteada">
    <path class="reticula" d="${lineas}"/><path class="sana" d="${trazo(formas.sana)}"/><path class="trazo" pathLength="1" d="${trazo(formas[tipo])}"/></svg>`;
}

function dibujarEquipo(tipo) {
  const caja = (x, y, w, h, c = "cuerpo", r = 6) => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
  const aletas = (x, y, n, paso, alto) => `<path class="linea" d="${Array.from({ length: n }, (_, i) => `M${x + i * paso} ${y}v${alto}`).join("")}"/>`;
  return `<svg viewBox="0 0 200 160" aria-hidden="true">${{
    variador: caja(58, 12, 84, 136) + caja(72, 28, 56, 28, "vidrio", 3) + `<path class="senal" d="M80 42h10l5-8 8 16 5-8h12"/><circle class="perilla" cx="100" cy="80" r="14"/><path class="linea" d="M100 80v-10M72 112h56M72 124h56M72 136h56"/>`,
    motor: caja(24, 122, 120, 14, "oscuro", 3) + caja(36, 38, 104, 88, "cuerpo", 14) + aletas(54, 46, 6, 13, 72) + caja(140, 50, 14, 64, "oscuro", 4) + caja(154, 74, 32, 16, "metal", 3) + caja(62, 20, 44, 22, "oscuro", 4),
    servo: caja(22, 50, 104, 64, "cuerpo", 5) + caja(126, 42, 14, 80, "oscuro", 3) + caja(140, 73, 40, 18, "metal", 3) + caja(12, 56, 26, 52, "oscuro", 5) + `<path class="cable" d="M60 50V26h38M92 50V38h52"/>`,
    hmi: caja(20, 22, 160, 116, "cuerpo", 9) + caja(34, 36, 104, 88, "vidrio", 4) + `<path class="senal" d="M44 104V84h14v20M68 104V64h14v40M92 104V76h14v28M116 104V54h12v50"/><circle class="perilla" cx="159" cy="52" r="8"/><circle class="perilla" cx="159" cy="80" r="8"/><circle class="perilla" cx="159" cy="108" r="8"/>`,
    fuente: caja(30, 30, 140, 104, "metal", 5) + aletas(46, 46, 8, 9, 48) + `<circle class="oscuro" cx="142" cy="66" r="19"/><path class="linea clara" d="M142 52v28M128 66h28"/>` + caja(42, 106, 116, 18, "oscuro", 3) + `<path class="linea clara" d="M60 110v10M80 110v10M100 110v10M120 110v10M140 110v10"/>`,
  }[tipo]}</svg>`;
}
