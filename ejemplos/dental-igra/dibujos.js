/* Hilo dental de un solo trazo: sale de la cajita, forma una figura y sigue. */
const dibujarHilo = (figura) => {
  const trazo = {
    agendar: "M268 214C360 330 440 330 520 296 560 278 560 250 560 200V104Q560 80 584 80H816Q840 80 840 104V250Q840 274 816 274H584Q560 274 560 250V136H840M620 58V102M780 58V102M640 206L686 240 768 168C830 120 880 330 980 300 1080 270 1120 180 1460 210",
    mover: "M268 214C360 330 470 340 560 262 590 236 578 200 590 172 614 96 700 60 772 96L820 128M824 74L822 130 764 134M822 178C806 250 720 300 636 262L590 226M584 280L588 224 646 220C760 214 860 330 980 300 1080 270 1120 180 1460 210",
    duda: "M268 214C360 330 440 330 540 300L584 262C540 230 536 120 620 84 720 50 860 70 868 164 872 250 760 290 650 276L584 300M656 148C656 100 744 96 744 146 744 180 702 176 702 210M702 236V240C780 250 880 330 980 300 1080 270 1120 180 1460 210",
  }[figura];
  return `<svg viewBox="0 0 1440 350" aria-hidden="true"><path class="hebra" pathLength="100" d="${trazo}" fill="none" stroke="#7ff0c5" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
<g transform="rotate(-9 190 190)"><path d="M112 96h136q26 0 26 26v124q0 44-44 44H130q-44 0-44-44V122q0-26 26-26z" fill="#fff"/><path d="M112 96h136q26 0 26 26v24H86v-24q0-26 26-26z" fill="#ff7a6b"/><circle cx="180" cy="216" r="42" fill="#dfe6fb"/><circle cx="180" cy="216" r="26" fill="none" stroke="#7ff0c5" stroke-width="12"/><path d="M238 110h26v22h-26z" fill="#b8402f"/></g></svg>`;
};
