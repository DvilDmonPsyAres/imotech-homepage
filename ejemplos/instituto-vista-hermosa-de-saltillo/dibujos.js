/* Paisaje de sierra en tres capas. El papalote sale del patio de la escuela y sube con cada nivel. */
const ALTURAS = [[715, 470], [740, 390], [765, 310], [790, 230], [815, 150]];
/* En el celular vuela a la izquierda de los botones. */
const ALTURAS_CELULAR = [[545, 395], [535, 335], [525, 280], [515, 225], [505, 170]];

const dibujarPaisaje = () => `
<svg viewBox="0 0 1280 700" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Un papalote rojo vuela sobre la sierra y la escuela">
  <g class="capa" data-paso=".035"><path d="M0 700V430l90-60 70 40 130-120 90 70 80-50 120 110 100-70 110 60 130-130 100 80 90-60 110 100 60-40v340z" fill="#8fbbe4"/></g>
  <g class="capa" data-paso=".06"><path d="M0 700V520l120-90 100 60 110-60 150 110 130-60 120 50 150-110 120 70 100-50 180 110v150z" fill="#2c65ad"/></g>
  <g class="capa" data-paso=".045">
    <path d="M0 700v-70c200-60 380-50 600-30s460 10 680-40v140z" fill="#123a72"/>
    <g transform="translate(480 545)"><path d="M0 60V14h150v46z" fill="#ffffff"/><path d="M50 60V-8h50v68z" fill="#ffffff"/><path d="M42-8h66L75-34z" fill="#e8432e"/><path d="M-6 14h50v-8H-6zM106 14h50v-8h-50z" fill="#e8432e"/><path d="M67 60V40a8 8 0 0 1 16 0v20zM10 26h12v12H10zM30 26h12v12H30zM108 26h12v12h-12zM128 26h12v12h-12z" fill="#0f2a52"/><circle cx="75" cy="8" r="8" fill="#ffc93c"/></g>
  </g>
  <path id="hilo" fill="none" stroke="#0f2a52" stroke-width="2.5"/>
  <g class="papalote" id="papalote"><g transform="rotate(18)">
    <path d="M0-62 44-8 0 62-44-8z" fill="#e8432e"/><path d="M0-62 44-8H0z" fill="#ffc93c"/><path d="M0 62-44-8H0z" fill="#ffffff"/><path d="M0-62V62M-44-8h88" stroke="#0f2a52" stroke-width="3"/>
    <path d="M0 62c-16 22 14 34 0 58s10 30-4 50" fill="none" stroke="#0f2a52" stroke-width="3"/><path d="M-14 84l28 8-28 8zM14 114l-28 8 28 8z" fill="#e8432e"/>
  </g></g>
</svg>`;

/* Sube el papalote al nivel n y abre el paisaje: las montañas se alejan un poco más en cada paso. */
const volar = (caja, n) => {
  const [x, y] = (matchMedia("(max-width: 860px)").matches ? ALTURAS_CELULAR : ALTURAS)[n];
  caja.querySelector("#papalote").style.transform = `translate(${x}px, ${y}px)`;
  caja.querySelector("#hilo").setAttribute("d", `M615 604Q${x - 40} ${y + 150} ${x} ${y}`);
  for (const c of caja.querySelectorAll(".capa")) c.style.transform = `scale(${1 + (4 - n) * c.dataset.paso})`;
};
