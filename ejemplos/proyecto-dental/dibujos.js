/* Muela dibujada como plano, con medidas. El detalle amarillo cambia con el tratamiento. */
const dibujarPlano = (detalle) => {
  const muela = "M300 132c-34-34-150-40-158 60-5 66 30 92 40 172 8 66 20 132 48 132 30 0 26-110 70-110s40 110 70 110c28 0 40-66 48-132 10-80 45-106 40-172-8-100-124-94-158-60z";
  const extra = {
    brackets: `<path class="trazo" pathLength="100" d="M96 236Q300 292 504 236"/><path class="trazo" pathLength="100" d="M262 226h76v72h-76zM262 250h76M262 274h76M288 226v72M312 226v72"/>`,
    corona: `<path class="trazo" pathLength="100" d="M154 262c-26-30-34-72-18-106 26-60 130-58 164-24 34-34 138-36 164 24 16 34 8 76-18 106q-40-24-73 0-37 24-73 0-37-24-73 0-37 24-73 0z"/><path class="trazo" pathLength="100" d="M300 34v64M284 82l16 18 16-18"/>`,
    raiz: `<path class="trazo" pathLength="100" d="M232 470c-4-90-24-150-16-206q10-44 84-44t84 44c8 56-12 116-16 206"/><path class="trazo" pathLength="100" d="M300 34v178M284 196l16 18 16-18"/>`,
    limpieza: `<path class="trazo" pathLength="100" d="M156 300q18-26 36 0t36 0 36 0 36 0 36 0 36 0 36 0 36 0"/><path class="trazo" pathLength="100" d="M520 212l-56 74M520 212l34-44M452 280l22 18"/>`,
  }[detalle];
  return `<svg viewBox="0 0 600 560" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="1.500" opacity=".6" stroke-dasharray="14 7 3 7"><path d="M300 20V540M60 300H540"/></g>
<path d="${muela}" fill="#ffffff14" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path d="M216 176q36-22 84 12 48-34 84-12" fill="none" stroke="#fff" stroke-width="3"/>
<g fill="none" stroke="#fff" stroke-width="2.500"><path d="M142 60V120M458 60V120M142 76H458M156 68l-14 8 14 8M444 68l14 8-14 8"/><path d="M40 108H110M40 496H110M56 108V496M48 122l8-14 8 14M48 482l8 14 8-14"/></g>
<g fill="none" stroke="#ffe14d" stroke-width="9" stroke-linecap="round" stroke-linejoin="round">${extra}</g></svg>`;
};
