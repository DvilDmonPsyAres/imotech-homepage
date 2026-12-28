/* Una bandera de papel picado por letra. La letra y los calados dejan ver el fondo. */
const dibujarPapel = (palabra) => {
  const colores = ["#ffd23f", "#4fd1c5", "#ff8a3d", "#ffffff", "#9be15d", "#7cc4ff", "#ffb3d1"];
  const FONDO = "#b80f5a";
  const letras = [...palabra], espacio = letras.indexOf(" ");
  const total = letras.length * 150 + 20 - (espacio < 0 ? 0 : 95); // el espacio ocupa menos que una bandera
  const flor = (x, y) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map((g) => `<ellipse cy="-8" rx="4.500" ry="7" transform="rotate(${g})"/>`).join("")}</g>`;
  const bandera = (l, i) => {
    if (l === " ") return "";
    const x = 12 + i * 150 - (espacio >= 0 && i > espacio ? 95 : 0), caida = Math.sin((i + 0.5) / letras.length * Math.PI) * 24;
    const fleco = Array.from({ length: 6 }, (_, k) => `a11.500 15 0 0 1-23 0`).join("");
    const rombos = [18, 42.500, 95.500, 120].map((p) => `<path d="M${p} 196l7 10-7 10-7-10z"/>`).join("");
    return `<g transform="translate(${x} ${22 + caida})"><g class="bandera" style="animation-delay:${i * 0.05}s"><path d="M0 0H138V226${fleco}z" fill="${colores[i % colores.length]}"/><g fill="${FONDO}">${flor(24, 28)}${flor(69, 24)}${flor(114, 28)}${rombos}<circle cx="69" cy="206" r="10"/><path d="M10 60v104M128 60v104" stroke="${FONDO}" stroke-width="4" stroke-dasharray="9 9"/><text x="69" y="160" text-anchor="middle" font-family="Chango, Arial Black, sans-serif" font-size="112" textLength="100" lengthAdjust="spacingAndGlyphs">${l}</text></g></g></g>`;
  };
  return `<svg viewBox="0 0 ${total} 296" role="img" aria-label="${palabra} en papel picado"><path d="M0 14Q${total / 2} 66 ${total} 14" fill="none" stroke="#fff" stroke-width="4"/>${letras.map(bandera).join("")}</svg>`;
};
