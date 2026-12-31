/* Dibujo de gis: seis objetos y su nombre. La posición de cada palabra va con su dibujo. */
const LUGARES = [[100, 184], [330, 184], [555, 262], [100, 440], [330, 440], [555, 474]];

const dibujarPizarron = (palabras, codigo) => `
<svg viewBox="0 0 660 500" role="img" aria-label="Dibujo de gis: sol, pájaro, árbol, flor, casa y gato, con su nombre en otro idioma">
  <defs><filter id="polvo" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence baseFrequency=".9" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter></defs>
  <g class="trazo" filter="url(#polvo)">
    <circle cx="100" cy="84" r="34"/><path d="M100 32V14M100 136v16M48 84H30M152 84h18M63 47 50 34M137 47l13-13M63 121l-13 13M137 121l13 13"/>
    <path d="M268 78c20-30 54-30 66 0 10-22 38-32 62-22-22 6-24 22-30 38-10 24-50 30-74 10-10-8-18-16-24-26zM268 78l-20 4 16 12M318 118v20M336 118v20"/><circle cx="290" cy="76" r="3"/><path d="M322 88c14 12 30 8 40-6"/>
    <path d="M540 222c6-30 4-50 0-76M572 222c-6-30-4-50 0-76M526 224h60M540 160c-50 14-82-32-50-62-8-46 40-68 66-42 32-26 80 2 66 44 26 34-8 74-50 60M556 176v-40M556 160l18-18"/>
    <circle cx="100" cy="288" r="14"/><path d="M100 274c-22-34 22-34 0 0M114 288c34-22 34 22 0 0M100 302c22 34-22 34 0 0M86 288c-34 22-34-22 0 0M100 326v72M100 372c-28 4-36-10-40-24 24-2 36 8 40 24zM100 384c26 0 34-14 36-28-22 0-34 10-36 28z"/>
    <path d="M262 294v104h136V294M244 304l86-74 86 74M312 398v-54h36v54M278 316h22v24h-22zM360 316h22v24h-22zM372 264v-30h18v46"/>
    <path d="M528 330l-4-34 20 16h22l20-16-4 34c6 24-12 36-27 36s-33-12-27-36zM534 364c-22 26-20 62-12 70h66c8-8 10-44-12-70M588 432c40 6 46-34 26-46M549 334v3M563 334v3M552 348l4 4 4-4M520 344l-20-4M520 352l-20 4M590 344l20-4M590 352l20 4"/>
  </g>
  <g lang="${codigo}">${palabras.map((p, i) => `<text class="escribe" style="animation-delay:${i * 70}ms" x="${LUGARES[i][0]}" y="${LUGARES[i][1]}">${p}</text>`).join("")}</g>
</svg>`;
