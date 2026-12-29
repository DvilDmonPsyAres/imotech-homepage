/* Reloj servido como un plato: cuchillo para las horas y tenedor para los minutos. */
const dibujarReloj = (horas) => {
  const punto = (g, r) => [300 + Math.sin((g * Math.PI) / 180) * r, 300 - Math.cos((g * Math.PI) / 180) * r].map((v) => v.toFixed(1)).join(" ");
  const tramo = (hora) => { const [h, m] = hora.split(":").map(Number), g = ((h % 12) + m / 60) * 30; return `<path class="tramo" d="M${punto(g - 11, 272)}A272 272 0 0 1 ${punto(g + 11, 272)}" stroke="#d8973c" stroke-width="22" stroke-linecap="round" fill="none"/>`; };
  const numeros = Array.from({ length: 12 }, (_, i) => { const [x, y] = punto((i + 1) * 30, 205).split(" "); return `<text x="${x}" y="${Number(y) + 15}">${i + 1}</text>`; }).join("");
  const marcas = Array.from({ length: 60 }, (_, i) => (i % 5 ? `<circle cx="300" cy="62" r="2.500" transform="rotate(${i * 6} 300 300)"/>` : `<circle cx="300" cy="62" r="5" transform="rotate(${i * 6} 300 300)"/>`)).join("");
  return `<svg viewBox="0 0 600 600" aria-hidden="true"><circle cx="300" cy="300" r="296" fill="#741b40"/>${horas.map(tramo).join("")}<circle cx="300" cy="300" r="252" fill="#fff"/><circle cx="300" cy="300" r="164" fill="#f6dfe2"/><circle cx="300" cy="300" r="164" fill="none" stroke="#e6bcc5" stroke-width="3"/>
<g fill="#c98a9b">${marcas}</g><g font-family="Gilda Display, serif" font-size="44" text-anchor="middle" fill="#3f0b21">${numeros}</g>
<g class="manecilla" id="minutos"><path d="M294 340L296 210h8l2 130q0 16-6 16t-6-16z" fill="#8f98a6"/><path d="M280 126v52q0 32 20 36 20-4 20-36v-52h-6v44h-9v-44h-10v44h-9v-44z" fill="#8f98a6"/></g>
<g class="manecilla" id="horas"><path d="M291 350l2-92h14l2 92q0 14-9 14t-9-14z" fill="#3f0b21"/><path d="M293 262V166q0-24 20-34v130z" fill="#d8973c"/></g><circle cx="300" cy="300" r="13" fill="#3f0b21"/><circle cx="300" cy="300" r="5" fill="#d8973c"/></svg>`;
};
