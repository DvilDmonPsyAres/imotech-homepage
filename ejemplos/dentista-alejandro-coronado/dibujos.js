/* Ilustraciones de la página. No hace falta editarlas. */

/* Portada: una muela sobre su cojín, justo cuando recibe la corona. */
const dibujarCoronacion = () => {
  const rayos = Array.from({ length: 13 }, (_, i) => {
    const a = ((-180 + i * 15) * Math.PI) / 180, d = 0.045, r = 700, cx = 380, cy = 330;
    const p = (ang) => `${(cx + r * Math.cos(ang)).toFixed(1)} ${(cy + r * Math.sin(ang)).toFixed(1)}`;
    return `<path d="M${cx} ${cy}L${p(a - d)}L${p(a + d)}z"/>`;
  }).join("");

  const MUELA = "M380 246C352 214 304 198 264 212 206 232 176 292 184 358 190 412 214 446 226 496 240 556 236 612 260 668 272 696 302 694 310 664 322 616 334 566 380 562 426 566 438 616 450 664 458 694 488 696 500 668 524 612 520 556 534 496 546 446 570 412 576 358 584 292 554 232 496 212 456 198 408 214 380 246z";
  const bola = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#oro-bola)"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.35}" r="${r * 0.26}" fill="#fffbe6"/>`;
  const perla = (x, y) => `<circle cx="${x}" cy="${y}" r="8.500" fill="#fff"/><path d="M${x - 8} ${y + 2}a8.500 8.500 0 0 0 16 0q-8 6-16 0z" fill="#b9c4da"/>`;

  const borla = (x, y, g) => `<g transform="translate(${x} ${y}) rotate(${g})"><path d="M-15 18C-19 38-22 54-24 72H24C22 54 19 38 15 18z" fill="url(#oro)"/><path d="M-12 34-14 72M-2 34-3 72M8 34 10 72" stroke="#a95e06" stroke-width="3"/><circle cy="8" r="17" fill="url(#oro-bola)"/></g>`;

  return `<svg viewBox="0 -70 760 864" role="img" aria-label="Ilustración: una muela sobre un cojín recibe una corona dorada">
  <defs>
    <clipPath id="nicho"><path d="M76 794V320a304 372 0 0 1 608 0v474z"/></clipPath>
    <clipPath id="en-muela"><path d="${MUELA}"/></clipPath>
    <radialGradient id="esmalte" cx=".34" cy=".26" r=".82"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#eef2fb"/><stop offset=".75" stop-color="#c9d4ea"/><stop offset="1" stop-color="#93a3c5"/></radialGradient>
    <linearGradient id="raiz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7ecd2" stop-opacity="0"/><stop offset=".35" stop-color="#f4e4bf"/><stop offset="1" stop-color="#dcc08a"/></linearGradient>
    <linearGradient id="oro" x1="0" x2="1"><stop offset="0" stop-color="#d98a10"/><stop offset=".2" stop-color="#ffd75a"/><stop offset=".36" stop-color="#fff3b8"/><stop offset=".55" stop-color="#ffc62e"/><stop offset=".82" stop-color="#e39312"/><stop offset="1" stop-color="#a95e06"/></linearGradient>
    <linearGradient id="oro-dentro" x1="0" x2="1"><stop offset="0" stop-color="#8a4a05"/><stop offset=".6" stop-color="#c47a0c"/><stop offset="1" stop-color="#e8a21c"/></linearGradient>
    <radialGradient id="oro-bola" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffeb9c"/><stop offset=".5" stop-color="#ffc62e"/><stop offset="1" stop-color="#b86a08"/></radialGradient>
    <linearGradient id="cojin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d86c9"/><stop offset=".42" stop-color="#435a9c"/><stop offset="1" stop-color="#25345f"/></linearGradient>
    <linearGradient id="acero" x1="0" x2="1"><stop offset="0" stop-color="#8b99b6"/><stop offset=".4" stop-color="#fff"/><stop offset="1" stop-color="#97a5c1"/></linearGradient>
  </defs>
  <g clip-path="url(#nicho)"><path d="M0-70h760v864H0z" fill="#1d2433"/><g fill="#29334a">${rayos}</g></g>

  <g id="cojin-real">
    ${borla(66, 706, 14)}${borla(694, 706, -14)}
    <path d="M58 700C40 668 62 640 104 650 200 612 560 612 656 650 698 640 720 668 702 700 716 736 694 762 652 750 556 776 204 776 108 750 66 762 44 736 58 700z" fill="url(#cojin)"/>
    <path d="M60 700C200 742 560 742 700 700" fill="none" stroke="#a95e06" stroke-width="15" stroke-linecap="round"/>
    <path d="M60 698C200 740 560 740 700 698" fill="none" stroke="#ffcf3f" stroke-width="12" stroke-linecap="round"/>
    <path d="M60 698C200 740 560 740 700 698" fill="none" stroke="#fff3b8" stroke-width="5" stroke-dasharray="3 13"/>
    <path d="M120 662C160 648 196 641 232 638M528 638C568 641 604 648 640 662" stroke="#a9bbea" stroke-width="7" stroke-linecap="round" fill="none" opacity=".75"/>
    <path d="M112 678C150 676 190 680 214 690M648 678C610 676 570 680 546 690" stroke="#22315c" stroke-width="7" stroke-linecap="round" fill="none" opacity=".7"/>
    <path d="M214 672C252 640 508 640 546 672 516 704 244 704 214 672z" fill="#1a2649" opacity=".75"/>
  </g>

  <path d="M340 520C336 580 352 640 380 662 408 640 424 580 420 520z" fill="#c8a866"/>
  <path d="${MUELA}" fill="url(#esmalte)"/>
  <g clip-path="url(#en-muela)">
    <path d="M170 470C250 520 320 486 380 512 440 486 510 520 590 470V710H170z" fill="url(#raiz)"/>
    <path d="M206 466C262 512 322 482 380 508 438 482 498 512 554 466" fill="none" stroke="#fff" stroke-width="7" opacity=".85"/>
    <path d="M556 226C592 300 560 400 530 470 500 540 524 610 486 700H620V200z" fill="#7f90b5" opacity=".34"/>
    <path d="M300 700C318 640 326 572 380 562 352 590 340 640 326 700z" fill="#a98444" opacity=".5"/>
    <path d="M368 246C376 300 378 340 380 396 386 340 392 300 398 246z" fill="#92a2c6" opacity=".6"/>
    <path d="M170 190H590V262C520 322 260 326 170 270z" fill="#5a6b92" opacity=".38"/>
  </g>
  <path d="M222 318C214 366 226 402 244 438" fill="none" stroke="#fff" stroke-width="22" stroke-linecap="round"/>
  <circle cx="256" cy="476" r="9" fill="#fff"/>

  <g class="baja"><g transform="translate(380 262) rotate(-7)">
    <path d="M-160-62-168-172-112-116-66-200-6-128 50-204 104-118 162-178 160-62z" fill="url(#oro-dentro)"/>
    ${bola(-168, -180, 11)}${bola(-66, -210, 13)}${bola(50, -214, 13)}${bola(162, -186, 11)}
    <path d="M-160-58C-150-96 150-96 160-58 150-20 -150-20 -160-58z" fill="#6e3903"/>
    <path d="M-164-14C-168-60-184-110-206-150L-140-88-108-164-54-68 0-168 54-68 108-164 140-88 206-150C184-110 168-60 164-14 110 34-110 34-164-14z" fill="url(#oro)"/>
    <path d="M-206-150-140-88-108-164-54-68 0-168 54-68 108-164 140-88 206-150" fill="none" stroke="#fff6cc" stroke-width="5" stroke-linejoin="round"/>
    <path d="M-164-14C-110 34 110 34 164-14L171-52C112-2-112-2-171-52z" fill="#f7b526"/>
    <path d="M-164-14C-110 34 110 34 164-14L166-24C110 24-110 24-166-24z" fill="#a95e06" opacity=".65"/>
    <path d="M-171-52C-112-2 112-2 171-52" fill="none" stroke="#fff6cc" stroke-width="5"/>
    <path d="M0-36 20-12 0 12-20-12z" fill="#1d2433"/><path d="M0-36 20-12H-20z" fill="#4c5f8c"/><path d="M0-36 8-12H-8z" fill="#8fa3d0"/>
    ${perla(-52, -10)}${perla(52, -10)}${perla(-100, -20)}${perla(100, -20)}${perla(-142, -34)}${perla(142, -34)}
    ${bola(-208, -158, 15)}${bola(-108, -174, 15)}${bola(108, -174, 15)}${bola(208, -158, 15)}
  </g></g>
  <g clip-path="url(#nicho)"><g class="baja"><g transform="translate(380 262) rotate(-7)">
    <g transform="translate(0 -182) rotate(28)">
      <path d="M-15 8C-20-24-40-90-42-190L-20-330H-4L-22-190C-18-100-8-40-3 6z" fill="url(#acero)"/>
      <path d="M15 8C20-24 40-90 42-190L20-330H4L22-190C18-100 8-40 3 6z" fill="url(#acero)"/>
      <path d="M-38-150h18M-38-166h18M-39-182h18M20-150h18M20-166h18M21-182h18" stroke="#6a7a9c" stroke-width="4"/>
    </g>
    ${bola(0, -178, 17)}
  </g></g></g>
</svg>`;
};

