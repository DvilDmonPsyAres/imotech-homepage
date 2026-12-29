/* Estacionamiento visto desde arriba. El auto del centro cambia según el evento. */
const dibujarLote = (tipo) => {
  const auto = (x, y, color, extra = "", largo = 176) => `<g transform="translate(${x} ${y})">
<path d="M-44 58q-9-2-9 6v8h9M44 58q9-2 9 6v8h-9" fill="${color}"/><rect x="-44" y="0" width="88" height="${largo}" rx="26" fill="${color}"/>
<path d="M-34 54q34-20 68 0l-7 26q-27-9-54 0z" fill="#1b1e25"/><path d="M-28 ${largo - 24}q28 12 56 0l-5-20q-23 8-46 0z" fill="#1b1e25"/><path d="M-37 62l6 26v${largo - 132}l-6 18zM37 62l-6 26v${largo - 132}l6 18z" fill="#1b1e25"/>
<path d="M-36 12q4-8 14-9l-4 10zM36 12q-4-8-14-9l4 10z" fill="#fff6c9"/><path d="M-34 ${largo - 5}h16M18 ${largo - 5}h16" stroke="#e2302f" stroke-width="6" stroke-linecap="round"/>${extra}</g>`;
  const globo = (x, y, c) => `<path d="M${x} ${y + 20}Q${x / 2} 84 0 104" stroke="#fff" stroke-width="2.500" fill="none"/><ellipse cx="${x}" cy="${y}" rx="22" ry="26" fill="${c}"/><ellipse cx="${x - 7}" cy="${y - 9}" rx="5" ry="8" fill="#fff" opacity=".6"/>`;
  const tuyo = {
    boda: auto(660, 34, "#ffffff", `<path d="M-40 26L0 50 40 26M0 50v116" stroke="#ff9db8" stroke-width="7" fill="none"/><path d="M0 50c-34-26-40 14 0 0 40 14 34-26 0 0z" fill="#ff5f8d"/><circle cy="50" r="7" fill="#d92f64"/><path d="M-20 176q-14 22-6 40M0 176v50M20 176q14 22 6 40" stroke="#d5d8de" stroke-width="3" fill="none"/><g fill="#b8bec9"><rect x="-36" y="212" width="18" height="24" rx="4"/><rect x="-9" y="222" width="18" height="24" rx="4"/><rect x="18" y="212" width="18" height="24" rx="4"/></g>`),
    quince: auto(660, 8, "#ff7fb0", `<path d="M-30 98h60v66h-60z" fill="#ff9fc4"/><path d="M-20 108h40v46h-40z" fill="#1b1e25"/><path d="M-22 34l-3-18 13 9 12-15 12 15 13-9-3 18z" fill="#ffc91f"/>`, 232),
    globos: auto(660, 34, "#2fb7ae", globo(-40, 40, "#ffc91f") + globo(4, 18, "#ff5f5f") + globo(44, 46, "#ffffff") + `<circle cy="106" r="7" fill="#23262e"/>`),
    birrete: auto(660, 34, "#4a7bff", `<path d="M0 74L46 98 0 122-46 98z" fill="#15171c"/><path d="M0 98L34 112v26" stroke="#ffc91f" stroke-width="5" fill="none"/><circle cx="34" cy="142" r="8" fill="#ffc91f"/><circle cy="98" r="5" fill="#ffc91f"/>`),
  }[tipo];
  const colores = ["#d8433b", "#e9ecf1", null, "#8fa3b8", "#f08a2c", null, "#e9ecf1", "#6f9e6a", null, "#c8433b", "#8fa3b8"];
  const rayas = Array.from({ length: 12 }, (_, i) => `<path d="M${i * 120} 14V232"/>`).join("");
  const flecha = (x) => `<path d="M${x} 302h70v-14l34 22-34 22v-14h-70z"/>`;
  return `<svg viewBox="0 0 1320 344" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M0 0h1320v344H0z" fill="#2b2e37"/>
<g stroke="#ffc91f" stroke-width="7">${rayas}<path d="M0 14H1320"/></g><g fill="#fff" opacity=".85">${[120, 400, 830, 1110].map(flecha).join("")}</g>
${colores.map((k, i) => (k ? auto(i * 120 + 60, 34, k) : "")).join("")}<g class="tuyo">${tuyo}</g></svg>`;
};
