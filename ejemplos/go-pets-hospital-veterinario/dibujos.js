/* Portada: reloj de 24 horas. El disco gira bajo el perro y el gato; la hora actual queda siempre arriba. */
const dibujarReloj = (() => {
  const TINTA = "#0f1c3a";
  const enHora = (h, r, dibujo, escala = 1) => `<g transform="rotate(${h * 15}) translate(0 ${-r}) scale(${escala})">${dibujo}</g>`;

  // ---- Disco
  const CIELO = ["#101d45", "#121f49", "#15244f", "#1a2a5c", "#26336f", "#514a92", "#f0805f", "#ffbd72", "#c9ecfb", "#b4e4fb", "#a3ddfa", "#95d8fa",
    "#95d8fa", "#a3ddfa", "#b4e4fb", "#c9ecfb", "#ffd48a", "#ff9f63", "#d9607a", "#4d468f", "#26336f", "#1a2a5c", "#15244f", "#121f49"];
  const punto = (h, r) => { const a = (h * 15 - 90) * Math.PI / 180; return `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`; };
  const cielo = CIELO.map((c, h) => `<path d="M0 0L${punto(h, 330)}A330 330 0 0 1 ${punto(h + 1.04, 330)}z" fill="${c}"/>`).join("");
  const horas = CIELO.map((_, h) => enHora(h, 354, `<text y="13" text-anchor="middle" font-size="${h % 6 ? 33 : 43}" font-weight="${h % 6 ? 700 : 900}">${h}</text>`)).join("");
  const marcas = Array.from({ length: 96 }, (_, i) => `<path d="M0 -398V${i % 4 ? -391 : -384}" transform="rotate(${i * 3.75})" stroke-width="${i % 4 ? 2.500 : 5}"/>`).join("");

  const sol = Array.from({ length: 12 }, (_, i) => `<path d="M-8 -52L0 -74L8 -52z" transform="rotate(${i * 30})" fill="#ffb51f"/>`).join("") +
    '<circle r="46" fill="#ffcf33"/><path d="M0 -46A46 46 0 0 1 0 46A60 60 0 0 0 0 -46z" fill="#ffb51f" opacity=".75"/><ellipse cx="-17" cy="-19" rx="13" ry="9" fill="#fff" opacity=".6" transform="rotate(-35 -17 -19)"/>';
  const luna = '<circle r="48" fill="#f3f0dc"/><path d="M10 -47A48 48 0 1 1 -32 36A52 52 0 0 0 10 -47z" fill="#d3cfb9"/>' +
    '<circle cx="-17" cy="-15" r="9" fill="#d9d5c0"/><circle cx="4" cy="12" r="12" fill="#c9c5ae"/><circle cx="-20" cy="17" r="5" fill="#d9d5c0"/><circle cx="13" cy="-23" r="5" fill="#c9c5ae"/>';
  const nube = '<path d="M-50 20C-68 20 -70 -4 -50 -6C-48 -28 -20 -34 -8 -18C6 -34 34 -24 32 -4C54 -8 58 20 38 20z" fill="#fff"/><path d="M-50 20C-60 20 -65 12 -62 4C-46 14 20 12 50 4C52 12 48 20 38 20z" fill="#d5ecf7"/>';
  const estrella = '<path d="M0 -13C1.500 -3 3 -1.500 13 0C3 1.500 1.500 3 0 13C-1.500 3 -3 1.500 -13 0C-3 -1.500 -1.500 -3 0 -13z" fill="#fff"/>';
  const estrellas = [[21.2, 275, 1.1], [22.4, 190, .7], [22.7, 296, .6], [1.5, 280, 1], [2.300, 180, .6], [3.100, 292, .7], [20.300, 200, .9], [3.600, 220, 1], [21.500, 160, .5], [4.500, 285, .6], [.6, 165, .5], [23.500, 300, .4]]
    .map(([h, r, e]) => enHora(h, r, estrella, e)).join("");
  const nubes = enHora(9.700, 262, nube, .95) + enHora(14.500, 236, nube, 1.1) + enHora(8.500, 185, nube, .55) + enHora(15.700, 292, nube, .5);

  // ---- Patas: dos tramos que giran desde la articulación
  const pata = (x, y, trasera, a, b, c, d, color, sombra, guante, retraso) => {
    const muslo = trasera ? "M-24 -14C-28 14 -12 32 -8 46C-4 54 10 52 12 42C16 26 28 14 26 -8C22 -30 -18 -32 -24 -14z" : "M-17 -12C-18 12 -10 30 -9 44C-6 52 7 52 9 44C12 28 19 10 17 -10C12 -24 -12 -24 -17 -12z";
    const luz = trasera ? "M-24 -14C-28 14 -12 32 -8 46C-6 50 -2 52 2 51C-4 30 -14 16 -10 -22C-18 -22 -22 -20 -24 -14z" : "M-17 -12C-18 12 -10 30 -9 44C-7 49 -3 50 0 50C-4 30 -10 10 -6 -20C-12 -19 -15 -17 -17 -12z";
    return `<g transform="translate(${x} ${y})"><g class="pata" style="--a:${a}deg;--b:${b}deg;animation-delay:${retraso}s"><g transform="translate(1 44)"><g class="pata" style="--a:${c}deg;--b:${d}deg;animation-delay:${retraso}s">` +
      `<path d="M-9 -4C-9 12 -7 24 -7 34C-8 46 2 48 12 47C21 46 22 37 13 34C9 32 8 28 8 20C9 10 10 4 10 -4C8 -12 -7 -12 -9 -4z" fill="${color}"/>` +
      `<path d="M-7.500 24C-7 28 -7 31 -7 34C-8 46 2 48 12 47C21 46 22 37 13 34C9 32 8 28 8 23z" fill="${guante}"/><path d="M9 46q1-5-1-7M15 45q1-4-1-6" stroke="${sombra}" stroke-width="2" fill="none" stroke-linecap="round"/></g></g>` +
      `<path d="${muslo}" fill="${color}"/><path d="${luz}" fill="${sombra}" opacity=".5"/></g></g>`;
  };

  // ---- Perro blanco con manchas azul noche
  const B = "#fff", BS = "#cfd9e8", M = "#26355f", MS = "#17234a";
  const perro = `<g class="salto">` +
    pata(68, -84, 0, -46, 48, -22, 34, BS, "#a9b7cd", BS, -.05) + pata(-82, -88, 1, 66, -34, 14, 46, BS, "#a9b7cd", BS, -.05) +
    `<g transform="translate(-104 -112)"><g class="cola"><path d="M4 12C-22 10 -50 -8 -66 -44C-68 -52 -58 -56 -53 -49C-38 -26 -18 -14 8 -12z" fill="${M}"/><path d="M-66 -44C-68 -52 -58 -56 -53 -49C-48 -41 -43 -35 -37 -30L-52 -20C-58 -28 -63 -36 -66 -44z" fill="${B}"/></g></g>` +
    `<path d="M-94 -128C-58 -146 6 -138 54 -150C92 -158 112 -132 106 -102C100 -70 66 -54 34 -62C-2 -70 -34 -82 -62 -66C-92 -52 -122 -72 -120 -100C-118 -114 -108 -122 -94 -128z" fill="${B}"/>` +
    `<path d="M-120 -100C-122 -72 -92 -52 -62 -66C-34 -82 -2 -70 34 -62C66 -54 98 -70 106 -100C88 -78 58 -78 30 -84C-6 -92 -40 -98 -66 -88C-90 -80 -110 -84 -120 -100z" fill="${BS}"/>` +
    `<path d="M-94 -128C-72 -138 -40 -140 -6 -141C-2 -118 -24 -102 -52 -102C-78 -100 -96 -86 -116 -88C-124 -106 -112 -120 -94 -128z" fill="${M}"/><path d="M-88 -126C-66 -134 -40 -135 -16 -136" stroke="#5467a0" stroke-width="5" stroke-linecap="round" fill="none"/>` +
    pata(-80, -88, 1, 50, -48, 20, 40, B, BS, B, 0) + pata(78, -86, 0, -62, 40, -10, 40, B, BS, B, 0) +
    `<g transform="translate(80 -126)"><g class="cabeza"><g transform="translate(-80 126)">` +
    `<path d="M44 -146C64 -166 82 -186 94 -206L142 -160C136 -130 122 -104 100 -92C76 -98 56 -120 44 -146z" fill="${B}"/><path d="M142 -160C136 -130 122 -104 100 -92C94 -94 88 -97 83 -101C104 -114 118 -138 122 -166z" fill="${BS}"/>` +
    `<path d="M44 -146C64 -166 82 -186 94 -206L112 -190C104 -166 86 -146 64 -132C56 -136 50 -140 44 -146z" fill="${M}"/>` +
    `<path d="M146 -168C150 -146 172 -136 190 -150C196 -156 194 -166 186 -170z" fill="${BS}"/><path d="M146 -172C152 -154 172 -146 186 -156L192 -172z" fill="#7d2338"/><path d="M158 -164C154 -146 140 -132 128 -130C118 -130 118 -140 126 -144C138 -148 146 -160 150 -170z" fill="#f2708a"/><path d="M128 -137C140 -142 148 -152 153 -163" stroke="#c94a69" stroke-width="3" fill="none" stroke-linecap="round"/>` +
    `<path d="M92 -204C92 -238 126 -254 154 -238C166 -230 170 -218 180 -214C200 -212 216 -206 216 -192C216 -178 202 -174 188 -174C170 -174 162 -168 150 -164C132 -158 112 -160 102 -172C94 -182 92 -192 92 -204z" fill="${B}"/>` +
    `<path d="M216 -192C216 -178 202 -174 188 -174C170 -174 162 -168 150 -164C132 -158 112 -160 102 -172C126 -170 140 -176 158 -184C176 -190 200 -182 216 -192z" fill="${BS}"/>` +
    `<path d="M94 -212C98 -240 128 -252 154 -238C160 -234 164 -229 168 -224C172 -206 160 -192 142 -190C120 -188 100 -196 94 -212z" fill="${M}"/>` +
    `<ellipse cx="151" cy="-212" rx="9" ry="10.500" fill="#fff"/><ellipse cx="153" cy="-211" rx="7" ry="8.500" fill="#1a1016"/><circle cx="155.500" cy="-214.500" r="2.800" fill="#fff"/><path d="M139 -227q10-7 20-2" stroke="#5467a0" stroke-width="4" fill="none" stroke-linecap="round"/>` +
    `<path d="M200 -212C212 -214 222 -208 220 -199C218 -191 208 -190 202 -196C196 -201 194 -210 200 -212z" fill="#1a1016"/><path d="M205 -208q5-1 8 1" stroke="#8b8296" stroke-width="3" stroke-linecap="round" fill="none"/>` +
    `<g transform="translate(116 -232)"><g class="oreja"><path d="M8 -4C-10 -20 -44 -18 -62 6C-66 14 -60 20 -52 19C-32 17 -10 26 6 20C18 14 18 4 8 -4z" fill="${MS}"/><path d="M-54 10C-38 -4 -18 -8 0 -2" stroke="#5467a0" stroke-width="4" stroke-linecap="round" fill="none"/></g></g></g></g></g>` +
    `<path d="M66 -160C76 -136 94 -118 120 -112L124 -124C102 -130 86 -146 77 -169z" fill="#ff6a3d"/><circle cx="112" cy="-104" r="11" fill="#ffcf33"/><circle cx="109" cy="-107" r="4" fill="#fff" opacity=".7"/></g>`;

  // ---- Gato naranja atigrado
  const N = "#ff9640", NS = "#e06a1c", NL = "#fff3e2";
  const raya = (d) => `<path d="${d}" stroke="#c9540f" stroke-width="8" stroke-linecap="round" fill="none"/>`;
  const gato = `<g class="salto" style="animation-delay:-.12s">` +
    pata(62, -76, 0, -44, 50, -24, 30, NS, "#b84d0e", "#efd9bf", -.05) + pata(-74, -80, 1, 68, -30, 10, 44, NS, "#b84d0e", "#efd9bf", -.05) +
    `<g transform="translate(-96 -98)"><g class="cola"><path d="M6 12C-30 14 -62 -8 -66 -46C-68 -70 -88 -74 -92 -62C-96 -50 -112 -52 -110 -66C-106 -94 -56 -98 -48 -56C-42 -26 -22 -12 8 -12z" fill="${N}"/>${raya("M-62 -36L-46 -44")}${raya("M-46 -10L-34 -22")}<path d="M-92 -62C-96 -50 -112 -52 -110 -66C-108 -76 -102 -82 -94 -85L-82 -70C-87 -70 -90 -67 -92 -62z" fill="${NL}"/></g></g>` +
    `<path d="M-84 -116C-50 -130 6 -120 48 -130C80 -136 98 -114 94 -90C88 -62 56 -52 28 -58C-4 -66 -30 -74 -56 -60C-84 -48 -110 -66 -108 -90C-106 -104 -96 -112 -84 -116z" fill="${N}"/>` +
    `<path d="M-108 -90C-110 -66 -84 -48 -56 -60C-30 -74 -4 -66 28 -58C56 -52 86 -62 94 -88C78 -70 52 -72 26 -76C-6 -82 -36 -88 -60 -78C-82 -70 -100 -74 -108 -90z" fill="${NS}"/>` +
    raya("M-46 -121C-42 -110 -44 -102 -50 -96") + raya("M-18 -121C-13 -110 -14 -102 -20 -95") + raya("M10 -123C16 -112 15 -104 10 -97") +
    pata(-72, -80, 1, 52, -46, 16, 40, N, NS, NL, 0) + pata(68, -78, 0, -62, 42, -8, 38, N, NS, NL, 0) +
    `<g transform="translate(70 -112)"><g class="cabeza"><g transform="translate(-70 112)">` +
    `<path d="M46 -130C56 -146 70 -160 84 -168L128 -138C122 -112 106 -92 88 -84C68 -90 54 -110 46 -130z" fill="${N}"/><path d="M128 -138C122 -112 106 -92 88 -84C82 -86 77 -89 72 -93C92 -106 104 -124 108 -148z" fill="${NL}"/>` +
    `<path d="M76 -188C68 -212 70 -232 78 -240C94 -236 108 -222 114 -206z" fill="${NS}"/><path d="M83 -198C78 -212 79 -222 82 -227C92 -222 100 -212 104 -204z" fill="#ffb7a8"/><path d="M132 -210C140 -226 154 -238 168 -240C174 -226 172 -206 164 -190z" fill="${N}"/><path d="M144 -209C149 -218 156 -224 163 -227C166 -218 164 -206 160 -197z" fill="#ffb7a8"/>` +
    `<path d="M120 -216C152 -216 176 -196 176 -170C176 -146 154 -132 124 -132C94 -132 70 -146 70 -172C70 -198 90 -216 120 -216z" fill="${N}"/><path d="M70 -172C70 -146 94 -132 124 -132C154 -132 176 -146 176 -170C168 -154 150 -148 126 -148C98 -148 80 -156 70 -172z" fill="${NS}"/>` +
    raya("M124 -210V-196") + raya("M106 -207L109 -196") + raya("M142 -207L139 -196") + `<path d="M73 -176l13 3M74 -160l13-1" stroke="#c9540f" stroke-width="6" stroke-linecap="round"/>` +
    `<ellipse cx="132" cy="-155" rx="27" ry="18" fill="${NL}"/><ellipse cx="108" cy="-177" rx="11" ry="12.500" fill="#d9f06a"/><ellipse cx="154" cy="-177" rx="10.500" ry="12.500" fill="#d9f06a"/><ellipse cx="111" cy="-177" rx="6" ry="10.500" fill="#1a1016"/><ellipse cx="156.500" cy="-177" rx="5.500" ry="10.500" fill="#1a1016"/><circle cx="113.500" cy="-181.500" r="2.800" fill="#fff"/><circle cx="159" cy="-181.500" r="2.800" fill="#fff"/>` +
    `<path d="M127 -166H143C143 -160 137 -157 135 -157S127 -160 127 -166z" fill="#e4566c"/><path d="M135 -157C134 -148 124 -146 119 -151M135 -157C136 -148 146 -146 151 -151" stroke="#6b2b12" stroke-width="3.200" fill="none" stroke-linecap="round"/>` +
    `<path d="M106 -156L78 -160M106 -150L80 -146M160 -156L188 -161M160 -150L186 -147" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/></g></g></g></g>`;

  const sobreElBorde = (grados, dibujo, escala, ancho) => `<g transform="rotate(${grados}) translate(0 -412)"><ellipse cy="4" rx="${ancho}" ry="6" fill="${TINTA}" opacity=".28"/><g transform="translate(0 14) scale(${escala})">${dibujo}</g></g>`;

  return () => `<svg viewBox="-440 -668 880 900" role="img" aria-label="Reloj de 24 horas con una mitad de día y otra de noche. Un perro y un gato corren por el borde y la hora actual queda arriba, entre los dos.">
    <circle r="412" fill="${TINTA}"/><circle r="402" fill="#fff"/>
    <g id="disco"><g stroke="${TINTA}">${marcas}</g><g fill="${TINTA}">${horas}</g><circle r="334" fill="${TINTA}"/>${cielo}${estrellas}${enHora(0, 236, luna)}${enHora(12, 236, sol)}${nubes}</g>
    <circle r="136" fill="#fff"/><circle r="126" fill="${TINTA}"/>
    <text id="hora" y="18" text-anchor="middle" font-size="82" font-weight="800" letter-spacing="-3" fill="#fff"></text><text y="62" text-anchor="middle" font-size="36" font-weight="600" fill="#c6f035">Abierto</text>
    ${sobreElBorde(-20.500, gato, .92, 92)}${sobreElBorde(19, perro, 1, 108)}
    <path d="M-21 -436C-21 -452 21 -452 21 -436C21 -424 6 -404 0 -390C-6 -404 -21 -424 -21 -436z" fill="#ff6a3d" stroke="${TINTA}" stroke-width="6" stroke-linejoin="round"/></svg>`;
})();
