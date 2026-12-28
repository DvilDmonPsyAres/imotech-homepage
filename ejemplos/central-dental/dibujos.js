/* Boca abierta con sus 32 dientes: enmarca el titular de la portada. */
const dibujarBoca = (() => {
  const ANCHOS = { arriba: [0, 1.12, 0.92, 0.98, 0.92, 0.92, 1.25, 1.2, 1.05], abajo: [0, 0.8, 0.86, 0.94, 0.94, 0.96, 1.3, 1.24, 1.08] };
  const f = (n) => n.toFixed(1);
  const fila = (arcada) => [8, 7, 6, 5, 4, 3, 2, 1, 1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({ n, ancho: ANCHOS[arcada][n] }));
  const ARRIBA = fila("arriba"), ABAJO = fila("abajo");

  const FORMAS = {
    alto: { ancho: 375, alto: 590, rx: 147, ry: 252, fondo: 43, hueco: 22 },
    largo: { ancho: 1200, alto: 600, rx: 505, ry: 222, fondo: 72, hueco: 44 },
  };

  // Óvalo de esquinas amplias, para que quepa el texto dentro.
  const punto = (M, a, dx = 0) => {
    const e = 2 / 2.7, c = Math.cos(a), s = Math.sin(a);
    return [M.ancho / 2 + Math.sign(c) * (M.rx + dx) * Math.abs(c) ** e, M.alto / 2 + Math.sign(s) * (M.ry + dx) * Math.abs(s) ** e];
  };
  const contorno = (M, dx) => "M" + Array.from({ length: 181 }, (_, i) => punto(M, (i / 180) * 2 * Math.PI, dx).map(f).join(" ")).join("L") + "z";

  const arcada = (M, dientes, signo) => {
    // Recorre medio óvalo de izquierda a derecha y reparte los dientes por longitud.
    const pts = Array.from({ length: 721 }, (_, i) => punto(M, Math.PI + signo * (i / 720) * Math.PI));
    const largo = [0];
    for (let i = 1; i < pts.length; i++) largo.push(largo[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const en = (d) => {
      const i = Math.max(1, largo.findIndex((l) => l >= d));
      const k = (d - largo[i - 1]) / (largo[i] - largo[i - 1] || 1);
      return [0, 1].map((j) => pts[i - 1][j] + (pts[i][j] - pts[i - 1][j]) * k);
    };
    const util = largo.at(-1) - 2 * M.hueco;
    const unidad = util / dientes.reduce((s, d) => s + d.ancho, 0);
    let d = M.hueco;
    return dientes.map((x, i) => {
      const w = x.ancho * unidad, medio = d + w / 2;
      const [cx, cy] = en(medio), [ax, ay] = en(medio - w * 0.35), [bx, by] = en(medio + w * 0.35);
      d += w;
      const giro = (Math.atan2(by - ay, bx - ax) * 180) / Math.PI + (signo > 0 ? 0 : 180);
      const h = M.fondo * (x.n > 5 ? 1.08 : x.n > 3 ? 0.96 : 0.9), a = w * 0.93 / 2, b = h / 2, r = Math.min(a, b);
      // El borde que mastica (hacia dentro) es más plano; el de la encía, redondo.
      const corona = `M${f(-a)} ${f(b - r * 0.4)}Q${f(-a)} ${f(b)} ${f(-a + r * 0.45)} ${f(b)}H${f(a - r * 0.45)}Q${f(a)} ${f(b)} ${f(a)} ${f(b - r * 0.4)}L${f(a * 0.94)} ${f(-b + r * 0.8)}Q${f(a * 0.86)} ${f(-b)} 0 ${f(-b)}Q${f(-a * 0.86)} ${f(-b)} ${f(-a * 0.94)} ${f(-b + r * 0.8)}z`;
      const surco = x.n > 5 ? `M${f(-a * 0.55)} ${f(b * 0.1)}Q0 ${f(b * 0.4)} ${f(a * 0.55)} ${f(b * 0.1)}M0 ${f(-b * 0.4)}V${f(b * 0.62)}` : x.n > 3 ? `M${f(-a * 0.45)} ${f(b * 0.15)}Q0 ${f(b * 0.4)} ${f(a * 0.45)} ${f(b * 0.15)}` : `M${f(-a * 0.5)} ${f(-b * 0.45)}V${f(b * 0.1)}`;
      return `<g transform="translate(${f(cx)} ${f(cy)}) rotate(${f(giro)})"><path class="corona" style="--i:${i}" d="${corona}"/><path class="surco" d="${surco}"/></g>`;
    }).join("");
  };

  return (forma) => {
    const M = FORMAS[forma];
    return `<svg viewBox="0 0 ${M.ancho} ${M.alto}" aria-hidden="true"><path class="encia" d="${contorno(M, M.fondo * 0.72)}"/><path class="fondo" d="${contorno(M, -M.fondo * 0.22)}"/>${arcada(M, ARRIBA, 1)}${arcada(M, ABAJO, -1)}</svg>`;
  };
})();

/* Retratos con gorro y cubrebocas, mientras no haya fotos del equipo. */
const dibujarRetrato = (i) => {
  const pelo = [
    '<path class="r-noche" d="M50 74C48 40 66 26 90 26s42 14 40 48c-8-14-22-20-40-20s-32 6-40 20z"/>',
    '<circle class="r-noche" cx="90" cy="20" r="15"/><path class="r-noche" d="M48 88c-4-40 14-58 42-58s46 18 42 58c-4-18-14-30-42-30S52 70 48 88z"/>',
    '<path class="r-azul" d="M46 66c0-28 18-42 44-42s44 14 44 42c-12-6-28-8-44-8s-32 2-44 8z"/>',
  ][i % 3];
  return `<svg viewBox="0 0 180 180" aria-hidden="true"><path class="r-azul" d="M18 180c2-36 26-52 72-52s70 16 72 52z"/><path class="r-blanco" d="M70 128h40l-20 28z"/><path class="r-piel" d="M52 74c0-24 15-38 38-38s38 14 38 38c0 36-16 60-38 60S52 110 52 74z"/>${pelo}<circle class="r-noche" cx="75" cy="80" r="4"/><circle class="r-noche" cx="105" cy="80" r="4"/><path class="r-blanco" d="M55 94c12-6 23-8 35-8s23 2 35 8c-2 24-16 42-35 42S57 118 55 94z"/><path class="r-linea" d="M68 104h44M71 115h38"/></svg>`;
};
