/* Cada objeto se dibuja en un cuadro de 200 x 180, apoyado en la orilla de abajo.
   Se usa en la ficha del catálogo y, con otra escala, sobre la mesa. */
const flor = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><path d="M${x - r * 0.5} ${y}a${r * 0.5} ${r * 0.5} 0 1 1 ${r * 0.8} ${r * 0.35}" fill="none" stroke="#b01645" stroke-width="2.5" stroke-linecap="round"/>`;
const vela = (x, y) => `<rect x="${x - 6}" y="${y}" width="12" height="44" fill="#fff"/><path d="M${x} ${y - 24}q10 13 0 22-10-9 0-22z" fill="#ffc64a"/>`;
const OBJETOS = {
  salon: `<path d="M100 0v34M100 34L52 76M100 34l48 42" stroke="#8a6a1f" stroke-width="5" fill="none"/><path d="M40 76h120q-8 44-60 44T40 76z" fill="#d9a93a"/><path d="M52 118l6 20 6-20zM84 124l6 24 6-24zM106 124l6 24 6-24zM136 118l6 20 6-20z" fill="#a9d4e6"/><path d="M58 74q8-18 0-26-8 8 0 26zM100 74q8-18 0-26-8 8 0 26zM142 74q8-18 0-26-8 8 0 26z" fill="#ffc64a"/>`,
  mantel: `<ellipse cx="100" cy="62" rx="84" ry="16" fill="#fff"/><path d="M16 62q84 32 168 0l8 104q-14 14-28 2-16 14-32 2-16 14-32 2-16 14-32 2-16 12-32-2-14 10-28-6z" fill="#fff"/><path d="M50 82l-8 82M84 88l-3 80M118 88l4 80M152 82l9 82" stroke="#cfcfd8" stroke-width="3"/><path d="M16 62q84 32 168 0" fill="none" stroke="#cfcfd8" stroke-width="3"/>`,
  flores: `<path d="M76 128h48l-8 52H84z" fill="#7fb7ad"/><path d="M60 118q-22-20-30-6 8 18 30 14zM140 118q22-20 30-6-8 18-30 14z" fill="#3f7a4f"/>${flor(66, 104, 24, "#ff8fa8")}${flor(134, 104, 24, "#ffd0db")}${flor(100, 74, 28, "#f2607f")}${flor(100, 114, 24, "#fff")}`,
  velas: `<path d="M100 180V88M52 88q0 40 48 40t48-40" fill="none" stroke="#d9a93a" stroke-width="8"/><path d="M70 180h60l-14-14H84z" fill="#d9a93a"/>${vela(52, 46)}${vela(100, 42)}${vela(148, 46)}`,
  platillos: `<path d="M18 160h132q-10 20-30 20H48q-20 0-30-20z" fill="#e9e9ef"/><path d="M42 160q4-34 42-34t42 34z" fill="#c8733a"/><path d="M60 136q10-14 24-12M88 128q14 0 22 14" stroke="#8c4619" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="44" cy="150" r="10" fill="#4f9a54"/><circle cx="124" cy="152" r="8" fill="#e23d3d"/><path d="M160 108h28q2 34-14 36-16-2-14-36z" fill="#e23d3d" opacity=".85"/><path d="M174 144v32M160 178h28" stroke="#b9b9c4" stroke-width="5" stroke-linecap="round"/>`,
  pastel: `<path d="M30 126h140v46H30z" fill="#fff"/><path d="M52 82h96v44H52z" fill="#ffd0db"/><path d="M72 42h56v40H72z" fill="#fff"/><path d="M30 126h140v10q-10 14-20 0-10 14-20 0-10 14-20 0-10 14-20 0-10 14-20 0-10 14-20 0-10 14-20 0zM72 42h56v8q-9 12-19 0-9 12-18 0-10 12-19 0z" fill="#f2607f"/>${flor(100, 28, 16, "#ff8fa8")}<path d="M16 172h168v8H16z" fill="#d9a93a"/>`,
  dulces: `<path d="M22 100h62v80H22zM112 74h66v106h-66z" fill="#cfe6ee"/><path d="M18 88h70v14H18zM108 62h74v14h-74z" fill="#d9a93a"/><path d="M26 130h54v46H26zM116 112h58v64h-58z" fill="#fff" opacity=".6"/>${[[36, 166, "#f2607f"], [54, 166, "#ffc64a"], [70, 164, "#5fa8d3"], [44, 150, "#5fa8d3"], [62, 148, "#f2607f"], [36, 138, "#ffc64a"], [128, 166, "#ffc64a"], [146, 166, "#f2607f"], [164, 166, "#5fa8d3"], [136, 148, "#5fa8d3"], [156, 148, "#ffc64a"], [128, 130, "#f2607f"], [148, 130, "#ffc64a"], [166, 132, "#f2607f"]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="9" fill="${c}"/>`).join("")}`,
  musica: `<path d="M24 30h64v150H24zM112 30h64v150h-64z" fill="#2b2b31"/>${[56, 144].map((x) => `<circle cx="${x}" cy="66" r="16" fill="#6b6b76"/><circle cx="${x}" cy="128" r="26" fill="#6b6b76"/><circle cx="${x}" cy="128" r="10" fill="#f5b5c4"/>`).join("")}`,
};
// Arco de globos: "ancho" y "alto" del arco, apoyado en y.
const arco = (cx, y, ancho, alto, r, cuantos) => Array.from({ length: cuantos }, (_, i) => {
  const a = Math.PI * (i / (cuantos - 1));
  const c = ["#f2607f", "#fff", "#ffd0db", "#d9a93a"][i % 4];
  return `<circle cx="${(cx - Math.cos(a) * ancho + (i % 2 ? r * 0.35 : -r * 0.35)).toFixed(1)}" cy="${(y - Math.sin(a) * alto + (i % 3 - 1) * r * 0.3).toFixed(1)}" r="${(r * (0.85 + (i % 3) * 0.14)).toFixed(1)}" fill="${c}"/>`;
}).join("");
const dibujoDe = (p) => `<svg viewBox="-14 -14 228 194" aria-hidden="true">${p.id === "globos" ? arco(100, 172, 76, 140, 17, 17) : OBJETOS[p.id]}</svg>`;

// Dónde va cada objeto sobre la mesa: [x, y de la base, escala]
const LUGARES = {
  flores: [[600, 268, 1.05], [345, 268, 0.6], [855, 268, 0.6]],
  velas: [[450, 268, 0.95], [750, 268, 0.95]],
  platillos: [[285, 272, 0.62], [905, 272, 0.62]],
  pastel: [[1010, 268, 0.95]],
  dulces: [[180, 268, 0.72]],
  musica: [[60, 420, 0.95], [1140, 420, 0.95]],
};
// "tiene" devuelve cuántos hay de cada cosa (0 si no se eligió).
function dibujarMesa(tiene, ultimo) {
  const nuevo = (id) => (id === ultimo ? ' class="llega"' : "");
  const poner = (id) => !tiene(id) ? "" : `<g${nuevo(id)}>${LUGARES[id].slice(0, id === "musica" ? 2 : tiene(id)).map(([x, y, e]) => `<g transform="translate(${x - 100 * e} ${y - 180 * e}) scale(${e})">${OBJETOS[id]}</g>`).join("")}</g>`;
  const ondas = "q-32.75 16-65.5 0".repeat(16);
  const pliegues = Array.from({ length: 15 }, (_, i) => `M${152 + i * 64} 284l${((i - 7) * 1.6).toFixed(1)} 126`).join("");
  return `<path d="M-900 420h3000v20H-900z" fill="#2a2a2e"/>
    ${tiene("globos") ? `<g${nuevo("globos")}>${arco(600, 396, 520, 356, 25, 33)}</g>` : ""}
    ${tiene("salon") ? `<g${nuevo("salon")}><g transform="translate(510 -6) scale(.9)">${OBJETOS.salon}</g></g>` : ""}
    ${poner("musica")}
    ${tiene("mantel") ? "" : `<path d="M150 284h26v136h-26zM1024 284h26v136h-26z" fill="#8c5a33"/>`}<path d="M104 262h992v24H104z" fill="#a86e40"/>
    ${tiene("mantel") ? `<g${nuevo("mantel")}><path d="M96 256h1008l20 156${ondas}z" fill="#fff"/><path d="${pliegues}" stroke="#d2d2dc" stroke-width="4" fill="none"/><path d="M96 256h1008l3 22H93z" fill="#f5b5c4"/></g>` : ""}
    ${["dulces", "platillos", "velas", "pastel", "flores"].map(poner).join("")}`;
}
