/* Sonrisa con brackets. Las ligas son los círculos con clase "liga". */
const dibujarSonrisa = () => {
  const anchos = [58, 74, 84, 92, 104, 104, 92, 84, 74, 58], total = anchos.reduce((a, b) => a + b);
  let x = 600 - total / 2;
  const curva = (px) => 150 + 78 * (1 - ((px - 600) / 440) ** 2);
  const dientes = anchos.map((w, i) => {
    const cx = x + w / 2, y = curva(cx), h = 118 + (1 - Math.abs(cx - 600) / 440) * 62, giro = (600 - cx) * 0.011;
    x += w;
    const b = w * 0.27;
    return { cx, y: y + h * 0.36, svg: `<g transform="rotate(${giro} ${cx} ${y})"><path d="M${cx - w / 2 + 2} ${y - 34}h${w - 4}l-3 ${h * 0.72}q-4 ${h * 0.4}-${w / 2 - 5} ${h * 0.4}t-${w / 2 - 5}-${h * 0.4}z" fill="#fff"/><path d="M${cx + w * 0.26} ${y}l-2 ${h * 0.62}" stroke="#e6e0f5" stroke-width="8" stroke-linecap="round"/></g>`, bracket: (y2) => `<g transform="translate(${cx} ${y2}) rotate(${giro})"><rect x="${-b}" y="${-b}" width="${2 * b}" height="${2 * b}" rx="7" fill="#aeb6c8"/><rect x="${-b + 4}" y="${-b + 4}" width="${2 * b - 8}" height="${2 * b - 8}" rx="5" fill="#d5dae6"/><circle class="liga" r="${b * 0.74}" fill="none" stroke="#ff4f8b" stroke-width="${b * 0.42}"/><rect x="${-b - 3}" y="-4" width="${2 * b + 6}" height="8" fill="#8e97ac"/></g>` };
  });
  const alambre = dientes.map((d, i) => `${i ? "L" : "M"}${d.cx} ${d.y}`).join("");
  return `<svg viewBox="110 20 980 420" aria-hidden="true"><defs><clipPath id="boca"><path d="M170 120Q600 210 1030 120Q900 400 600 400T170 120z"/></clipPath></defs>
<path d="M120 96Q260 60 420 56Q540 44 600 84Q660 44 780 56Q940 60 1080 96Q940 440 600 440T120 96z" fill="#f0567f"/><path d="M170 120Q600 210 1030 120Q900 400 600 400T170 120z" fill="#5b1030"/>
<g clip-path="url(#boca)"><path d="M360 420Q600 290 840 420z" fill="#ff8fa9"/><path d="M160 90Q600 230 1040 90V176Q600 290 160 176z" fill="#ff9db3"/>${dientes.map((d) => d.svg).join("")}<path d="${alambre}" stroke="#8e97ac" stroke-width="7" fill="none" stroke-linejoin="round"/>${dientes.map((d) => d.bracket(d.y)).join("")}</g>
<path d="M330 408Q600 452 850 410" stroke="#ff8fa9" stroke-width="12" fill="none" stroke-linecap="round" opacity=".7"/></svg>`;
};
