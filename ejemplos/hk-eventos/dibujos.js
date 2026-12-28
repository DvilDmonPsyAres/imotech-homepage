/* Ilustraciones de la página: globos metalizados dibujados en SVG.
   Las letras, los globos sueltos y los listones son dibujos propios, no fotos del salón. */
const Globos = (() => {
  const n = (v) => Math.round(v * 10) / 10;
  // Azar con semilla: las arrugas salen siempre iguales.
  const azar = (semilla) => () => ((semilla = (semilla * 16807) % 2147483647) - 1) / 2147483646;

  // Contorno inflado: cada esquina se redondea con su radio y los lados se curvan un poco.
  const inflar = (puntos, panza = 0) => {
    const c = puntos.map(([x, y, r], i) => {
      const a = puntos[(i + puntos.length - 1) % puntos.length], b = puntos[(i + 1) % puntos.length];
      const hacia = (q) => { const d = Math.hypot(q[0] - x, q[1] - y), k = Math.min(r, d * 0.48) / d; return [x + (q[0] - x) * k, y + (q[1] - y) * k]; };
      return { x, y, antes: hacia(a), luego: hacia(b) };
    });
    let d = `M${n(c[0].luego[0])} ${n(c[0].luego[1])}`;
    for (let i = 1; i <= c.length; i++) {
      const p = c[(i - 1) % c.length].luego, q = c[i % c.length];
      const dx = q.antes[0] - p[0], dy = q.antes[1] - p[1], L = Math.hypot(dx, dy) || 1, s = Math.min(panza, L * 0.08);
      d += `Q${n((p[0] + q.antes[0]) / 2 + (dy / L) * s)} ${n((p[1] + q.antes[1]) / 2 - (dx / L) * s)} ${n(q.antes[0])} ${n(q.antes[1])}`;
      d += `C${n(q.antes[0] + (q.x - q.antes[0]) * 0.62)} ${n(q.antes[1] + (q.y - q.antes[1]) * 0.62)} ${n(q.luego[0] + (q.x - q.luego[0]) * 0.62)} ${n(q.luego[1] + (q.y - q.luego[1]) * 0.62)} ${n(q.luego[0])} ${n(q.luego[1])}`;
    }
    return d + "Z";
  };

  const FORMAS = {
    H: inflar([[0, 0, 62], [146, 0, 62], [146, 186, 26], [274, 186, 26], [274, 0, 62], [420, 0, 62], [420, 520, 62], [274, 520, 62], [274, 330, 26], [146, 330, 26], [146, 520, 62], [0, 520, 62]], -7),
    K: inflar([[0, 0, 62], [146, 0, 62], [146, 172, 22], [262, -6, 58], [440, 2, 72], [292, 244, 40], [462, 512, 74], [286, 526, 58], [176, 354, 30], [146, 394, 26], [146, 520, 62], [0, 520, 62]], -6),
    estrella: inflar(Array.from({ length: 10 }, (_, i) => {
      const a = (-90 + i * 36) * Math.PI / 180, r = i % 2 ? 56 : 112;
      return [120 + Math.cos(a) * r, 120 + Math.sin(a) * r, i % 2 ? 20 : 30];
    }), 3),
    disco: "M120 8C182 8 232 58 232 120S182 232 120 232 8 182 8 120 58 8 120 8Z",
  };
  const COLORES = {
    mandarina: { base: "#ff8b2c", brillo: "#ffe9cf", hondo: "#a93c00", rebote: "#ffc07a", costura: "#ffd3a1" },
    plata: { base: "#b4c4ee", brillo: "#ffffff", hondo: "#2b46a6", rebote: "#8fb0ff", costura: "#ffffff" },
    cobalto: { base: "#4a72ff", brillo: "#e3ebff", hondo: "#0b1f7d", rebote: "#8fb0ff", costura: "#a9c0ff" },
  };

  // Arrugas del metalizado: nacen en la costura y apuntan hacia dentro.
  const arrugas = (d, semilla, paso, largo) => {
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("d", d);
    const total = p.getTotalLength(), r = azar(semilla);
    let claras = "", oscuras = "";
    for (let s = 0; s < total; s += paso * (0.55 + r() * 0.9)) {
      const a = p.getPointAtLength(s), b = p.getPointAtLength(Math.min(total, s + 1)), t = Math.atan2(b.y - a.y, b.x - a.x);
      const L = largo * (0.35 + r() * r() * 1.1), g = t + Math.PI / 2 + (r() - 0.5) * 0.7, w = 1.6 + r() * 2.4;
      const x = a.x + Math.cos(g) * L, y = a.y + Math.sin(g) * L;
      const cuña = (o) => `M${n(a.x + Math.cos(t) * (o - w))} ${n(a.y + Math.sin(t) * (o - w))}L${n(x + Math.cos(t) * o)} ${n(y + Math.sin(t) * o)}L${n(a.x + Math.cos(t) * (o + w))} ${n(a.y + Math.sin(t) * (o + w))}Z`;
      oscuras += cuña(0);
      claras += cuña(w * 1.7);
    }
    return { claras, oscuras };
  };

  const globo = (forma, color, { semilla = 7, paso = 15, largo = 46, id = forma + color } = {}) => {
    const d = FORMAS[forma], c = COLORES[color], grande = forma.length === 1, k = grande ? 1 : 0.62;
    const { claras, oscuras } = arrugas(d, semilla, paso * k, largo * k);
    return `<g>
      <defs>
        <clipPath id="c-${id}"><path d="${d}"/></clipPath>
        <filter id="f-${id}" x="-12%" y="-12%" width="124%" height="124%" color-interpolation-filters="sRGB">
          <feGaussianBlur in="SourceAlpha" stdDeviation="${30 * k}" result="b1"/><feGaussianBlur in="SourceAlpha" stdDeviation="${11 * k}" result="b2"/>
          <feTurbulence type="fractalNoise" baseFrequency="${grande ? 0.011 : 0.018} ${grande ? 0.017 : 0.024}" numOctaves="1" seed="${semilla}" result="ruido"/>
          <feColorMatrix in="ruido" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .9 0 0 0 0" result="ondas"/>
          <feComposite in="b1" in2="b2" operator="arithmetic" k2=".72" k3=".28" result="alto"/>
          <feComposite in="alto" in2="ondas" operator="arithmetic" k1=".2" k2=".77" result="crudo"/><feGaussianBlur in="crudo" stdDeviation="${2.2 * k}" result="relieve"/>
          <feDiffuseLighting in="relieve" surfaceScale="${76 * k}" diffuseConstant="1" lighting-color="#fff" result="luzcruda"><feDistantLight azimuth="236" elevation="42"/></feDiffuseLighting><feGaussianBlur in="luzcruda" stdDeviation="${3.2 * k}" result="luz"/>
          <feComponentTransfer in="luz" result="tono"><feFuncR type="table" tableValues="${tabla(c, 0)}"/><feFuncG type="table" tableValues="${tabla(c, 1)}"/><feFuncB type="table" tableValues="${tabla(c, 2)}"/></feComponentTransfer>
          <feSpecularLighting in="relieve" surfaceScale="${74 * k}" specularConstant="1.1" specularExponent="26" lighting-color="#fff" result="chispacruda"><feDistantLight azimuth="232" elevation="46"/></feSpecularLighting><feGaussianBlur in="chispacruda" stdDeviation="${2.6 * k}" result="chispa"/>
          <feSpecularLighting in="relieve" surfaceScale="${70 * k}" specularConstant=".75" specularExponent="15" lighting-color="${c.rebote}" result="contracruda"><feDistantLight azimuth="48" elevation="24"/></feSpecularLighting><feGaussianBlur in="contracruda" stdDeviation="${2.6 * k}" result="contraluz"/>
          <feComposite in="tono" in2="contraluz" operator="arithmetic" k2="1" k3=".85" result="s1"/>
          <feComposite in="s1" in2="chispa" operator="arithmetic" k2="1" k3="1" result="s2"/>
          <feComposite in="s2" in2="SourceAlpha" operator="in"/>
        </filter>
      </defs>
      <path d="${d}" fill="${c.base}" stroke="${c.base}" stroke-width="${15 * k}" stroke-linejoin="round"/>
      <path d="${d}" fill="none" stroke="${c.hondo}" stroke-width="${15 * k}" opacity=".28"/>
      <path d="${d}" fill="none" stroke="${c.costura}" stroke-width="${2.2 * k}" stroke-dasharray="${3 * k} ${5 * k}" opacity=".95"/>
      <path d="${d}" fill="#000" filter="url(#f-${id})"/>
      <g clip-path="url(#c-${id})"><path d="${oscuras}" fill="${c.hondo}" opacity=".4"/><path d="${claras}" fill="${c.brillo}" opacity=".5"/><path d="${d}" fill="none" stroke="${c.hondo}" stroke-width="${5 * k}" opacity=".45"/></g>
    </g>`;
  };
  // Del tono más hondo al más claro, según cuánta luz recibe el metalizado.
  function tabla(c, canal) {
    const v = (hex) => parseInt(hex.slice(1 + canal * 2, 3 + canal * 2), 16) / 255;
    const mezcla = (a, b, t) => (v(a) * (1 - t) + v(b) * t).toFixed(3);
    return [v(c.hondo).toFixed(3), mezcla(c.hondo, c.base, 0.35), mezcla(c.hondo, c.base, 0.7), v(c.base).toFixed(3), mezcla(c.base, c.brillo, 0.22), mezcla(c.base, c.brillo, 0.7)].join(" ");
  }

  // Listón rizado: baja desde (x, y) y se enrosca.
  const liston = (x, y, largo, color, semilla = 3, vuelo = 0) => {
    const r = azar(semilla);
    let d = `M${x} ${y}`, px = x, py = y, lado = r() > 0.5 ? 1 : -1;
    const tramos = Math.round(largo / 62);
    for (let i = 0; i < tramos; i++) {
      const ny = y + ((i + 1) * largo) / tramos, nx = x + (vuelo * (i + 1)) / tramos, a = (16 + r() * 16) * lado;
      d += `C${n(px + a)} ${n(py + 20)} ${n(nx + a)} ${n(ny - 20)} ${n(nx)} ${n(ny)}`;
      px = nx; py = ny; lado = -lado;
    }
    return `<path d="${d}" fill="none" stroke="#0a1a63" stroke-opacity=".28" stroke-width="7" stroke-linecap="round" transform="translate(4 5)"/><path d="${d}" fill="none" stroke="${color}" stroke-width="6" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.800" stroke-linecap="round" transform="translate(-1.500 0)"/>`;
  };
  const nudo = (x, y, color) => `<path d="M${x - 9} ${y - 16}h18l-5 14 9 15q-13 6-26 0l9-15z" fill="${color}"/><path d="M${x - 5} ${y - 2}h10" stroke="#0a1a63" stroke-opacity=".4" stroke-width="3"/>`;
  const en = (x, y, giro, escala, dentro) => `<g transform="translate(${x} ${y}) rotate(${giro}) scale(${escala})">${dentro}</g>`;

  const portada = () => `<svg viewBox="8 0 1090 860" role="img" aria-label="Ilustración: las letras H y K hechas de globos metalizados, con listones y globos sueltos alrededor">
    <g>
      ${liston(184, 680, 220, "#ffb377", 11, -20)}${liston(458, 655, 245, "#ffb377", 23, 24)}
      ${liston(588, 676, 224, "#dfe8ff", 31, -14)}${liston(925, 700, 200, "#dfe8ff", 47, 30)}
      ${liston(76, 250, 640, "#dfe8ff", 5, -10)}${liston(1000, 268, 620, "#ffb377", 19, 14)}${liston(536, 160, 700, "#a9c0ff", 29, 10)}
    </g>
    ${en(16, 70, -9, 0.72, globo("disco", "plata", { semilla: 21, paso: 13 }))}
    ${en(900, 88, 12, 0.88, globo("estrella", "mandarina", { semilla: 33, paso: 12 }))}
    ${en(450, 10, 6, 0.72, globo("disco", "cobalto", { semilla: 12, paso: 13 }))}
    ${nudo(184, 673, "#ff9d4a")}${nudo(458, 648, "#ff9d4a")}${nudo(588, 672, "#c9d6f7")}${nudo(921, 692, "#c9d6f7")}
    ${en(66, 142, -5, 1, globo("H", "mandarina", { semilla: 41 }))}
    ${en(560, 118, 5, 1.02, globo("K", "plata", { semilla: 77 }))}
    ${en(438, 610, 14, 0.62, globo("estrella", "plata", { semilla: 59, paso: 12, id: "estrella2" }))}
  </svg>`;
  const suelto = (forma, color, id, base = 250) => `<svg viewBox="-14 -14 268 460" aria-hidden="true">${liston(120, base - 6, 446 - base, color === "mandarina" ? "#ffb377" : "#dfe8ff", 9, 8)}${nudo(120, base, COLORES[color].base)}${globo(forma, color, { semilla: 91, paso: 12, id })}</svg>`;
  return { portada, suelto };
})();
