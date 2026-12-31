/* Plano de una flecha con brida: vista de lado y vista de frente. */
function dibujarPlano(tipo) {
  const Y = 200;
  const tramos = [[70, 190, 58], [190, 236, 150], [236, 400, 96], [400, 530, 68], [530, 620, 46]];
  const caja = ([a, b, r], extra = "") => `<rect x="${a}" y="${Y - r}" width="${b - a}" height="${r * 2}" ${extra}/>`;
  const flecha = (x, y, g) => `<path d="M0 0l15-5v10z" transform="translate(${x} ${y}) rotate(${g})" class="punta"/>`;
  const letra = (x, y, t) => `<g class="letra"><circle cx="${x}" cy="${y}" r="19"/><text x="${x}" y="${y + 9}">${t}</text></g>`;
  const horizontal = (a, b, y, t, desdeA, desdeB) => `<path class="cota" d="M${a} ${desdeA}V${y + 10}M${b} ${desdeB}V${y + 10}M${a} ${y}H${b}"/>${flecha(a, y, 0)}${flecha(b, y, 180)}${letra((a + b) / 2, y, t)}`;
  const vertical = (x, r, t, hasta) => `<path class="cota" d="M${hasta} ${Y - r}H${x - 10}M${hasta} ${Y + r}H${x - 10}M${x} ${Y - r}V${Y + r}"/>${flecha(x, Y - r, 90)}${flecha(x, Y + r, -90)}${letra(x, Y, t)}`;
  const rosca = Array.from({ length: 8 }, (_, i) => `M${538 + i * 10} ${Y + 46}l9 -92`).join("");
  const cx = 790;
  const barrenos = Array.from({ length: 6 }, (_, i) => {
    const g = (i * 60 + 30) * Math.PI / 180;
    return `<circle cx="${(cx + 122 * Math.cos(g)).toFixed(1)}" cy="${(Y + 122 * Math.sin(g)).toFixed(1)}" r="14"/>`;
  }).join("");

  const cuerpo = `<g class="pieza ${tipo === "muestra" ? "metal" : ""}">${tramos.map((t) => caja(t)).join("")}
      <path d="${rosca}" class="fina"/>
      <circle cx="${cx}" cy="${Y}" r="150"/><circle cx="${cx}" cy="${Y}" r="96" class="oculta"/><circle cx="${cx}" cy="${Y}" r="58"/>${barrenos}</g>
    <path class="eje" d="M40 ${Y}H628M632 ${Y}H952M${cx} 38V362"/>`;

  const extra = {
    nueva: horizontal(70, 620, 392, "A", Y + 66, Y + 54) + vertical(30, 58, "B", 66) + `<path class="cota" d="M${cx + 106} ${Y - 106}L922 58V40"/>${flecha(cx + 106, Y - 106, -54)}${letra(922, 32, "C")}`,
    muestra: `<g class="calibrador"><path d="M150 392H560V428H150z"/><path d="M150 428V360L188 326V392zM238 428V326L276 360V428z"/><path class="fina" d="${Array.from({ length: 26 }, (_, i) => `M${292 + i * 10} 392v${i % 5 ? 10 : 19}`).join("")}"/><rect x="230" y="384" width="62" height="52" rx="4"/></g>`,
    danada: `<g class="dano"><path d="M400 132l14 9 12-6 15 12 16-9 14 11 17-10 14 9 12-7 16 6V132z" class="borrado"/><path d="M400 132l14 9 12-6 15 12 16-9 14 11 17-10 14 9 12-7 16 6"/><path d="M445 160l-12 32 20 14-10 40"/><ellipse cx="465" cy="${Y}" rx="92" ry="100" class="lapiz"/><path d="M525 278l30 80" class="lapiz"/><text x="490" y="392">Aquí se gastó</text></g>`,
    cambio: `<g class="cambio"><rect x="262" y="${Y - 96}" width="108" height="26"/><path d="M316 ${Y - 104}V48H350"/><text x="358" y="57">Ranura nueva</text><circle cx="${cx}" cy="${Y}" r="26"/><path d="M${cx - 18} ${Y + 18}L${cx - 130} 392H${cx - 150}"/><text x="${cx - 335}" y="401">Barreno nuevo</text></g>`,
  }[tipo];

  return `<svg viewBox="0 6 960 436" role="img" aria-label="Plano de ejemplo de una flecha con brida: ${{ nueva: "pieza completa con tres cotas", muestra: "pieza con un calibrador que mide la brida", danada: "pieza con la zona gastada marcada en rojo", cambio: "pieza con una ranura y un barreno marcados en rojo" }[tipo]}">
    <defs><linearGradient id="acero" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#7f949f"/><stop offset=".3" stop-color="#eef4f6"/><stop offset=".62" stop-color="#a9bac2"/><stop offset="1" stop-color="#657a86"/></linearGradient></defs>${cuerpo}${extra}</svg>`;
}