/* Tratamientos: la misma muela; lo amarillo señala dónde actúa cada uno. */
const dibujarMuela = (tipo) => {
  const M = "M48 24C40 15 27 12 18 17 7 23 4 37 7 50 9 61 14 67 16 78 19 90 18 100 23 110 26 116 32 115 34 109 37 98 39 88 48 87 57 88 59 98 62 109 64 115 70 116 73 110 78 100 77 90 80 78 82 67 87 61 89 50 92 37 89 23 78 17 69 12 56 15 48 24z";
  const base = `<path d="${M}" fill="#e6ebf5"/><path d="M80 18C86 40 76 60 72 76 69 92 72 104 67 114 72 114 73 110 73 110 78 100 77 90 80 78 82 67 87 61 89 50 92 37 89 23 80 18z" fill="#c2cce0"/><path d="M16 34C14 42 15 50 19 58" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>`;
  const contorno = `<path d="${M}" fill="none" stroke="#1d2433" stroke-width="3" stroke-linejoin="round"/>`;
  const detalle = {
    limpieza: '<path d="M70 30q3 13 16 16-13 3-16 16-3-13-16-16 13-3 16-16zM38 52q2 8 10 10-8 2-10 10-2-8-10-10 8-2 10-10z" fill="#ffcf3f" stroke="#1d2433" stroke-width="2.500" stroke-linejoin="round"/>',
    resina: '<path d="M48 24C54 17 62 14 70 15 72 26 66 38 56 40 46 42 34 36 32 14 38 15 44 19 48 24z" fill="#ffcf3f" stroke="#1d2433" stroke-width="2.500" stroke-linejoin="round"/>',
    corona: '<path d="M48 24C40 15 27 12 18 17 7 23 4 37 7 50 8 54 9 58 11 61 24 54 36 66 48 60 60 66 72 54 85 61 87 58 88 54 89 50 92 37 89 23 78 17 69 12 56 15 48 24z" fill="#ffcf3f" stroke="#1d2433" stroke-width="2.500"/><path d="M17 30C15 36 15 42 17 48" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>',
    endodoncia: '<path d="M32 38C40 32 56 32 64 38 68 46 66 56 66 66 66 82 70 94 68 107 62 92 60 76 48 74 36 76 34 92 28 107 26 94 30 82 30 66 30 56 28 46 32 38z" fill="#ffcf3f" stroke="#1d2433" stroke-width="2.500" stroke-linejoin="round"/>',
    ortodoncia: '<path d="M-2 48C20 54 76 54 98 48" stroke="#1d2433" stroke-width="3.500" fill="none"/><rect x="33" y="37" width="30" height="28" rx="5" fill="#ffcf3f" stroke="#1d2433" stroke-width="2.500"/><path d="M33 51H63M48 37V65" stroke="#1d2433" stroke-width="2.500"/>',
    extraccion: '',
  }[tipo];
  if (tipo === "extraccion")
    return `<svg viewBox="-6 0 108 128" aria-hidden="true"><path d="M-4 90C-2 76 14 78 18 92 22 110 30 120 38 113 44 106 52 106 58 113 66 120 74 110 78 92 82 78 98 76 100 90V120Q100 126 94 126H2Q-4 126-4 120z" fill="#ffcf3f" stroke="#1d2433" stroke-width="2.500"/><g transform="translate(9 -4) scale(.81)">${base}${contorno}</g></svg>`;
  return `<svg viewBox="-6 0 108 128" aria-hidden="true">${base}${contorno}${detalle}</svg>`;
};
