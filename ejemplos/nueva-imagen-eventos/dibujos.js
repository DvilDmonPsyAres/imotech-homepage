/* Ilustraciones de la página. No hace falta editarlas. */

/* Portada: un vestido de XV años en su maniquí. Su falda es el fondo de toda la portada
   y el espejo devuelve la nueva imagen: el mismo vestido, ya puesto. */
const dibujarVestido = () => {
  const n = (v) => +v.toFixed(1), CX = 720;

  // Contorno de la falda: distancia al centro para cada altura. Los pliegues son ese mismo contorno, más estrecho.
  const tramo = (p, k) => Array.from({ length: k }, (_, i) => {
    const t = i / k, u = 1 - t;
    return [0, 1].map((c) => u ** 3 * p[0][c] + 3 * u * u * t * p[1][c] + 3 * u * t * t * p[2][c] + t ** 3 * p[3][c]);
  });
  const caida = [...tramo([[54, 262], [112, 300], [262, 296], [372, 384]], 12), ...tramo([[372, 384], [512, 482], [720, 650], [950, 900]], 16), [950, 900], [1180, 1400], [1300, 1800]];
  const lado = (t) => caida.map(([d, y]) => `${n(CX + d * t)} ${n(y)}`);
  const pliegue = (a, b, color, op = 1) => `<path d="M${lado(a).join("L")}L${lado(b).reverse().join("L")}z" fill="${color}" opacity="${op}"/>`;
  const doblez = (a, b, color, op) => pliegue(a, b, color, op) + pliegue(-a, -b, color, op);

  // Volante: pétalos de tul que siguen el borde de la sobrefalda y crecen hacia abajo.
  const volante = (s) => {
    let d = "", i = 0, y = 270;
    const x = (alt) => { const k = Math.max(1, caida.findIndex((p) => p[1] > alt)), [a, b] = [caida[k - 1], caida[k]]; return a[0] + ((b[0] - a[0]) * (alt - a[1])) / (b[1] - a[1]); };
    const lista = [];
    while (y < 1700) { const r = Math.min(17 + (y - 270) * 0.08, 62), dx = (x(y + 6) - x(y - 6)) * 0.78; lista.push([CX + s * x(y) * 0.78, y, r, (Math.atan2(12, dx) * 180) / Math.PI, i++]); y += (r * 0.85 * 12) / Math.hypot(12, dx); }
    for (const [px, py, r, ang, j] of lista.reverse()) {
      const g = s > 0 ? ang : 180 - ang;
      d += `<g transform="translate(${n(px)} ${n(py)}) rotate(${n(g)}) scale(${n(r / 40 * 10) / 10} ${n((s * r) / 40 * 10) / 10})"><path d="M-34 24C-46-6-40-38-14-44-4-52 14-50 20-42 42-36 46-6 34 24 14 34-14 34-34 24z" fill="${j % 2 ? "#fff4f9" : "#ffe3ee"}"/><path d="M-26 18C-32-4-28-24-18-32M-4 22C-6-6-4-28 2-38M20 20C24-2 26-18 24-30" stroke="#f2a3c5" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
    }
    return d;
  };

  const perlas = (lista, r, c = "#fff") => lista.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join("");
  const manga = (s) => `<g transform="translate(${CX} 0) scale(${s} 1)"><path d="M72 112C96 92 134 104 142 136 150 170 126 198 100 194 82 190 76 170 80 150z" fill="url(#seda)"/><path d="M86 118C108 116 122 132 124 158M82 134C100 138 108 156 106 182M98 104C120 104 134 120 138 142" stroke="#a30d52" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/><path d="M96 110C112 108 124 116 130 126" stroke="#ff9cc6" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M84 184C98 200 122 196 136 176 140 184 138 194 128 200 112 210 92 206 84 196z" fill="#ffd6e7"/></g>`;
  const panel = (x, a) => `<rect x="${x}" y="-60" width="${a}" height="1040" rx="4"/><rect x="${x + 16}" y="-60" width="${a - 32}" height="1024" rx="3"/>`;

  return `<svg viewBox="0 -24 1440 1724" role="img" aria-label="Ilustración: un vestido fucsia de XV años en un maniquí, frente a un espejo que lo refleja ya puesto, visto de espaldas">
  <defs>
    <linearGradient id="seda" x1="0" x2="1"><stop offset="0" stop-color="#b20f5b"/><stop offset=".3" stop-color="#ef4a96"/><stop offset=".6" stop-color="#d81b74"/><stop offset="1" stop-color="#9c0b4d"/></linearGradient>
    <linearGradient id="sobre-izq" x1="0" x2="1"><stop offset="0" stop-color="#c0135f"/><stop offset=".6" stop-color="#ea3f8e"/><stop offset="1" stop-color="#f468a8"/></linearGradient>
    <linearGradient id="sobre-der" x1="1" x2="0"><stop offset="0" stop-color="#a80f55"/><stop offset=".6" stop-color="#da2478"/><stop offset="1" stop-color="#ee4a96"/></linearGradient>
    <linearGradient id="luna" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#fff1f7"/><stop offset="1" stop-color="#f7bfd7"/></linearGradient>
    <linearGradient id="marco" x1="0" x2="1"><stop offset="0" stop-color="#8e1450"/><stop offset=".3" stop-color="#5a0c33"/><stop offset="1" stop-color="#2b0f1e"/></linearGradient>
    <linearGradient id="busto" x1="0" x2="1"><stop offset="0" stop-color="#5b2440"/><stop offset=".45" stop-color="#3d162b"/><stop offset="1" stop-color="#200a16"/></linearGradient>
    <clipPath id="dentro"><ellipse cx="1030" cy="222" rx="122" ry="188"/></clipPath>
  </defs>

  <g fill="none" stroke="#f7bdd5" stroke-width="3">${[-830, -540, -250, 40, 330, 1210, 1500, 1790, 2080].map((x) => panel(x, 250)).join("")}</g>

  <g id="espejo">
    <ellipse cx="1030" cy="222" rx="140" ry="206" fill="url(#marco)"/><ellipse cx="1030" cy="222" rx="131" ry="197" fill="none" stroke="#e58ab2" stroke-width="3"/>
    <path d="M1030 20C1012 28 984 30 972 18 984 18 990 8 1002 4 1014 0 1024 6 1030 14 1036 6 1046 0 1058 4 1070 8 1076 18 1088 18 1076 30 1048 28 1030 20z" fill="#8e1450" stroke="#e58ab2" stroke-width="2.500"/><circle cx="1030" cy="4" r="11" fill="#d81b74" stroke="#e58ab2" stroke-width="2.500"/><circle cx="1026" cy="0" r="3" fill="#fff"/>
    <ellipse cx="1030" cy="222" rx="122" ry="188" fill="url(#luna)"/>
    <g clip-path="url(#dentro)">
      <path d="M940 20 880 420M968 20 906 420" stroke="#fff" stroke-width="16" opacity=".9"/>
      <g id="reflejo">
      <path d="M1000 262C960 282 906 312 880 440H1190C1160 312 1100 282 1060 262z" fill="url(#seda)"/>
      <path d="M1014 266C1000 310 980 350 974 440H1006C1008 370 1016 310 1022 266zM1046 266C1062 310 1082 350 1090 440H1058C1054 370 1044 310 1038 266z" fill="#a30d52" opacity=".55"/>
      <path d="M982 168C958 192 956 226 972 258M1078 168C1102 192 1104 226 1088 258" stroke="#ffd6e7" stroke-width="17" fill="none" stroke-linecap="round"/>
      <path d="M1016 104H1044V140C1056 146 1070 148 1080 154L1030 176 980 154C990 148 1004 146 1016 140z" fill="#c98a68"/><path d="M1016 122C1026 132 1036 132 1044 122V112H1016z" fill="#a4684a"/>
      <path d="M984 152Q1030 172 1076 152C1082 182 1066 218 1062 266Q1030 278 998 266C994 218 978 182 984 152z" fill="url(#seda)"/>
      <path d="M1016 172 1044 188M1044 172 1016 188M1017 192 1043 208M1043 192 1017 208M1019 212 1041 228M1041 212 1019 228M1020 232 1040 246M1040 232 1020 246" stroke="#ffd6e7" stroke-width="3.500" stroke-linecap="round"/>
      <path d="M988 150C966 140 946 156 950 176 954 192 976 194 988 180zM1072 150C1094 140 1114 156 1110 176 1106 192 1084 194 1072 180z" fill="#ea3f8e"/>
      <path d="M1030 258C1008 238 978 244 980 262 982 280 1012 278 1030 264 1048 278 1078 280 1080 262 1082 244 1052 238 1030 258z" fill="#ffd6e7"/><path d="M1026 264 1006 330 1024 322 1030 272 1036 322 1054 330 1034 264z" fill="#ffe9f2"/><circle cx="1030" cy="262" r="8" fill="#f2a3c5"/>
      <path d="M1030 62C1056 62 1068 82 1064 102 1060 120 1046 128 1030 128 1014 128 1000 120 996 102 992 82 1004 62 1030 62z" fill="#3a1a20"/>
      <path d="M1030 74C1048 74 1056 88 1053 101 1050 113 1040 118 1030 118 1020 118 1010 113 1007 101 1004 88 1012 74 1030 74z" fill="#54262c"/><path d="M1014 98C1018 84 1036 80 1046 92M1016 106C1024 96 1040 96 1046 106" stroke="#7d4040" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M998 78 994 50 1010 62 1018 42 1030 58 1042 42 1050 62 1066 50 1062 78Q1030 60 998 78z" fill="#fff" stroke="#ea3f8e" stroke-width="3" stroke-linejoin="round"/>${perlas([[994, 49], [1018, 40], [1042, 40], [1066, 49]], 5, "#d81b74")}
      </g>
      <path d="M1118 60 1060 420" stroke="#fff" stroke-width="26" opacity=".35"/>
    </g>
  </g>

  ${pliegue(-1, 1, "#d81b74")}
  ${doblez(0.05, 0.13, "#c2125f", 0.7)}${doblez(0.24, 0.31, "#bd1060", 0.75)}${doblez(0.42, 0.52, "#c2125f", 0.8)}${doblez(0.6, 0.8, "#a80e55", 0.75)}
  ${pliegue(-0.78, -1, "url(#sobre-izq)")}${pliegue(0.78, 1, "url(#sobre-der)")}
  ${doblez(0.84, 0.875, "#b01058", 0.75)}${doblez(0.92, 0.945, "#a00c4e", 0.7)}
  ${pliegue(-0.885, -0.905, "#ff9cc6", 0.8)}${pliegue(-0.955, -0.97, "#ff9cc6", 0.6)}${pliegue(0.885, 0.9, "#ff8abb", 0.5)}
  ${volante(-1)}${volante(1)}

  <g id="maniqui">
    <path d="M698 66H742V92C756 102 782 104 800 116L720 146 640 116C658 104 684 102 698 92z" fill="url(#busto)"/>
    <ellipse cx="720" cy="66" rx="22" ry="8" fill="#7a3557"/><path d="M712 64V46H728V64z" fill="#5b2440"/><circle cx="720" cy="36" r="14" fill="url(#busto)"/><circle cx="715" cy="31" r="4" fill="#c487a4"/>
    <path d="M644 114Q720 148 796 114C812 150 800 182 788 208 778 232 776 248 776 270Q720 296 664 270C664 248 662 232 652 208 640 182 628 150 644 114z" fill="url(#seda)"/>
    <path d="M690 134C676 180 684 230 692 278M750 134C764 180 756 230 748 278" stroke="#a30d52" stroke-width="4" fill="none" opacity=".75"/>
    <path d="M664 150C660 176 668 200 674 224" stroke="#ff9cc6" stroke-width="8" fill="none" stroke-linecap="round" opacity=".85"/>
    <path d="M720 248C716 216 700 200 700 176M720 248C724 216 740 200 740 176M720 230V160" stroke="#ffd6e7" stroke-width="3" fill="none" stroke-linecap="round"/>
    <g fill="#ffd6e7"><path d="M720 164q-11-12 0-26 11 14 0 26zM700 178q-14-6-12-22 14 7 12 22zM740 178q14-6 12-22-14 7-12 22zM706 206q-15-2-18-16 15 1 18 16zM734 206q15-2 18-16-15 1-18 16zM713 228q-13 0-18-12 14-1 18 12zM727 228q13 0 18-12-14-1-18 12z"/></g>
    ${perlas([[652, 120], [668, 126], [685, 131], [702, 134], [720, 135], [738, 134], [755, 131], [772, 126], [788, 120]], 5)}
    <path d="M662 256Q720 284 778 256L780 276Q720 306 660 276z" fill="#ffd6e7"/><path d="M660 276Q720 306 780 276" stroke="#f2a3c5" stroke-width="3" fill="none"/>
    <path d="M720 268 736 281 720 294 704 281z" fill="#fff"/><path d="M720 274 728 281 720 288 712 281z" fill="#d81b74"/>
    ${manga(1)}${manga(-1)}
  </g>
</svg>`;
};

/* Orilla de la falda: dos filas de tul que cierran la portada. */
const dibujarOrilla = () => {
  const fila = (y, r, desfase, a, b) => Array.from({ length: Math.ceil(1500 / (r * 1.5)) + 1 }, (_, i) => {
    const x = i * r * 1.5 - desfase, alto = r * (i % 3 === 1 ? 1.12 : 1);
    return `<path d="M${x - r} ${y - r}V${y}C${x - r} ${y + alto} ${x + r} ${y + alto} ${x + r} ${y}V${y - r}z" fill="${i % 2 ? a : b}"/><path d="M${x - r * 0.4} ${y - r * 0.5}q${-r * 0.12} ${r * 0.6} ${r * 0.04} ${r * 1.02}M${x + r * 0.3} ${y - r * 0.5}q${r * 0.16} ${r * 0.6} 0 ${r * 1.04}" stroke="#f2a3c5" stroke-width="2.500" fill="none" stroke-linecap="round"/>`;
  }).join("");
  // El listón une la falda con el tul.
  return `<svg viewBox="0 0 1440 96" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${fila(48, 44, 10, "#ffd6e7", "#ffc3dc")}${fila(20, 40, 36, "#fff4f9", "#ffe3ee")}<path d="M0-4H1440V7H0z" fill="#8e0a47"/></svg>`;
};
