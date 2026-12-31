/* Mechones: "tonos" de raíz a puntas, "onda" es cuánto se mueve y "largo" hasta dónde llega. */
const MECHONES = {
  corte: { tonos: ["#4a2a1a", "#6b3f27"], onda: 2, largo: 210, recto: true },
  tinte: { tonos: ["#a63a17", "#cf5a24"], onda: 7, largo: 290 },
  mechas: { tonos: ["#5a3320", "#74452b"], luces: "#e3b368", onda: 5, largo: 300 },
  balayage: { tonos: ["#3b2116", "#e2ac5f"], onda: 10, largo: 310 },
  keratina: { tonos: ["#1c1517", "#33262b"], onda: 0, largo: 318, recto: true, brillo: true },
  ondas: { tonos: ["#7b4423", "#a86434"], onda: 21, largo: 300 },
  trenza: { tonos: ["#8f5a2c", "#c08a47"], trenza: true, largo: 296 },
  hidratar: { tonos: ["#5b1f1c", "#8c2f28"], onda: 8, largo: 304, brillo: true },
};
function dibujoDe(p) {
  const m = MECHONES[p.id];
  if (!m) return "";
  const id = `tono-${p.id}`;
  const color = `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="${m.largo}"><stop offset=".25" stop-color="${m.tonos[0]}"/><stop offset="1" stop-color="${m.tonos[1]}"/></linearGradient>`;
  const broche = `<path d="M60 0v16" stroke="#17402d" stroke-width="5"/><rect x="26" y="14" width="68" height="26" rx="5" fill="#d8a24a"/><path d="M34 27h52" stroke="#9c6d22" stroke-width="3"/>`;
  let pelo = "";
  if (m.trenza) {
    // Gajos inclinados que se enciman a un lado y a otro, cada vez más angostos.
    for (let y = 50, i = 0; y < m.largo - 36; y += 17, i++) {
      const s = i % 2 ? -1 : 1, e = 1 - i * 0.022;
      pelo += `<g transform="translate(${(60 + s * 12 * e).toFixed(1)} ${y}) rotate(${-42 * s}) scale(${e.toFixed(2)})"><ellipse rx="25" ry="14" fill="${m.tonos[i % 2]}" stroke="#6a3f1b" stroke-width="2"/><path d="M-17 -3q17-7 34 0M-16 5q16-5 32 0" fill="none" stroke="#6a3f1b" stroke-width="1.5" opacity=".55"/></g>`;
    }
    pelo += `<path d="M48 ${m.largo - 32}h24v9H48z" fill="#17402d"/><path d="M50 ${m.largo - 22}q-8 24-2 34 12-6 12-34M70 ${m.largo - 22}q8 24 2 34-12-6-12-34" fill="url(#${id})"/>`;
  } else {
    const hebras = 15;
    for (let i = 0; i < hebras; i++) {
      const t = i / (hebras - 1) - 0.5;
      const fin = m.largo - (m.recto ? 0 : Math.abs(t) * 58 + (i % 3) * 7);
      let d = `M${(60 + t * 58).toFixed(1)} 38`;
      for (let y = 46; y <= fin; y += 8) {
        const k = (y - 38) / (m.largo - 38);
        const ancho = m.recto ? 62 : 62 + Math.sin(k * Math.PI) * 14 - k * k * 40;
        d += `L${(60 + t * ancho + Math.sin(y / 23 + t * 0.8) * m.onda * Math.min(1, k * 2)).toFixed(1)} ${y}`;
      }
      const tono = m.luces && i % 4 === 1 ? m.luces : `url(#${id})`;
      pelo += `<path d="${d}" fill="none" stroke="${tono}" stroke-width="6.5" stroke-linecap="${m.recto ? "butt" : "round"}" stroke-linejoin="round"/>`;
      if (i % 3 === 0) pelo += `<path d="${d}" fill="none" stroke="#00000030" stroke-width="1.5"/>`;
    }
    if (m.brillo) pelo += `<path d="M36 112q24 14 48 0M36 124q24 14 48 0" fill="none" stroke="#ffffff70" stroke-width="5" stroke-linecap="round"/>`;
  }
  return `<svg viewBox="0 0 120 330" aria-hidden="true"><defs>${color}</defs>${pelo}${broche}</svg>`;
}
