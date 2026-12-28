/* Huella de un pie en cuatro zonas que se tocan. */
const dibujarHuella = (zonas) => {
  const formas = [
    `<ellipse cx="112" cy="70" rx="37" ry="47"/><ellipse cx="186" cy="52" rx="23" ry="31"/><ellipse cx="237" cy="68" rx="20" ry="27"/><ellipse cx="279" cy="98" rx="18" ry="24"/><ellipse cx="312" cy="138" rx="16" ry="21"/>`,
    `<path d="M76 196C80 138 150 116 214 128 286 142 330 186 318 246 314 268 306 284 298 296L92 290C78 264 72 230 76 196z"/>`,
    `<path d="M96 302L292 308C278 346 272 378 274 412L166 420C156 376 116 350 96 302z"/>`,
    `<path d="M168 432L276 424C284 458 290 480 282 512 272 552 178 556 164 514 156 484 170 460 168 432z"/>`,
  ];
  return `<svg viewBox="50 0 300 560" role="group" aria-label="Zonas del pie">${zonas.slice(0, 4).map((z, i) => `<g class="parte" role="button" tabindex="0" aria-pressed="false" aria-label="${z.nombre}"><g class="piel">${formas[i]}</g></g>`).join("")}</svg>`;
};
const OLAS = `<svg viewBox="0 0 1200 150" preserveAspectRatio="none" aria-hidden="true"><path d="M0 62C160 6 300 96 470 52S800 4 960 56 1130 84 1200 44V240H0z" fill="#fff"/><path d="M0 80C160 26 300 114 470 70S800 24 960 74 1130 100 1200 62V240H0z" fill="#59c3c3"/><path d="M0 118C200 76 340 142 560 112S900 82 1200 116V240H0z" fill="#0a6c7d"/></svg>`;
