/* Radiografía panorámica: 14 dientes arriba y 14 abajo sobre una curva suave. */
const dibujarPlaca = (marcas) => {
  const N = 14, CARIES = 8, TRATADO = 4, IMPLANTE = 10;
  const anchos = [58, 60, 48, 46, 44, 38, 44, 44, 38, 44, 46, 48, 60, 58];
  const total = anchos.reduce((a, b) => a + b, 0) + (N - 1) * 5;
  let x = 550 - total / 2, dientes = "";
  anchos.forEach((w, i) => {
    const cx = x + w / 2, t = (cx - 550) / 350, y = 214 - 34 * t * t, giro = -t * 9;
    x += w + 5;
    const muela = i < 2 || i > 11, h = w / 2, raiz = i === 3 || i === 10 ? 96 : 80;
    const corona = `M${-h} 0C${-h - 3}-20 ${-h + 3}-40 ${-h + 6}-46H${h - 6}C${h - 3}-40 ${h + 3}-20 ${h} 0 ${h - 4} 8 ${h * 0.4} 5 0 3 ${-h * 0.4} 5 ${-h + 4} 8 ${-h} 0z`;
    const raices = muela
      ? `M${-h + 6}-44C${-h + 2}-80 ${-h + 6}-112 ${-h + 13}-118 ${-6}-104 -5-76 0-68 5-76 6-104 ${h - 13}-118 ${h - 6}-112 ${h - 2}-80 ${h - 6}-44z`
      : `M${-h + 6}-44C${-h + 6}-84 -9-${raiz + 34} 0-${raiz + 40} 9-${raiz + 34} ${h - 6}-84 ${h - 6}-44z`;
    const nervio = muela ? "M-9-22C-15-60-17-86-16-100M9-22C15-60 17-86 16-100" : `M0-20V-${raiz + 20}`;
    const tornillo = `<path d="M-13-48H13L8-130H-8z" fill="#fff"/><path d="${Array.from({ length: 7 }, (_, k) => `M-16-${58 + k * 10}L16-${63 + k * 10}`).join("")}" stroke="#fff" stroke-width="5"/>`;
    const pieza = (abajo) => {
      const puesto = abajo && i === IMPLANTE;
      return `<g transform="translate(${cx.toFixed(1)} ${(y + (abajo ? 16 : 0)).toFixed(1)}) rotate(${(abajo ? -giro : giro).toFixed(1)})${abajo ? " scale(1 -1)" : ""}">${puesto ? tornillo : `<path d="${raices}" fill="url(#raiz)"/>`}<path d="${corona}" fill="${puesto ? "#fff" : "url(#esmalte)"}"/>${puesto ? "" : `<path d="${nervio}" stroke="${!abajo && i === TRATADO ? "#fff" : "#4d6470"}" stroke-width="${!abajo && i === TRATADO ? 7 : 5}" stroke-linecap="round" fill="none"/>`}${!abajo && i === CARIES ? `<path d="M${h + 2}-28C${h - 14}-30 ${h - 16}-12 ${h + 1}-8z" fill="#17222b"/>` : ""}</g>`;
    };
    dientes += pieza(false) + pieza(true);
  });
  const juicio = `<g transform="translate(150 262) rotate(62)"><path d="M-24-40C-28-76-22-100-14-104-6-92-5-72 0-64 5-72 6-92 14-104 22-100 28-76 24-40z" fill="url(#raiz)"/><path d="M-28 4C-31-20-26-38-22-44H22C26-38 31-20 28 4 14 12-14 12-28 4z" fill="url(#esmalte)"/></g>`;
  return `<svg viewBox="0 34 1100 372" role="group" aria-label="Radiografía ilustrada con cuatro marcas">
<defs><linearGradient id="raiz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d7682"/><stop offset="1" stop-color="#a9c2cb"/></linearGradient><linearGradient id="esmalte" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9d0d8"/><stop offset="1" stop-color="#eef8fa"/></linearGradient><radialGradient id="hueso" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#40545f"/><stop offset="1" stop-color="#17222b"/></radialGradient></defs>
<path d="M36 40C30 170 60 300 190 372 330 430 770 430 910 372 1040 300 1070 170 1064 40 1010 20 960 60 940 96 760 40 340 40 160 96 140 60 90 20 36 40z" fill="url(#hueso)"/><path d="M250 84C330 44 440 40 500 66M850 84C770 44 660 40 600 66" stroke="#0f181f" stroke-width="26" stroke-linecap="round" fill="none" opacity=".55"/>
${dientes}${juicio}
${marcas.map((m) => `<g class="marca-rx" role="button" tabindex="0" aria-pressed="false" aria-label="${m.nombre}" transform="translate(${m.x} ${m.y})"><ellipse rx="46" ry="54" transform="rotate(-12)"/><path d="M34-42Q48-60 40-72"/></g>`).join("")}</svg>`;
};
