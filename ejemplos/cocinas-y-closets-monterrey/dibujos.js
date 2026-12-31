/* Módulos de cocina a escala: el piso está en y = 0 y todo crece hacia arriba.
   Cada módulo recibe el acabado [nombre, color, orilla]. */
const puerta = (x, y, w, h, a, lado) => `<rect x="${x + 3}" y="${y + 3}" width="${w - 6}" height="${h - 6}" fill="${a[1]}" stroke="${a[2]}" stroke-width="3"/><rect x="${x + 13}" y="${y + 13}" width="${w - 26}" height="${h - 26}" fill="none" stroke="${a[2]}" stroke-width="2" opacity=".6"/>${lado ? `<path d="M${lado > 0 ? x + w - 10 : x + 10} ${y + h * 0.4}v${h * 0.2}" stroke="#d9b25a" stroke-width="5" stroke-linecap="round"/>` : `<path d="M${x + w * 0.36} ${y + h / 2}h${w * 0.28}" stroke="#d9b25a" stroke-width="5" stroke-linecap="round"/>`}`;
const caja = (w, h, a) => `<rect y="${-h}" width="${w}" height="${h}" fill="${a[2]}"/>`;
const MODULOS = {
  alacena: { w: 150, dibujo: (a) => caja(150, 120, a) + puerta(0, -120, 75, 120, a, 1) + puerta(75, -120, 75, 120, a, -1) },
  gabinete: { w: 150, dibujo: (a) => caja(150, 140, a) + puerta(0, -140, 75, 128, a, 1) + puerta(75, -140, 75, 128, a, -1) },
  cajonera: { w: 130, dibujo: (a) => caja(130, 140, a) + [0, 1, 2].map((i) => puerta(0, -140 + i * 42.6, 130, 43, a, 0)).join("") },
  tarja: { w: 170, dibujo: (a) => caja(170, 140, a) + puerta(0, -140, 85, 128, a, 1) + puerta(85, -140, 85, 128, a, -1) },
  estufa: { w: 140, dibujo: () => `<rect x="4" y="-140" width="132" height="134" rx="5" fill="#dfe3e5"/><rect x="18" y="-98" width="104" height="70" rx="5" fill="#2b3033"/><path d="M26-106h88" stroke="#8a9296" stroke-width="6" stroke-linecap="round"/>${[28, 56, 84, 112].map((x) => `<circle cx="${x}" cy="-124" r="7" fill="#2b3033"/>`).join("")}` },
  torre: { w: 150, dibujo: (a) => caja(150, 366, a) + puerta(0, -366, 75, 96, a, 1) + puerta(75, -366, 75, 96, a, -1) + `<rect x="10" y="-264" width="130" height="74" rx="4" fill="#2b3033"/><rect x="20" y="-254" width="82" height="54" fill="#59646a"/><rect x="10" y="-182" width="130" height="86" rx="4" fill="#dfe3e5"/><rect x="24" y="-158" width="102" height="50" fill="#2b3033"/><path d="M30-168h90" stroke="#8a9296" stroke-width="6" stroke-linecap="round"/>` + puerta(0, -92, 150, 80, a, 0) },
};
const dibujoDe = (p) => {
  const m = MODULOS[p.id];
  if (!m) return "";
  const alto = p.id === "torre" ? 380 : 180;
  return `<svg viewBox="${m.w / 2 - 130} ${-alto + 0} 260 ${alto}" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${p.id === "alacena" ? `<g transform="translate(0 -36)">${m.dibujo(PUERTAS[0])}</g>` : m.dibujo(PUERTAS[0])}${p.id === "tarja" ? `<path d="M74-142v-10q0-16 14-16t14 16v5" fill="none" stroke="#8a9296" stroke-width="7" stroke-linecap="round"/>` : ""}</svg>`;
};
// Pared completa. "cuantos" dice cuántos módulos hay de cada tipo.
function dibujarCocina(cuantos, a, c) {
  const veces = (id) => Array(cuantos(id)).fill(id);
  const abajo = [...veces("gabinete"), ...veces("tarja"), ...veces("cajonera"), ...veces("estufa")];
  const arriba = veces("alacena"), torre = cuantos("torre");
  const largo = (ids) => ids.reduce((s, id) => s + MODULOS[id].w, 0);
  const W = Math.max(largo(abajo), largo(arriba)) + (torre ? 156 : 0), e = Math.min(1, 940 / Math.max(W, 1)), x0 = 610 - (W * e) / 2;
  const fila = (ids, y) => { let x = 0; return ids.map((id) => { const g = `<g transform="translate(${x} ${y})">${MODULOS[id].dibujo(a)}</g>`; x += MODULOS[id].w; return g; }).join(""); };
  let cubierta = "";
  if (cuantos("granito")) {
    let x = 0;
    for (const id of abajo) {
      const w = MODULOS[id].w;
      if (id !== "estufa") {
        cubierta += `<path d="M${x - 4}-158h${w + 8}v18h${-w - 8}z" fill="${c[1]}"/>${Array.from({ length: 12 }, (_, i) => `<circle cx="${x + 6 + (i * 41) % (w - 8)}" cy="${-154 + (i * 5) % 11}" r="1.800" fill="${c[2]}"/>`).join("")}<path d="M${x}-176h${w}v18h${-w}z" fill="${c[1]}" opacity=".8"/>`;
      }
      x += w;
    }
  }
  let extras = "", x = 0;
  for (const id of abajo) {
    if (id === "tarja") extras += `<path d="M${x + 85}-158v-40q0-22 22-22t22 22v8" fill="none" stroke="#8a9296" stroke-width="9" stroke-linecap="round"/>`;
    if (id === "estufa") extras += `<path d="M${x + 8}-142h124" stroke="#2b3033" stroke-width="7"/><path d="M${x + 24}-146h54v-34h-54zM${x + 78}-172h26" fill="#c4501f" stroke="#c4501f" stroke-width="5" stroke-linecap="round"/><path d="M${x + 20}-184h62" stroke="#8f3510" stroke-width="7" stroke-linecap="round"/>`;
    x += MODULOS[id].w;
  }
  const azulejo = Array.from({ length: 41 }, (_, i) => `M${-190 + i * 40} 156v122`).join("") + "M-900 197h3000M-900 238h3000";
  return `<path d="M-900 156h3000v122H-900z" fill="#e2ebe6"/><path d="${azulejo}" stroke="#c9d8cf" stroke-width="3"/>
    <path d="M-900 410h3000v40H-900z" fill="#a98463"/><path d="M-900 410h3000v7H-900z" fill="#8b6a4c"/>
    <g transform="translate(${x0.toFixed(1)} 410) scale(${e.toFixed(3)})">${fila(abajo, 0)}${cubierta}${extras}${fila(arriba, -246)}${torre ? `<g transform="translate(${W - 150} 0)">${MODULOS.torre.dibujo(a)}</g>` : ""}</g>`;
}
