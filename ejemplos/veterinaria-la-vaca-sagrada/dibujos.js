/* Vaca de perfil con cuatro manchas que son botones, collar de flores y campana. */
const dibujarVaca = (servicios) => {
  const manchas = [
    { d: "M322 128C340 104 440 100 466 118 492 138 480 196 446 206 408 218 336 214 316 192 300 172 304 146 322 128z", x: 392, y: 172 },
    { d: "M520 122C552 104 644 106 672 124 694 142 688 190 660 204 624 218 540 212 518 194 498 176 500 138 520 122z", x: 596, y: 172 },
    { d: "M356 238C392 224 470 228 492 246 508 264 498 304 470 314 430 326 362 322 342 304 326 286 332 250 356 238z", x: 416, y: 288 },
    { d: "M560 234C590 222 660 224 684 242 704 262 694 300 668 312 634 324 568 320 550 302 534 284 538 246 560 234z", x: 618, y: 286 },
  ];
  const flores = [[262, 118], [252, 148], [246, 180], [246, 212], [254, 242], [270, 268]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="20" fill="${i % 2 ? "#ffc21a" : "#ff8a00"}"/><circle cx="${x}" cy="${y}" r="9" fill="${i % 2 ? "#ff8a00" : "#ffc21a"}"/>`).join("");
  const pata = (x, c) => `<path d="M${x} 300h50v136h-50z" fill="${c}"/><path d="M${x - 2} 422h54v26h-54z" fill="#22201f"/>`;
  return `<svg viewBox="60 20 720 440" role="group" aria-label="Servicios en las manchas de la vaca">
<path d="M722 150c44 10 34 90 26 140" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round"/><path d="M736 280c-10 30 0 50 10 62 14-14 20-36 14-60z" fill="#22201f"/>
${pata(330, "#e3e7e8")}${pata(610, "#e3e7e8")}<path d="M520 330c0 40 78 40 78 0z" fill="#f7a8b8"/><path d="M540 352v16M576 352v16" stroke="#f7a8b8" stroke-width="13" stroke-linecap="round"/>
<path d="M250 150C262 100 310 92 360 92H668c44 0 66 32 66 78v98c0 48-26 72-72 72H336c-54 0-92-30-92-86z" fill="#fff"/>${pata(276, "#fff")}${pata(664, "#fff")}
${manchas.map((m, i) => `<g class="mancha" role="button" tabindex="0" aria-pressed="false" aria-label="${servicios[i].nombre}"><path d="${m.d}"/><text x="${m.x}" y="${m.y}">${servicios[i].mancha}</text></g>`).join("")}
${flores}
<path d="M132 74C104 66 98 44 108 30 116 52 134 54 156 60zM216 74c28-8 34-30 24-44-8 22-26 24-48 30z" fill="#d9c08a"/><path d="M118 92C84 76 74 92 80 108c14 14 34 10 48 2zM230 92c34-16 44 0 38 16-14 14-34 10-48 2z" fill="#22201f"/>
<path d="M122 76C130 54 218 54 226 76L236 176H112z" fill="#fff"/><path d="M174 60c34 0 50 8 53 22l6 62c-30 6-46-20-46-50 0-14-4-26-13-34z" fill="#22201f"/><path d="M98 190c0-30 32-40 76-40s76 10 76 40-32 46-76 46-76-16-76-46z" fill="#f7a8b8"/><ellipse cx="146" cy="184" rx="9" ry="12" fill="#8f3f52"/><ellipse cx="202" cy="184" rx="9" ry="12" fill="#8f3f52"/><path d="M148 212q26 14 52 0" stroke="#8f3f52" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="146" cy="116" r="9" fill="#22201f"/><circle cx="204" cy="116" r="12" fill="#fff"/><circle cx="204" cy="116" r="9" fill="#22201f"/><circle cx="149" cy="113" r="3" fill="#fff"/><circle cx="207" cy="113" r="3" fill="#fff"/>
<path d="M274 288c-22 0-26 30-32 44h64c-6-14-10-44-32-44z" fill="#ffc21a"/><circle cx="274" cy="338" r="8" fill="#22201f"/></svg>`;
};
