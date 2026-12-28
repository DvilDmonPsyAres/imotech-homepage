/* Sala con minisplit, ventana y una planta que se levanta cuando baja la temperatura. */
const dibujarSala = () => {
  const hoja = (g, largo, caida, color) => `<g class="hoja" style="--caida:${caida}deg"><path transform="rotate(${g} 470 420)" d="M470 420C${470 - largo * 0.22} ${420 - largo * 0.45} ${470 - largo * 0.16} ${420 - largo * 0.85} 470 ${420 - largo} ${470 + largo * 0.16} ${420 - largo * 0.85} ${470 + largo * 0.22} ${420 - largo * 0.45} 470 420z" fill="${color}"/><path transform="rotate(${g} 470 420)" d="M470 420V${420 - largo * 0.86}" stroke="#0e5a3c" stroke-width="4"/></g>`;
  const aire = [150, 220, 290, 360, 430].map((x, i) => `<path d="M${x} 168c-26 34 26 62 0 98s26 62 0 ${70 + (i % 2) * 34}"/>`).join("");
  return `<svg viewBox="0 0 660 540" aria-hidden="true">
<g><rect x="34" y="236" width="150" height="180" rx="8" fill="#fff"/><path d="M46 248h126v156H46z" fill="#cdeefa"/><g class="sol"><path d="M46 248h126v156H46z" fill="#ffd34d"/><circle cx="109" cy="318" r="34" fill="#ff5a1f"/><path d="M109 268v-12M109 380v12M59 318h-8M159 318h8M74 283l-9-9M144 283l9-9M74 353l-9 9M144 353l9 9" stroke="#ff5a1f" stroke-width="7" stroke-linecap="round"/></g><path d="M109 248v156M46 326h126" stroke="#fff" stroke-width="8"/></g>
<g class="aire" stroke="#fff" stroke-width="13" fill="none" stroke-linecap="round">${aire}</g>
<rect x="84" y="40" width="420" height="118" rx="26" fill="#fff"/><path d="M84 116h420v16a26 26 0 0 1-26 26H110a26 26 0 0 1-26-26z" fill="#dfe7ee"/><path d="M120 138h348" stroke="#132542" stroke-width="7" stroke-linecap="round"/><text id="lectura" x="474" y="98" text-anchor="end" font-size="52" font-weight="800" fill="#132542">40°</text><circle cx="116" cy="78" r="7" fill="#29a9e0"/>
<path d="M210 430c0-34 20-44 44-44h70c24 0 44 10 44 44v76H210z" fill="#132542"/><path d="M186 446c0-16 12-26 26-26s24 10 24 26v22h106v-22c0-16 10-26 24-26s26 10 26 26v70H186z" fill="#29436e"/>
${hoja(-46, 150, -62, "#1f8a5b")}${hoja(46, 150, 62, "#1f8a5b")}${hoja(-22, 190, -74, "#2aa870")}${hoja(24, 186, 74, "#2aa870")}${hoja(0, 214, 58, "#1f8a5b")}
<path d="M426 418h88l-12 98h-64z" fill="#c4472a"/><path d="M418 408h104v24H418z" fill="#e05d3b"/><path d="M0 516H660V540H0z" fill="#132542"/></svg>`;
};
