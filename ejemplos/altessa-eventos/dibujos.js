/* El plano del evento visto desde arriba: mesas puestas, flores y pista de baile. */
const { dibujarPlano, dibujarMesa, dibujarFlor } = (() => {
  const vuelta = (n, f) => Array.from({ length: n }, (_, i) => f(i, i * 360 / n)).join("");
  const polar = (r, grados) => { const a = grados * Math.PI / 180; return `${(r * Math.sin(a)).toFixed(1)} ${(-r * Math.cos(a)).toFixed(1)}`; };

  // Borde ondeado: el vuelo de un mantel o de un vestido
  const ondas = (n, r, alto) => {
    let d = `M${polar(r, 0)}`;
    for (let i = 0; i < n; i++) d += `Q${polar(r + alto, (i + .5) * 360 / n)} ${polar(r, (i + 1) * 360 / n)}`;
    return d + "z";
  };

  // ---- Flores: [pétalo, pétalo en sombra, centro]
  const VINO = ["#96304a", "#741f36", "#4f1324"], ROSA = ["#f0b9b4", "#dd9490", "#b9645f"], CREMA = ["#fffaf0", "#ece1cb", "#cdb98f"];
  const flor = (x, y, r, [claro, sombra, centro], giro = 0) =>
    `<g transform="translate(${x} ${y}) rotate(${giro}) scale(${r / 10})"><g fill="${sombra}">${vuelta(5, (_, g) => `<circle cy="-5.600" r="5.400" transform="rotate(${g})"/>`)}</g>` +
    `<g fill="${claro}">${vuelta(5, (_, g) => `<circle cx="-.8" cy="-5" r="4.300" transform="rotate(${g})"/>`)}</g><circle r="5" fill="${sombra}"/><circle cx="-.5" cy="-.5" r="4" fill="${claro}"/>` +
    `<path d="M-2.600 .6A2.800 2.800 0 1 1 1.800 2.200M-.9 .5A1.200 1.200 0 1 1 1 .3" fill="none" stroke="${centro}" stroke-width="1.100" stroke-linecap="round"/></g>`;
  const hoja = (g, r, color) => `<path d="M0 -8C7 -14 7 -24 0 -${r}C-7 -24 -7 -14 0 -8z" fill="${color}" transform="rotate(${g})"/>`;
  const ramo = ([a, b, c]) => vuelta(9, (i, g) => hoja(g + 12, i % 2 ? 31 : 27, i % 2 ? "#3f5a35" : "#6f8a51")) +
    flor(-12, -9, 10, b, 20) + flor(12, -11, 9, c, 50) + flor(14, 8, 10, b, 5) + flor(-9, 13, 9.500, c, 35) + flor(1, 0, 11.500, a, 12) +
    '<g fill="#fffaf0"><circle cx="-22" cy="4" r="2.400"/><circle cx="3" cy="-21" r="2.400"/><circle cx="4" cy="21" r="2.400"/><circle cx="23" cy="-2" r="2.200"/></g>';

  // ---- Mesa puesta, con ocho lugares
  const silla = '<g transform="translate(0 -101)"><rect x="-16" y="-15" width="32" height="32" rx="9" fill="#2b3419" opacity=".35" transform="translate(4 6)"/><rect x="-16.500" y="-16" width="33" height="33" rx="9" fill="#d8c08a"/><rect x="-13" y="-11" width="26" height="26" rx="7" fill="#8b2d45"/><path d="M-9 -7Q0 -11 9 -7" stroke="#b45a70" stroke-width="2.400" fill="none" stroke-linecap="round"/><path d="M-16 -13Q0 -25 16 -13" stroke="#f1dfb0" stroke-width="5" fill="none" stroke-linecap="round"/></g>';
  const lugar = '<g transform="translate(0 -57)"><circle r="16.500" fill="#c9ad6b"/><circle r="15" fill="#e4cf98"/><circle r="13" fill="#fff"/><circle r="8.600" fill="#f6f6f0" stroke="#d9dccd" stroke-width="1"/>' +
    '<path d="M-4.500 -10L4.500 -10L3.400 9L0 12L-3.400 9z" fill="#7b2239"/><path d="M0 -10L4.500 -10L3.400 9L0 12z" fill="#5d1629"/><path d="M-4 -1H4" stroke="#e4cf98" stroke-width="2"/>' +
    '<g stroke="#a9ad9d" stroke-width="1.700" stroke-linecap="round" fill="none"><path d="M-20 -9V9M-22 -9V-4H-18V-9M20 -9V9"/></g><path d="M20 -9V-1" stroke="#c3c7b8" stroke-width="3" stroke-linecap="round"/></g>' +
    '<g transform="translate(11 -34)"><circle r="5" fill="#dfe8e6" stroke="#aebbb4" stroke-width="1"/><circle r="2.800" fill="#8d2c44"/><path d="M-3 -2A4 4 0 0 1 0 -3.800" stroke="#fff" stroke-width="1.300" fill="none"/></g>';
  const mesa = (flores) => `<g class="sillas">${vuelta(8, (_, g) => `<g transform="rotate(${g})">${silla}</g>`)}</g>` +
    `<circle cx="7" cy="10" r="89" fill="#262e15" opacity=".38"/><path d="${ondas(24, 86, 7)}" fill="#d5d9c6"/><g stroke="#b9bfa6" stroke-width="1.400">${vuelta(24, (_, g) => `<path d="M0 -80V-87" transform="rotate(${g})"/>`)}</g>` +
    `<circle r="81" fill="#fdfdf9"/><path d="M57 -57A81 81 0 0 1 -57 57A95 95 0 0 0 57 -57z" fill="#e9ecdf" opacity=".8"/>${vuelta(8, (_, g) => `<g transform="rotate(${g})">${lugar}</g>`)}` +
    `<circle cx="3" cy="4" r="27" fill="#57613f" opacity=".25"/>${ramo(flores)}`;
  const RAMOS = [[VINO, ROSA, CREMA], [CREMA, VINO, ROSA], [ROSA, CREMA, VINO]];

  // ---- Pista de baile y pareja
  const LADO = 318, N = 8, C = LADO / N;
  const pista = `<rect x="${-LADO / 2 + 8}" y="${-LADO / 2 + 12}" width="${LADO}" height="${LADO}" rx="6" fill="#262e15" opacity=".35"/><rect x="${-LADO / 2 - 8}" y="${-LADO / 2 - 8}" width="${LADO + 16}" height="${LADO + 16}" rx="7" fill="#b7995a"/><rect x="${-LADO / 2 - 4}" y="${-LADO / 2 - 4}" width="${LADO + 8}" height="${LADO + 8}" rx="4" fill="#e8d5a2"/>` +
    Array.from({ length: N * N }, (_, i) => {
      const x = i % N, y = i >> 3, claro = (x + y) % 2, tono = claro ? ["#f3ead3", "#eee3c8"][(x * 3 + y) % 2] : ["#cfb27c", "#c7a86f"][(x + y * 2) % 2];
      const X = -LADO / 2 + x * C, Y = -LADO / 2 + y * C;
      return `<rect x="${X}" y="${Y}" width="${C + .4}" height="${C + .4}" fill="${tono}"/><path d="${claro ? `M${X + C / 3} ${Y}v${C}M${X + 2 * C / 3} ${Y}v${C}` : `M${X} ${Y + C / 3}h${C}M${X} ${Y + 2 * C / 3}h${C}`}" stroke="${claro ? "#d9cba9" : "#ad8f56"}" stroke-width="1"/>`;
    }).join("") + `<path d="M${-LADO / 2} ${LADO / 2}L${-LADO / 2} ${-LADO / 2}L${LADO / 6} ${-LADO / 2}z" fill="#fff" opacity=".16"/>`;
  const pliegues = vuelta(14, (i, g) => `<path d="M4 -16C10 -34 ${i % 2 ? 2 : 6} -48 -4 -${i % 2 ? 66 : 60}" transform="rotate(${g})"/>`);
  const pareja = '<ellipse cx="8" cy="22" rx="78" ry="72" fill="#4a3a18" opacity=".28"/>' +
    `<g transform="translate(0 12)"><path d="${ondas(14, 68, 13)}" fill="#fff"/><path d="${ondas(14, 68, 13)}" fill="none" stroke="#d3d6c8" stroke-width="2"/><g fill="none" stroke="#d3d6c8" stroke-width="2.600" stroke-linecap="round">${pliegues}</g><circle r="30" fill="#f6f7f1"/><circle r="21" fill="#fff" stroke="#e0e3d6" stroke-width="2"/></g>` +
    // Quien lleva el traje
    '<path d="M-36 -44C-38 -62 -20 -70 0 -70C20 -70 38 -62 36 -44C30 -32 -30 -32 -36 -44z" fill="#2c3345"/><path d="M-36 -44C-30 -32 30 -32 36 -44C36 -40 36 -37 34 -34C22 -24 -22 -24 -34 -34C-36 -37 -36 -40 -36 -44z" fill="#1d2230"/><path d="M-9 -34L0 -24L9 -34z" fill="#fff"/>' +
    // Brazos
    '<path d="M-31 -44C-50 -34 -54 -18 -44 -8" stroke="#2c3345" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M31 -44C42 -30 38 -12 22 -2" stroke="#2c3345" stroke-width="13" fill="none" stroke-linecap="round"/>' +
    '<path d="M-27 6C-40 4 -46 0 -45 -8" stroke="#dba37c" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M25 2C32 -14 30 -28 22 -40" stroke="#dba37c" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="-45" cy="-8" r="6.500" fill="#c98d64"/><circle cx="20" cy="-1" r="6" fill="#c98d64"/>' +
    '<path d="M-30 8C-30 -4 30 -4 30 8C28 20 -28 20 -30 8z" fill="#e3ad87"/><path d="M-22 13C-12 22 12 22 22 13C20 26 -20 26 -22 13z" fill="#fff"/>' +
    // Cabezas
    '<circle cy="-48" r="17" fill="#33231b"/><path d="M-12 -54C-6 -64 8 -63 13 -53M-13 -46C-5 -55 6 -54 12 -45" stroke="#5a4031" stroke-width="2.400" fill="none" stroke-linecap="round"/>' +
    '<circle cy="8" r="17" fill="#6b3d22"/><circle cy="19" r="10.500" fill="#7d4a2b"/><path d="M-7 19A7 7 0 1 1 3 25M-12 3C-6 -5 6 -5 12 3M-13 9C-8 4 8 4 13 9" stroke="#9c6540" stroke-width="2.400" fill="none" stroke-linecap="round"/>' +
    flor(-9, 13, 4.500, CREMA) + flor(0, 9.500, 4.500, ROSA) + flor(9, 13, 4.500, CREMA);

  // Lugares del plano: x, y, giro, ramo y de dónde llega cada mesa.
  // Los de x mayor que 900 solo se ven en pantallas anchas.
  const LUGARES = [
    [150, 146, 10, 0, -90, -120], [470, 16, 4, 1, 0, -160], [790, 146, -8, 2, 110, -110], [884, 430, 16, 0, 170, 0], [790, 714, 6, 1, 110, 120],
    [470, 844, 20, 2, 0, 160], [150, 714, -6, 1, -100, 120], [56, 430, 12, 2, -150, 0],
    [1110, 146, 9, 1, 120, 0], [1204, 430, 0, 2, 120, 0], [1110, 714, 14, 0, 120, 0],
  ];
  return {
    dibujarPlano: () => `<svg viewBox="0 0 900 860" preserveAspectRatio="xMinYMid meet" role="img" aria-label="Plano de un evento visto desde arriba: mesas redondas puestas con flores alrededor de una pista de baile, donde baila una pareja.">
      <g fill="none" stroke="#f4f5ef" stroke-width="2" stroke-dasharray="3 9" stroke-linecap="round" opacity=".5">${LUGARES.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="132"/>`).join("")}<circle cx="470" cy="430" r="252"/></g>
      <g transform="translate(470 430) rotate(45)">${pista}</g><g transform="translate(470 430) rotate(24)"><g class="pareja"><g transform="scale(1.3)">${pareja}</g></g></g>
      ${LUGARES.map(([x, y, giro, ramoN, dx, dy], i) => `<g transform="translate(${x} ${y})"><g class="mesa" style="--x:${dx}px;--y:${dy}px;animation-delay:${(i % 8) * .06}s"><g transform="rotate(${giro})">${mesa(RAMOS[ramoN])}</g></g></g>`).join("")}</svg>`,
    dibujarMesa: () => `<svg viewBox="-126 -126 252 252" aria-hidden="true"><g transform="rotate(11)">${mesa(RAMOS[2])}</g></svg>`,
    dibujarFlor: () => `<svg viewBox="-12 -12 24 24" aria-hidden="true">${flor(0, 0, 10.500, VINO)}</svg>`,
  };
})();
