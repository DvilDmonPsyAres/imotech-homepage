/* El mismo perro greñudo y recién cortado, dentro de una tina con espuma. */
const dibujarPerro = () => {
  // Mechones: contorno irregular alrededor de una elipse.
  const pelaje = (cx, cy, rx, ry, n, largo) => {
    let d = "";
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2, b = ((i + 0.5) / n) * Math.PI * 2, l = 1 + largo * (0.7 + 0.5 * Math.abs(Math.sin(i * 2.3)));
      const p = (ang, k) => `${(cx + Math.cos(ang) * rx * k).toFixed(1)} ${(cy + Math.sin(ang) * ry * k + (k > 1 ? 9 : 0)).toFixed(1)}`;
      d += i ? `L${p(a, 1)}` : `M${p(a, 1)}`;
      if (i < n) d += `Q${p((a + b) / 2, l * 1.02)} ${p(b, l)}`;
    }
    return d + "z";
  };
  const cara = `<ellipse cx="300" cy="300" rx="24" ry="17" fill="#1b1f5e"/><ellipse cx="293" cy="294" rx="7" ry="4" fill="#fff" opacity=".6"/>`;
  const antes = `<path d="${pelaje(300, 430, 150, 120, 26, 0.14)}" fill="#c79a5f"/><path d="${pelaje(168, 262, 46, 92, 16, 0.24)}" fill="#a87838"/><path d="${pelaje(432, 262, 46, 92, 16, 0.24)}" fill="#a87838"/><path d="${pelaje(300, 250, 134, 122, 28, 0.17)}" fill="#d9ae74"/><path d="${pelaje(300, 322, 78, 54, 18, 0.24)}" fill="#e8c794"/>${cara}<g fill="#c79a5f"><path d="M306 128C240 120 186 150 180 232Q190 262 214 286 226 250 236 290 246 236 262 280 270 220 288 262 296 200 306 150z"/><path d="M294 128C360 120 414 150 420 232Q410 262 386 286 374 250 364 290 354 236 338 280 330 220 312 262 304 200 294 150z"/></g>
<g fill="#8a6a3d"><circle cx="226" cy="420" r="6"/><circle cx="352" cy="404" r="5"/><circle cx="196" cy="214" r="5"/></g>`;
  const despues = `<ellipse cx="300" cy="440" rx="122" ry="112" fill="#d9ae74"/><path d="M196 196C140 190 126 270 150 336 172 352 200 330 204 290zM404 196C460 190 474 270 450 336 428 352 400 330 396 290z" fill="#a87838"/><path d="M190 250C186 170 236 134 300 134 364 134 414 170 410 250 408 330 360 372 300 372 240 372 192 330 190 250z" fill="#d9ae74"/><path d="M232 176C236 126 262 104 300 104 338 104 364 126 368 176 340 156 260 156 232 176z" fill="#e8c794"/><ellipse cx="300" cy="324" rx="66" ry="46" fill="#f3dcb4"/>${cara}<path d="M300 317v14M274 334q26 24 52 0" stroke="#1b1f5e" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M288 346q12 30 25 0z" fill="#ff7d8e"/><circle cx="248" cy="246" r="14" fill="#1b1f5e"/><circle cx="352" cy="246" r="14" fill="#1b1f5e"/><circle cx="253" cy="241" r="5" fill="#fff"/><circle cx="357" cy="241" r="5" fill="#fff"/><path d="M228 218q18-12 36-4M336 214q18-8 36 4" stroke="#a87838" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M300 398L252 376v44zM300 398l48-22v44z" fill="#ffd53d"/><circle cx="300" cy="398" r="12" fill="#f0b400"/><g fill="#fff"><path d="M452 130l7 19 19 7-19 7-7 19-7-19-19-7 19-7zM486 210l4 12 12 4-12 4-4 12-4-12-12-4 12-4z"/></g>`;
  const espuma = [[70, 500, 40], [120, 484, 46], [178, 498, 40], [232, 486, 42], [290, 500, 40], [346, 486, 44], [404, 498, 42], [462, 484, 44], [524, 500, 42]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("");
  return `<svg viewBox="0 0 600 620" aria-hidden="true"><defs><clipPath id="corte-despues"><rect id="lado-despues" x="300" y="0" width="600" height="620"/></clipPath></defs>${antes}<g clip-path="url(#corte-despues)"><rect width="600" height="620" fill="#8b9bff"/>${despues}</g>
<g id="linea"><path d="M0 60V470" stroke="#fff" stroke-width="6"/><g class="perilla"><circle cy="80" r="28" fill="#fff"/><path d="M-6 70l-10 10 10 10M6 70l10 10-10 10" stroke="#1b1f5e" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>
<path d="M40 510H560C560 590 524 622 480 622H120C76 622 40 590 40 510z" fill="#1b1f5e"/><g fill="#fff">${espuma}<rect x="40" y="496" width="520" height="28"/></g><g fill="#fff" opacity=".75"><circle cx="70" cy="400" r="16"/><circle cx="108" cy="360" r="9"/><circle cx="532" cy="390" r="13"/><circle cx="500" cy="340" r="8"/></g>
<g transform="translate(118 466)"><path d="M-34 4C-30 34 34 36 40 0 22 6 14-4 6-10-6-12-20-6-34 4z" fill="#ffd53d"/><circle cx="20" cy="-20" r="20" fill="#ffd53d"/><path d="M36-22l18 6-18 8z" fill="#ff8a3c"/><circle cx="25" cy="-25" r="4" fill="#1b1f5e"/></g></svg>`;
};
