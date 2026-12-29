/* Pierna o brazo con una articulación que gira. El arco naranja marca los grados. */
const dibujarMedida = (parte, grados, maximo) => {
  // Cada figura define su articulación, el ángulo de partida (0 = derecha, 90 = abajo) y el sentido del giro.
  const f = { rodilla: { x: 330, y: 250, inicio: 0, giro: 1 }, codo: { x: 250, y: 400, inicio: 90, giro: -1 }, hombro: { x: 250, y: 210, inicio: 90, giro: -1 } }[parte];
  const punto = (g, r) => { const a = ((f.inicio + f.giro * g) * Math.PI) / 180; return `${(f.x + Math.cos(a) * r).toFixed(1)} ${(f.y + Math.sin(a) * r).toFixed(1)}`; };
  const arco = (g, r) => `M${punto(0, r)}A${r} ${r} 0 ${g > 180 ? 1 : 0} ${f.giro > 0 ? 1 : 0} ${punto(g, r)}`;
  const rayas = Array.from({ length: maximo / 10 + 1 }, (_, i) => `<path d="M${punto(i * 10, i % 3 ? 232 : 222)}L${punto(i * 10, 248)}"/>`).join("");
  const girar = `rotate(${f.inicio + f.giro * grados} ${f.x} ${f.y})`, piel = "#c98962", ropa = "#1d1a5c";
  const cuerpo = {
    rodilla: [`<rect x="10" y="560" width="600" height="26" rx="13" fill="#a9b2f5"/><path d="M40 300h250v36H40zM70 336h30v224H70zM230 336h30v224h-30z" fill="#fff"/><path d="M30 96Q36 60 80 62 128 66 140 150L152 190H330a58 58 0 0 1 0 116H100Q30 306 30 236z" fill="${ropa}"/>`,
      `<path d="M330 204H380V296H330a46 46 0 0 1 0-92z" fill="${ropa}"/><path d="M370 212H520q24 0 24 20v34q0 20-24 20H370z" fill="${piel}"/><path d="M508 204h56q12 0 12 12v14q-4-90 30-90 26 0 26 40v92q0 30-30 30h-94z" fill="#fff"/>`],
    codo: [`<path d="M60 600V270q0-120 110-130h40q90 10 100 120v340z" fill="#fff"/><circle cx="190" cy="66" r="62" fill="${piel}"/><path d="M128 70a62 66 0 0 1 124-14q-40 10-70-6-20 30-54 20z" fill="${ropa}"/><path d="M200 210a50 50 0 0 1 100 0v90H200z" fill="#e3e6ff"/><path d="M210 290h80v110a40 40 0 0 1-80 0z" fill="${piel}"/>`,
      `<path d="M250 364H400q16 0 22 10h34q24 0 24 27t-24 27h-34q-6 8-22 8H250a36 36 0 0 1 0-72z" fill="${piel}"/>`],
    hombro: [`<path d="M80 600V270q0-120 100-130h40q90 10 90 120v340z" fill="#fff"/><circle cx="200" cy="66" r="62" fill="${piel}"/><path d="M138 70a62 66 0 0 1 124-14q-40 10-70-6-20 30-54 20z" fill="${ropa}"/>`,
      `<path d="M250 162h96v96h-96a48 48 0 0 1 0-96z" fill="#e3e6ff"/><path d="M346 174h70q24 4 30 14h14q22 0 22 22t-22 22h-14q-6 10-30 14h-70z" fill="${piel}"/>`],
  }[parte];
  return `<path d="M${f.x} ${f.y}L${punto(0, 248)}${arco(maximo, 248).replace(/^M[^A]*/, "")}z" fill="#ffffff66"/><g stroke="#1d1a5c" stroke-width="4" stroke-linecap="round">${rayas}</g>${cuerpo[0]}<g transform="${girar}">${cuerpo[1]}</g>
<path d="${arco(Math.max(grados, 1), 248)}" fill="none" stroke="#ff6b35" stroke-width="20" stroke-linecap="round"/><path d="M${f.x} ${f.y}L${punto(grados, 248)}" stroke="#ff6b35" stroke-width="5" stroke-dasharray="4 11" stroke-linecap="round"/><circle cx="${f.x}" cy="${f.y}" r="15" fill="#ff6b35" stroke="#fff" stroke-width="6"/>`;
};
