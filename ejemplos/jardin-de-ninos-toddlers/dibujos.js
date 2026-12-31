/* Doce bloques. Cada uno se dibuja centrado en 0,0 y cada figura dice dónde va: [x, y, giro, tamaño]. */
const PIEZAS = {
  plancha: `<rect x="-120" y="-30" width="240" height="60" fill="#ffb8d2"/>`,
  azul: `<rect x="-60" y="-60" width="120" height="120" fill="#1f3fc4"/><rect x="-24" y="-24" width="48" height="48" rx="24" fill="#ffffff"/>`,
  amarillo: `<rect x="-60" y="-60" width="120" height="120" fill="#ffd93d"/><path d="M-26-6h52v32h-52z" fill="#ff9a3d"/>`,
  poste: `<rect x="-30" y="-60" width="60" height="120" fill="#ffffff"/><path d="M-14 60V10a14 14 0 0 1 28 0v50z" fill="#1a1c56"/>`,
  domo: `<path d="M-60 30a60 60 0 0 1 120 0z" fill="#0b8a62"/>`,
  techo: `<path d="M-60 40 0-40 60 40z" fill="#d42f5b"/>`,
  blanco: `<rect x="-30" y="-30" width="60" height="60" fill="#ffffff"/>`,
  verde: `<rect x="-30" y="-30" width="60" height="60" fill="#0b8a62"/>`,
  punta1: `<path d="M-30 30 0-30 30 30z" fill="#1f3fc4"/>`,
  punta2: `<path d="M-30 30 0-30 30 30z" fill="#1f3fc4"/>`,
  rueda1: `<circle r="35" fill="#1a1c56"/><circle r="12" fill="#ffd93d"/>`,
  rueda2: `<circle r="35" fill="#1a1c56"/><circle r="12" fill="#ffd93d"/>`,
};

const FIGURAS = {
  castillo: { azul: [130, 440], poste: [220, 440], amarillo: [310, 440], plancha: [220, 350], blanco: [130, 290], domo: [220, 290], verde: [310, 290], punta1: [130, 230], punta2: [310, 230], techo: [500, 460], rueda1: [500, 385], rueda2: [410, 465] },
  tren: { rueda1: [150, 465], rueda2: [290, 465], plancha: [220, 400], azul: [160, 310], techo: [160, 210], poste: [280, 340, 90], blanco: [310, 280], punta1: [310, 220, 180], punta2: [70, 470], amarillo: [500, 440], domo: [500, 350], verde: [385, 440, 0, .8] },
  movil: { plancha: [320, 50, 0, 1.9], rueda1: [120, 200], blanco: [120, 330, 12], azul: [225, 265, 45, .7], punta1: [225, 415], techo: [320, 180], poste: [320, 330, 0, .9], amarillo: [420, 265, 45, .7], punta2: [420, 415], rueda2: [525, 200], verde: [525, 330, -12], domo: [320, 452, 0, .8] },
};
/* Cuánto se agranda cada figura desde el piso, y cuánto se recorre a la izquierda. */
const AUMENTO = { castillo: [1.22, 52], tren: [1.2, 30], movil: [1, 0] };
const HILOS = [[120, 330], [225, 400], [320, 440], [420, 400], [525, 330]];

const dibujarBloques = () => `
<svg viewBox="0 0 640 500" role="img" aria-label="Bloques de colores">
  <g class="hilos">${HILOS.map(([x, y]) => `<path d="M${x} 60V${y}"/>`).join("")}</g>
  ${Object.entries(PIEZAS).map(([n, d]) => `<g class="pieza" data-pieza="${n}">${d}</g>`).join("")}
</svg>`;

const acomodar = (svg, figura) => {
  for (const p of svg.querySelectorAll(".pieza")) {
    const [x, y, giro = 0, t = 1] = FIGURAS[figura][p.dataset.pieza];
    const [z, izq] = AUMENTO[figura];
    p.style.transform = `translate(${(x - izq) * z}px, ${500 - (500 - y) * z}px) rotate(${giro}deg) scale(${t * z})`;
  }
  svg.querySelector(".hilos").classList.toggle("puestos", figura === "movil");
  svg.setAttribute("aria-label", `Bloques de colores que forman un ${figura === "movil" ? "móvil de cuna" : figura}`);
};
