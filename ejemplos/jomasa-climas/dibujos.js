/* Equipo de pared; crece con la capacidad. */
function dibujoDe(p) {
  if (!p.hasta) return "";
  const w = 110 + p.hasta * 1.8, x = (200 - w) / 2;
  return `<svg viewBox="0 0 200 96" aria-hidden="true"><rect x="${x}" y="12" width="${w}" height="48" rx="11" fill="#eef4fa" stroke="#9db8d2" stroke-width="2"/><path d="M${x + 6} 46h${w - 12}v5q0 7-7 7H${x + 13}q-7 0-7-7z" fill="#c4d5e6"/><circle cx="${x + w - 16}" cy="28" r="4" fill="${p.id === "fijo1" ? "#9db8d2" : "#19a15f"}"/>${[0.2, 0.4, 0.6, 0.8].map((k) => `<path d="M${x + w * k} 68q-7 8 0 13t0 13" fill="none" stroke="#5bb7f2" stroke-width="4" stroke-linecap="round"/>`).join("")}</svg>`;
}
/* Cuarto en perspectiva: crece con los metros. El acercamiento evita que uno chico se vea diminuto. */
function dibujarCuarto(metros) {
  const u = 60, lado = Math.sqrt(metros), cx = 320, cy = 158 + (6.5 - lado) * 25, alto = 118;
  const pt = (a, b, z = 0) => `${(cx + (a - b) * u * 0.8).toFixed(1)} ${(cy + (a + b) * u * 0.42 - z).toFixed(1)}`;
  const cara = (puntos, color) => `<path d="M${puntos.join("L")}z" fill="${color}"/>`;
  const caja = (a, b, la, lb, h, z, c1, c2, c3) => cara([pt(a, b, z + h), pt(a + la, b, z + h), pt(a + la, b + lb, z + h), pt(a, b + lb, z + h)], c1) + cara([pt(a, b + lb, z + h), pt(a + la, b + lb, z + h), pt(a + la, b + lb, z), pt(a, b + lb, z)], c2) + cara([pt(a + la, b, z + h), pt(a + la, b + lb, z + h), pt(a + la, b + lb, z), pt(a + la, b, z)], c3);
  let losetas = "";
  for (let i = 1; i < lado; i++) losetas += `M${pt(i, 0)}L${pt(i, lado)}M${pt(0, i)}L${pt(lado, i)}`;
  const m = lado / 2, aire = [-0.45, 0, 0.45].map((d) => `<path d="M${pt(m + d, 0.3, 74)}Q${pt(m + d, 0.9, 62)} ${pt(m + d, 1.5, 18)}" fill="none" stroke="#2f97e6" stroke-width="6" stroke-linecap="round"/>`).join("");
  const zoom = (6.5 / lado) ** 0.5;
  return `<g transform="translate(320 262) scale(${zoom.toFixed(3)}) translate(-320 -262)">${cara([pt(0, 0), pt(lado, 0), pt(lado, 0, alto), pt(0, 0, alto)], "#8ccbf5")}${cara([pt(0, 0), pt(0, lado), pt(0, lado, alto), pt(0, 0, alto)], "#6cb6ea")}
    ${cara([pt(0, m - 0.6, 88), pt(0, m + 0.6, 88), pt(0, m + 0.6, 36), pt(0, m - 0.6, 36)], "#fff3b0")}
    ${cara([pt(0, 0), pt(lado, 0), pt(lado, lado), pt(0, lado)], "#ffffff")}<path d="${losetas}" stroke="#c9e2f4" stroke-width="2" fill="none"/>
    ${caja(m - 0.75, 0, 1.5, 0.28, 24, 80, "#ffffff", "#e3edf6", "#c4d5e6")}${aire}
    ${caja(lado * 0.5 - 0.7, lado - 1.05, 1.5, 0.75, 16, 0, "#ff7a4d", "#e2592b", "#c94a1f")}${caja(lado * 0.5 - 0.7, lado - 0.32, 1.5, 0.22, 34, 0, "#ff8f68", "#e2592b", "#c94a1f")}</g>`;
}
