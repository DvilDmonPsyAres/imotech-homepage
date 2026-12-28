/* Ilustración de la portada: radiografía de un perro de perfil.
   Es un dibujo propio, no una placa real. Las notas se cambian en NOTAS (datos.js). */
function dibujarRadiografia(notas) {
  const n = (v) => Math.round(v * 10) / 10;
  const entre = (a, b, t) => a + (b - a) * t;
  const angulo = (a, b) => (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;

  // Hueso largo de p a q. a y b: medio ancho de cada extremo; m: medio ancho del centro.
  const hueso = (p, q, a, b, m) => {
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const d = [
      `M${n(a * 0.9)} ${n(-a)}C${n(a * 0.2)} ${n(-a * 1.25)} ${n(-a * 0.55)} ${n(-a * 0.95)} ${n(-a * 0.45)} ${n(-a * 0.35)}Q${n(-a * 0.2)} 0 ${n(-a * 0.45)} ${n(a * 0.35)}`,
      `C${n(-a * 0.55)} ${n(a * 0.95)} ${n(a * 0.2)} ${n(a * 1.25)} ${n(a * 0.9)} ${n(a)}C${n(a * 2.2)} ${n(m * 1.15)} ${n(L * 0.35)} ${n(m)} ${n(L * 0.5)} ${n(m)}`,
      `C${n(L * 0.65)} ${n(m)} ${n(L - b * 2.2)} ${n(m * 1.15)} ${n(L - b * 0.9)} ${n(b)}C${n(L - b * 0.2)} ${n(b * 1.25)} ${n(L + b * 0.55)} ${n(b * 0.95)} ${n(L + b * 0.45)} ${n(b * 0.35)}`,
      `Q${n(L + b * 0.2)} 0 ${n(L + b * 0.45)} ${n(-b * 0.35)}C${n(L + b * 0.55)} ${n(-b * 0.95)} ${n(L - b * 0.2)} ${n(-b * 1.25)} ${n(L - b * 0.9)} ${n(-b)}`,
      `C${n(L - b * 2.2)} ${n(-m * 1.15)} ${n(L * 0.65)} ${n(-m)} ${n(L * 0.5)} ${n(-m)}C${n(L * 0.35)} ${n(-m)} ${n(a * 2.2)} ${n(-m * 1.15)} ${n(a * 0.9)} ${n(-a)}Z`,
    ].join("");
    const medula = m > 4 ? `<path d="M${n(L * 0.2)} 0C${n(L * 0.35)} ${n(-m * 0.55)} ${n(L * 0.65)} ${n(-m * 0.55)} ${n(L * 0.8)} 0C${n(L * 0.65)} ${n(m * 0.55)} ${n(L * 0.35)} ${n(m * 0.55)} ${n(L * 0.2)} 0Z" fill="#16294d" opacity=".42"/>` : "";
    return `<g transform="translate(${n(p[0])} ${n(p[1])}) rotate(${n(angulo(p, q))})"><path d="${d}" fill="url(#rx-largo)"/>${medula}</g>`;
  };
  const bola = (x, y, rx, ry = rx, giro = 0) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${rx}" ry="${ry}" transform="rotate(${giro} ${n(x)} ${n(y)})" fill="url(#rx-bola)"/>`;

  // ---- Patas
  const dedos = (m, delante) => {
    let s = "";
    for (let i = 0; i < 4; i++) {
      const base = [m[0] - 7 + i * 5.5, m[1] + (i % 2) * 2];
      const uno = [base[0] - 15 - (3 - i) * 5, base[1] + 14 + i * 1.2];
      const dos = [uno[0] - 13, uno[1] + 5];
      s += hueso(base, uno, 4.4, 3.6, 2.5) + hueso(uno, dos, 3.5, 3.1, 2.3);
      s += `<path d="M${n(dos[0])} ${n(dos[1] - 4)}q-11 0-15 12q9-3 15-3.500z" fill="#e9f5ff"/>`;
    }
    return s + bola(m[0] + (delante ? 9 : 8), m[1] + 5, 4, 5);
  };
  const metas = (c, m) => [0, 1, 2, 3].map((i) => hueso([c[0] - 8 + i * 5.2, c[1] + 8], [m[0] - 7 + i * 5.5, m[1] + (i % 2) * 2 - 3], 4.6, 4.8, 2.7)).join("");
  const delantera = (h, c, m, u) =>
    hueso(h, c, 17, 14, 8) + bola(h[0] + 4, h[1] - 3, 15, 14) +
    hueso([c[0] + 17, c[1] - 24], [u[0] + 11, u[1] - 9], 8.5, 5, 4.6) + hueso([c[0] - 3, c[1] + 11], [u[0] - 2, u[1] - 10], 11, 11, 6.500) +
    bola(u[0] - 8, u[1] + 1, 7, 6) + bola(u[0] + 3, u[1] - 1, 7, 6) + bola(u[0] - 5, u[1] + 9, 6, 5) + bola(u[0] + 6, u[1] + 8, 6, 5) + bola(u[0] + 14, u[1] + 2, 6, 8, -30) +
    metas([u[0], u[1] + 6], m) + dedos(m, true);
  const trasera = (h, k, t, m) =>
    hueso([h[0] + 9, h[1] + 14], k, 17, 18, 9) + hueso([h[0] + 14, h[1] + 13], h, 9, 10, 8) + bola(h[0], h[1], 14) +
    bola(k[0] - 19, k[1] - 6, 7, 11, 18) +
    hueso([k[0] + 13, k[1] + 20], [t[0] + 5, t[1] - 13], 5.5, 5, 2.8) + hueso([k[0] + 2, k[1] + 17], [t[0] - 5, t[1] - 10], 18, 11, 7.500) +
    hueso([t[0] + 26, t[1] - 27], [t[0] + 4, t[1] + 6], 8, 9, 6) + bola(t[0] - 6, t[1] + 1, 10, 9) + bola(t[0] - 5, t[1] + 13, 8, 6) + bola(t[0] + 6, t[1] + 14, 7, 6) +
    metas([t[0], t[1] + 14], m) + dedos(m, false);

  // ---- Columna: puntos sobre una curva suave
  const curva = (p, t) => {
    const u = 1 - t, c = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
    return [0, 1].map((e) => c[0] * p[0][e] + c[1] * p[1][e] + c[2] * p[2][e] + c[3] * p[3][e]);
  };
  const vertebra = (p, giro, w, h, extra) => {
    const x = w / 2, y = h / 2;
    return `<g transform="translate(${n(p[0])} ${n(p[1])}) rotate(${n(giro)})">${extra}<path d="M${n(-x)} ${n(-y)}Q0 ${n(-y * 0.72)} ${n(x)} ${n(-y)}Q${n(x * 1.12)} 0 ${n(x)} ${n(y)}Q0 ${n(y * 0.62)} ${n(-x)} ${n(y)}Q${n(-x * 0.8)} 0 ${n(-x)} ${n(-y)}Z" fill="url(#rx-cuerpo)"/></g>`;
  };
  const tramo = (p, cuantas, w, h, extra) => Array.from({ length: cuantas }, (_, i) => {
    const t = (i + 0.5) / cuantas, a = curva(p, t), b = curva(p, Math.min(1, t + 0.02)), c = curva(p, Math.max(0, t - 0.02));
    return vertebra(a, angulo(c, b), typeof w === "function" ? w(i) : w, typeof h === "function" ? h(i) : h, extra ? extra(i) : "");
  }).join("");
  const espina = (d, o = 0.8) => `<path d="${d}" fill="#cfe6fb" opacity="${o}"/>`;
  const cuello = [[262, 150], [306, 172], [322, 252], [392, 272]];
  const torax = [[392, 272], [455, 268], [520, 236], [604, 236]];
  const lomo = [[604, 236], [646, 234], [690, 232], [726, 244]];
  const cola = [[782, 256], [856, 262], [912, 196], [884, 84]];
  const columna =
    tramo(cuello, 7, (i) => [18, 30, 24, 23, 22, 21, 20][i], (i) => [24, 17, 17, 17, 17, 17, 17][i], (i) =>
      i === 0 ? espina("M-8-6Q-6-24 6-22Q12-10 10-4Z") + espina("M-6 4Q0 26 12 18L8 2Z", 0.6)
      : i === 1 ? espina("M-22-9Q-20-27 0-26Q16-26 19-15L12-6Z")
      : espina(`M-6-6L${-2 + i}${-14 - i * 2}L${5 + i}${-13 - i * 2}L8-6Z`) + espina("M-8 5L-13 17L3 11L8 5Z", 0.55)) +
    tramo(torax, 13, 14.500, 15, (i) => {
      const alto = i < 10 ? 54 - i * 3.4 : 20, cae = i < 10 ? 20 - i * 0.6 : 0;
      return espina(`M-5-6L${n(cae - 3)} ${n(-alto)}Q${n(cae + 2)} ${n(-alto - 4)} ${n(cae + 6)} ${n(-alto + 1)}L6-6Z`, 0.78);
    }) +
    tramo(lomo, 7, 15.500, 18, () => espina("M-7-7L-9-25Q-2-29 4-24L7-7Z") + espina("M4 6L-14 22L-9 26L8 10Z", 0.6)) +
    `<path d="M728 236C742 226 764 232 780 248L779 263C762 264 742 262 730 254Z" fill="url(#rx-cuerpo)"/>` + espina("M734 235l2-14 8 1 1 12zM750 234l3-11 7 2 0 12z") +
    tramo(cola, 17, (i) => 12.5 - i * 0.24, (i) => 12 - i * 0.52);

  // ---- Costillas y esternón
  const costillas = (dx, dy) => Array.from({ length: 13 }, (_, i) => {
    const v = curva(torax, (i + 0.35) / 13);
    const x0 = v[0] + dx, y0 = v[1] + 6 + dy;
    const largo = i < 9;
    const x1 = (largo ? entre(372, 556, i / 8) : entre(588, 655, (i - 9) / 3)) + dx;
    const y1 = (largo ? entre(368, 432, Math.sqrt(i / 8)) : entre(424, 334, (i - 9) / 3)) + dy;
    const d = `M${n(x0)} ${n(y0)}C${n(x0 + 22 + i * 1.5)} ${n(y0 + 12)} ${n(x1 + 26)} ${n(entre(y0, y1, 0.55))} ${n(x1)} ${n(y1)}`;
    const s = [entre(352, 512, i / 8), entre(392, 474, i / 8)];
    const cart = largo ? `M${n(x1)} ${n(y1)}Q${n(x1 - 8)} ${n(y1 + 34)} ${n(s[0])} ${n(s[1])}` : `M${n(x1)} ${n(y1)}Q${n(x1 - 22)} ${n(y1 + 34)} ${n(x1 - 56)} ${n(y1 + 42)}`;
    return `<path d="${cart}" stroke="#8fb6de" stroke-width="5" opacity=".34"/><path d="${d}" stroke="#d9edff" stroke-width="8.500"/><path d="${d}" stroke="#6d92bf" stroke-width="3.600" opacity=".75"/>`;
  }).join("");
  const esternon = Array.from({ length: 8 }, (_, i) => {
    const t = i / 7, x = entre(346, 520, t), y = entre(390, 480, t);
    return `<rect x="${n(x - 10)}" y="${n(y - 5)}" width="20" height="10" rx="4" transform="rotate(27 ${n(x)} ${n(y)})" fill="url(#rx-cuerpo)"/>`;
  }).join("");

  const escapula = `<path d="M384 218C404 203 440 208 456 230C446 262 398 312 362 352C354 362 333 360 330 346C338 302 358 250 384 218Z" fill="url(#rx-plano)" stroke="#e4f2ff" stroke-width="3"/><path d="M424 217C398 258 366 304 342 342" fill="none" stroke="#f3faff" stroke-width="6" stroke-linecap="round" opacity=".85"/>`;
  const pelvis = `<path d="M700 226C708 210 730 208 740 222C748 242 758 262 772 274C794 282 818 288 828 304C832 318 818 326 806 320C790 312 778 312 768 318C764 326 754 332 744 326C730 316 728 296 734 280C726 262 706 248 700 226Z" fill="url(#rx-plano)" stroke="#e4f2ff" stroke-width="3"/><ellipse cx="786" cy="302" rx="13" ry="7" transform="rotate(18 786 302)" fill="#16294d" opacity=".75"/><circle cx="748" cy="290" r="19" fill="none" stroke="#f3faff" stroke-width="4" opacity=".9"/>`;

  // ---- Cabeza
  const diente = (x, y, w, h) => `<path d="M${x - w} ${y}Q${x - w * 0.4} ${y + h * 0.7} ${x} ${y + h}Q${x + w * 0.7} ${y + h * 0.6} ${x + w} ${y}Z" fill="#fff"/>`;
  const cabeza = `<g transform="translate(-26 -22) scale(1.13)">
    <g transform="rotate(-8 224 168)">
      <path d="M228 164C222 157 216 148 208 148C198 152 199 174 190 184C170 193 140 194 114 190C103 189 100 198 108 203C130 213 166 217 192 212C207 208 214 198 219 188C228 188 235 173 228 164Z" fill="url(#rx-plano)" stroke="#e4f2ff" stroke-width="2.400"/>
      <path d="M122 200C146 206 172 207 194 200" fill="none" stroke="#16294d" stroke-width="3" opacity=".5"/>
      <path d="M110 191q-3-9 0-20q9 8 9 20zM126 191l5-7 5 8zM138 193l6-9 6 9zM151 193l7-10 7 9zM166 191l9-13 5 8 5 2-3 3z" fill="#fff"/>
    </g>
    <path d="M264 118C252 95 222 84 196 91C180 95 171 106 160 117C150 127 128 131 110 137C101 140 96 148 99 156L103 169C103 176 108 180 116 180L176 184C186 184 192 178 200 176C212 176 222 180 228 186C238 191 247 183 247 172C255 160 270 141 264 118Z" fill="url(#rx-plano)" stroke="#f0f8ff" stroke-width="3"/>
    <path d="M250 122C240 104 218 98 200 103C190 108 192 126 200 140C212 156 236 158 246 146C252 138 254 130 250 122Z" fill="#16294d" opacity=".2"/>
    <path d="M112 146C126 141 142 138 152 136C156 146 150 158 140 162C128 164 112 162 108 156Z" fill="#16294d" opacity=".5"/>
    <path d="M114 151q18-6 36-8M114 157q18-4 34-6" fill="none" stroke="#d9edff" stroke-width="2" opacity=".6"/>
    <ellipse cx="175" cy="137" rx="16" ry="14" transform="rotate(-20 175 137)" fill="#0e1c3a" opacity=".75" stroke="#f3faff" stroke-width="3.500"/>
    <path d="M156 160C172 172 200 172 218 160" fill="none" stroke="#f3faff" stroke-width="7" stroke-linecap="round" opacity=".9"/>
    <ellipse cx="232" cy="176" rx="11" ry="9" fill="#eaf5ff" opacity=".75"/>
    ${diente(105, 176, 3, 9)}${diente(110, 178, 3, 9)}${diente(121, 178, 6, 23)}${diente(136, 181, 5, 8)}${diente(147, 182, 5.5, 9)}${diente(159, 183, 6.5, 11)}<path d="M166 182l4 15 6-6 6 5 5-14z" fill="#fff"/>
  </g>`;

  // ---- Silueta del cuerpo: lo blando se ve tenue
  const carne = (p, q, r, s) => {
    const a = Math.atan2(q[1] - p[1], q[0] - p[0]) + Math.PI / 2, c = Math.cos(a), d = Math.sin(a);
    return `<path d="M${n(p[0] + c * r)} ${n(p[1] + d * r)}L${n(q[0] + c * s)} ${n(q[1] + d * s)}L${n(q[0] - c * s)} ${n(q[1] - d * s)}L${n(p[0] - c * r)} ${n(p[1] - d * r)}Z"/><circle cx="${p[0]}" cy="${p[1]}" r="${r}"/><circle cx="${q[0]}" cy="${q[1]}" r="${s}"/>`;
  };
  const pie = (m) => `<path d="M${m[0] + 20} ${m[1] - 14}C${m[0] + 26} ${m[1] + 14} ${m[0] + 20} ${m[1] + 34} ${m[0]} ${m[1] + 36}L${m[0] - 52} ${m[1] + 37}C${m[0] - 70} ${m[1] + 34} ${m[0] - 62} ${m[1] + 12} ${m[0] - 40} ${m[1] + 6}C${m[0] - 28} ${m[1]} ${m[0] - 22} ${m[1] - 8} ${m[0] - 18} ${m[1] - 16}Z"/>`;
  const F = { h: [338, 356], c: [404, 456], u: [388, 566], m: [381, 624] }, G = { h: [344, 354], c: [366, 456], u: [318, 558], m: [300, 616] };
  const T = { h: [748, 290], k: [686, 412], t: [792, 530], m: [778, 624] }, R = { h: [746, 288], k: [728, 420], t: [850, 520], m: [856, 616] };
  const blandoF = (o) => carne(o.h, o.c, 46, 36) + carne(o.c, o.u, 33, 19) + carne(o.u, o.m, 18, 19) + pie(o.m);
  const blandoT = (o) => carne(o.h, o.k, 62, 44) + carne(o.k, o.t, 42, 17) + carne([o.t[0] + 14, o.t[1] - 14], o.m, 18, 19) + pie(o.m);
  const cuerpo = `<path d="M70 150C74 128 100 122 126 116C146 110 156 88 178 72C204 56 242 58 266 78C304 108 340 156 396 176C450 194 520 200 600 202C690 198 750 204 790 230C822 262 820 330 800 372C770 412 700 404 648 402C600 430 552 478 500 496C430 512 350 484 318 430C296 388 300 330 276 286C262 258 238 246 206 246C168 248 118 244 98 230C84 218 86 200 80 188C66 178 66 162 70 150Z"/><path d="M228 74C228 40 246 8 266-6C288 20 300 66 292 112C272 122 240 108 228 74Z"/>`;
  const colaBlanda = `<path d="M770 246C866 262 912 196 888 78" fill="none" stroke="#7fb0e6" stroke-width="30" stroke-linecap="round"/>`;

  // ---- La cena: croquetas dentro del estómago
  const croquetas = [[604, 356], [622, 350], [640, 356], [612, 372], [630, 368], [648, 372], [598, 374], [620, 386], [639, 385], [606, 390]]
    .map(([x, y], i) => `<g transform="translate(${x} ${y}) rotate(${i * 47})"><ellipse rx="8.500" ry="7" fill="#e6f3ff" opacity=".88"/><ellipse rx="3" ry="2.200" fill="#3d5f91" opacity=".7"/></g>`).join("");
  const barriga = `<path d="M584 344C596 322 640 318 662 336C678 352 672 388 650 400C624 410 592 404 582 386C576 372 578 356 584 344Z" fill="#a9cdf2" opacity=".3" stroke="#d9edff" stroke-width="2.500"/><path d="M590 342C602 328 638 324 656 338C640 346 608 348 590 342Z" fill="#081127" opacity=".55"/>${croquetas}`;

  const marcas = notas.map((o) => `<g class="nota ${o.clase || ""}"><path pathLength="1" d="${o.flecha}"/><path class="punta" pathLength="1" d="${o.punta}"/><text x="${o.x}" y="${o.y}" text-anchor="${o.ancla || "start"}" transform="rotate(${o.giro || 0} ${o.x} ${o.y})">${o.texto}</text></g>`).join("");

  return `<svg viewBox="0 0 1000 720" role="img" aria-label="Ilustración: radiografía de un perro de perfil con notas a mano que señalan ${notas.map((o) => o.texto).join(", ")}">
  <defs>
    <linearGradient id="rx-largo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".22" stop-color="#d5eafd"/><stop offset=".5" stop-color="#a3c6ea"/><stop offset=".78" stop-color="#d5eafd"/><stop offset="1" stop-color="#fff"/></linearGradient>
    <linearGradient id="rx-cuerpo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fafdff"/><stop offset=".5" stop-color="#b9d7f3"/><stop offset="1" stop-color="#f3faff"/></linearGradient>
    <linearGradient id="rx-plano" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d3e8fc" stop-opacity=".92"/><stop offset="1" stop-color="#8fb8e2" stop-opacity=".78"/></linearGradient>
    <radialGradient id="rx-bola"><stop offset="0" stop-color="#b4d4f2"/><stop offset=".7" stop-color="#d9edff"/><stop offset="1" stop-color="#fff"/></radialGradient>
    <radialGradient id="rx-placa" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#1b3462"/><stop offset=".6" stop-color="#101f42"/><stop offset="1" stop-color="#091329"/></radialGradient>
    <filter id="rx-suave" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="5"/></filter>
    <filter id="rx-halo" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="7" result="b"/><feColorMatrix in="b" values="0 0 0 0 .45 0 0 0 0 .72 0 0 0 0 1 0 0 0 .5 0" result="c"/><feMerge><feMergeNode in="c"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <filter id="rx-grano" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .75 0 0 0 0 .88 0 0 0 0 1 .5 .5 0 0 -.42"/></filter>
    <clipPath id="rx-borde"><path d="M26 0H974Q1000 0 1000 26V694Q1000 720 974 720H58L0 662V26Q0 0 26 0Z"/></clipPath>
  </defs>
  <g clip-path="url(#rx-borde)">
    <rect width="1000" height="720" fill="url(#rx-placa)"/>
    <g transform="translate(18 26)">
      <g filter="url(#rx-suave)" opacity=".2" fill="#7fb0e6">${blandoF(G)}${blandoT(R)}</g>
      <g filter="url(#rx-suave)" opacity=".42" fill="#7fb0e6">${cuerpo}${colaBlanda}${blandoF(F)}${blandoT(T)}</g>
      <path d="M398 292C470 262 570 246 612 258C640 290 640 320 604 340C560 392 500 430 440 424C396 404 384 340 398 292Z" fill="#081127" opacity=".55" filter="url(#rx-suave)"/>
      <path d="M436 352C470 334 516 350 520 392C516 428 470 446 446 424C428 404 424 372 436 352Z" fill="#a9cdf2" opacity=".26" filter="url(#rx-suave)"/>
      <g opacity=".5">${delantera(G.h, G.c, G.m, G.u)}${trasera(R.h, R.k, R.t, R.m)}</g>
      <g filter="url(#rx-halo)">
        <g fill="none" stroke-linecap="round" opacity=".42">${costillas(11, 5)}</g>
        ${barriga}
        ${columna}
        <g fill="none" stroke-linecap="round" opacity=".93">${costillas(0, 0)}</g>
        ${esternon}${pelvis}${escapula}${cabeza}
        ${delantera(F.h, F.c, F.m, F.u)}${trasera(T.h, T.k, T.t, T.m)}
        <rect x="430" y="196" width="22" height="7" rx="3.500" transform="rotate(24 441 199)" fill="#fff"/>
      </g>
    </g>
    <rect width="1000" height="720" filter="url(#rx-grano)" opacity=".16"/>
    <path d="M0 0H420L120 720H0Z" fill="#cfe6fb" opacity=".045"/>
    <path d="M26 1.500H974Q998.500 1.500 998.500 26V694Q998.500 718.500 974 718.500H58L1.500 662V26Q1.500 1.500 26 1.500Z" fill="none" stroke="#7fa9d8" stroke-width="3" opacity=".6"/>
  </g>
  <g class="notas">${marcas}</g>
</svg>`;
}
