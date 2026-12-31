/* Portones: cada diseño se dibuja para cualquier ancho (w) y alto (h), en dos hojas. */
const F = "#17181b";
const repetir = (n, f) => Array.from({ length: Math.max(0, Math.round(n)) }, (_, i) => f(i)).join("");
const DISENOS = {
  barrotes: (w, h) => { const n = Math.round(w / 15); return repetir(n - 1, (i) => `M${((i + 1) * w / n).toFixed(1)} 0V${h}`); },
  lanzas: (w, h) => { const n = Math.round(w / 19); return repetir(n - 1, (i) => { const x = ((i + 1) * w / n).toFixed(1); return `M${x} ${h}V-16M${x} -28l6 13h-12zM${x} ${h * 0.2}m-5 0a5 5 0 1 0 10 0a5 5 0 1 0-10 0`; }) + `M0 ${h * 0.2 - 9}h${w}M0 ${h * 0.2 + 9}h${w}`; },
  rombos: (w, h) => { const p = w / Math.max(2, Math.round(w / 46)); return repetir((w + h) / p + 1, (i) => { const x = i * p; const a = Math.max(0, x - w), b = Math.min(h, x); return `M${(x - a).toFixed(1)} ${a.toFixed(1)}L${(x - b).toFixed(1)} ${b.toFixed(1)}M${(w - x + a).toFixed(1)} ${a.toFixed(1)}L${(w - x + b).toFixed(1)} ${b.toFixed(1)}`; }); },
  arcos: (w, h) => { const n = Math.max(2, Math.round(w / 44)), p = w / n, f = Math.max(2, Math.round(h / 44)), q = h / f; return repetir(f, (j) => repetir(n, (i) => `M${(i * p).toFixed(1)} ${((j + 1) * q).toFixed(1)}a${(p / 2).toFixed(1)} ${(q * 0.92).toFixed(1)} 0 0 1 ${p.toFixed(1)} 0M${(i * p + p * 0.24).toFixed(1)} ${((j + 1) * q).toFixed(1)}a${(p * 0.26).toFixed(1)} ${(q * 0.5).toFixed(1)} 0 0 1 ${(p * 0.52).toFixed(1)} 0`) + `M0 ${((j + 1) * q).toFixed(1)}h${w}`); },
};
function dibujarPorton(id, w, h) {
  const hoja = w / 2 - 5;
  const relleno = () => {
    if (id === "tablero") return `<path d="M0 0h${hoja}v${h}H0z" fill="#2f3238"/>${[0.06, 0.53].map((k) => `<rect x="${hoja * 0.12}" y="${h * k}" width="${hoja * 0.76}" height="${h * 0.41}" fill="none" stroke="#5a5f68" stroke-width="4"/>`).join("")}`;
    if (id === "persiana") { const n = Math.round(h / 15); return repetir(n, (i) => `<path d="M0 ${(i * h / n + 2).toFixed(1)}h${hoja}v${(h / n * 0.66).toFixed(1)}H0z" fill="#2f3238"/>`); }
    return `<path d="${DISENOS[id](hoja, h)}" fill="none" stroke="${F}" stroke-width="4"/>`;
  };
  const una = (x) => `<g transform="translate(${x} 0)">${relleno()}<rect width="${hoja}" height="${h}" fill="none" stroke="${F}" stroke-width="8"/></g>`;
  return `${una(0)}${una(w / 2 + 5)}<path d="M${w / 2 - 16} ${h * 0.48}v26M${w / 2 + 16} ${h * 0.48}v26" stroke="${F}" stroke-width="13" stroke-linecap="round"/><path d="M${w / 2 - 16} ${h * 0.48}v26M${w / 2 + 16} ${h * 0.48}v26" stroke="#e9ebee" stroke-width="5" stroke-linecap="round"/>`;
}
const dibujoDe = (p) => p.m2 ? `<svg viewBox="-6 -34 292 206" aria-hidden="true">${dibujarPorton(p.id, 280, 172)}</svg>` : "";

// Fachada a escala: 100 unidades son un metro. La persona mide 1.70 m.
function dibujarFachada(id, ancho, alto) {
  const w = ancho * 100, h = alto * 100, piso = 400, x = 560 - w / 2, y = piso - h;
  return `<path d="M-900 ${piso}h3000v60H-900z" fill="#8f949c"/><path d="M-900 ${piso}h3000v9H-900z" fill="#c9cdd2"/>
    <path d="M-900 72h3000V${piso}H-900z" fill="#fff"/>
    <path d="M-900 56h3000v18H-900z" fill="#17181b"/><path d="M${x} ${y}h${w}v${h}h${-w}z" fill="#7cc3dd"/><path d="M${x} ${piso - 60}h${w}v60h${-w}z" fill="#5f9a56"/>
    <g transform="translate(${x + 4} ${y + 4})">${dibujarPorton(id, w - 8, h - 8)}</g>
    <g transform="translate(${Math.max(x + w + 45, 820)} 148)"><path d="M0 0h130v120H0z" fill="#7cc3dd"/><path d="M0 0h130v120H0zM26 0v120M52 0v120M78 0v120M104 0v120" fill="none" stroke="#17181b" stroke-width="6"/></g>
    <g transform="translate(${(x - 70)} ${piso})"><circle cy="-153" r="17" fill="#a5603a"/><path d="M-18-159q2-24 20-20 18 2 16 20-18-8-36 0z" fill="#17181b"/><path d="M-22-130q22-10 44 0l5 62h-54z" fill="#f26a21"/><path d="M-20-70h40l-3 70H4L0-52-4 0h-13z" fill="#24407a"/></g>
    <path d="M${x} ${piso + 24}h${w}M${x} ${piso + 16}v16M${x + w} ${piso + 16}v16" stroke="#17181b" stroke-width="4"/>`;
}
