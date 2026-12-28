/* Portada: una gema tallada. Cada faceta deja ver una escena de fiesta y recibe la luz según su inclinación.
   La talla se calcula con las medidas de TALLA; las escenas se dibujan una vez y se reutilizan. */
const dibujos = (() => {
  const n = (v) => Math.round(v * 10) / 10;
  const repetir = (veces, f) => Array.from({ length: veces }, (_, i) => f(i)).join("");
  const elipse = (x, y, rx, ry, color, extra = "") => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${color}" ${extra}/>`;

  // ---------- Piezas que se repiten en las escenas
  const foco = (x, y, r) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r * 4.2)}" fill="url(#halo)"/><path d="M${n(x - r * .45)} ${n(y - r * 1.7)}h${n(r * .9)}v${n(r)}h${n(-r * .9)}z" fill="#042a33"/>${elipse(x, y, r, r * 1.2, "#ffe2a0")}${elipse(x - r * .25, y - r * .2, r * .45, r * .6, "#fffaf0")}`;
  // Guirnalda de focos colgada entre dos puntos
  const guirnalda = (x1, y1, x2, y2, caida, focos, r) => {
    const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2 + caida * 2;
    const punto = (t) => [(1 - t) ** 2 * x1 + 2 * t * (1 - t) * cx + t * t * x2, (1 - t) ** 2 * y1 + 2 * t * (1 - t) * cy + t * t * y2];
    return `<path d="M${x1} ${y1}Q${cx} ${cy} ${x2} ${y2}" fill="none" stroke="#042a33" stroke-width="${n(r * .4)}"/>` +
      repetir(focos, (i) => { const [x, y] = punto((i + .5) / focos); return foco(x, y + r * 1.8, r); });
  };
  const copa = (x, y, s, vino = "#ffd98a") => `<g transform="translate(${n(x)} ${n(y)}) scale(${s})"><ellipse cy="60" rx="20" ry="5" fill="#c4f5f1"/><path d="M-2 8h4v52h-4z" fill="#e9fffd"/><path d="M-19-52C-21-14-14 10 0 10S21-14 19-52z" fill="#e9fffd" opacity=".55"/><path d="M-18-28C-17-6-10 6 0 6S17-6 18-28z" fill="${vino}"/><ellipse cy="-28" rx="18" ry="4" fill="#fff3d6"/><path d="M-13-46c-1 18 0 30 4 40" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>`;
  const flores = (x, y, s) => `<g transform="translate(${n(x)} ${n(y)}) scale(${s})"><path d="M-16 6h32l-6 40h-20z" fill="#f4fffd"/><path d="M4 6h12l-6 40H2z" fill="#a9dedd"/>` +
    [[-34, -8, 15, "#1b8088"], [34, -10, 15, "#0d5a66"], [-20, -30, 17, "#fff1ea"], [20, -32, 17, "#ff9a8c"], [0, -44, 17, "#1b8088"], [0, -16, 21, "#ff6f61"], [-30, -14, 11, "#ffd0c6"], [33, -14, 11, "#fff1ea"], [-2, -38, 11, "#ffd0c6"]]
      .map(([a, b, r, c]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="${c}"/><path d="M${a - r * .5} ${b + r * .15}q${r * .5} ${-r * .8} ${r} 0q${-r * .5} ${r * .7} ${-r * .8} ${r * .1}" fill="none" stroke="#042a33" stroke-opacity=".28" stroke-width="2.5"/>`).join("") + "</g>";
  // Mesa redonda con mantel
  const mesa = (x, y, s, detalle) => `<g transform="translate(${n(x)} ${n(y)}) scale(${s})"><ellipse cy="150" rx="172" ry="26" fill="#042a33" opacity=".45"/>` +
    '<path d="M-150 0C-150 60-162 110-168 146-140 162-118 138-92 152-66 166-40 144-10 156 18 168 44 144 74 154 104 164 134 142 168 146 162 110 150 60 150 0z" fill="#d8f7f4"/>' +
    '<path d="M-118 22c-2 50-8 90-14 126l28 2c4-44 4-84 2-122zM-46 36c0 44-4 82-10 116l34-2c4-40 4-78 0-112zM40 38c2 40 6 78 14 112l26 6c-6-44-10-84-14-122zM112 24c4 44 12 84 22 122l28 0c-10-46-18-88-22-132z" fill="#8fcfd0" opacity=".75"/>' +
    `${elipse(0, 0, 150, 40, "#f8fffe")}${detalle}</g>`;
  const puesto = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${elipse(0, 2, 34, 10, "#8fcfd0")}${elipse(0, 0, 34, 9.5, "#fff")}${elipse(0, 0, 23, 6, "#d8f7f4")}<path d="M-8-1 4-5 10 1-2 4z" fill="#ff6f61"/></g>`;
  const silla = (x, y, s, color = "#0a4854") => `<g transform="translate(${n(x)} ${n(y)}) scale(${s})"><path d="M-30 104V-34Q-30-56 0-56 30-56 30-34V104h-9V46h-42v58z" fill="${color}"/><path d="M-20 38v-68q0-14 20-14t20 14v68z" fill="#1b8088"/><path d="M-20-6h40v12h-40z" fill="${color}"/></g>`;
  const globo = (x, y, r, claro, medio, oscuro) => `<path d="M${n(x)} ${n(y + r * 1.2)}q${n(r * .3)} ${n(r)} ${n(-r * .1)} ${n(r * 2.2)}" stroke="#e9fffd" stroke-width="2" fill="none" opacity=".7"/>${elipse(x, y, r, r * 1.18, oscuro)}<path d="M${n(x - r * .13)} ${n(y + r * 1.3)}h${n(r * .26)}l${n(-r * .13)}${n(-r * .2)}z" fill="${oscuro}"/>${elipse(x - r * .1, y - r * .1, r * .86, r * 1.02, medio)}${elipse(x - r * .26, y - r * .32, r * .56, r * .66, claro, 'opacity=".75"')}<path d="M${n(x - r * .62)} ${n(y - r * .28)}q${n(r * .08)} ${n(-r * .46)} ${n(r * .44)} ${n(-r * .6)}" stroke="#fff" stroke-width="${n(r * .12)}" stroke-linecap="round" fill="none"/>`;

  // ---------- Escenas, todas en un cuadro de 400 x 400 con el motivo al centro (el salón usa 600 x 600)
  const ESCENAS = {
    salon: () => '<path d="M0 0H600V600H0z" fill="#63cfce"/><path d="M150 180H450V330H150z" fill="#d6faf5"/><circle cx="300" cy="286" r="120" fill="url(#halo)"/>' +
      '<path d="M150 318q30-40 62-14 24-44 58-8 30-30 56 4 34-38 62-4 30-20 62 22v14H150z" fill="#1b8088"/><path d="M150 330H450L640 600H-40z" fill="#2c979c"/>' +
      repetir(9, (i) => `<path d="M${n(168 + i * 33)} 330 ${n(-40 + i * 85)} 600" stroke="#7fe3e0" stroke-opacity=".4" stroke-width="2"/>`) + [348, 378, 424, 494].map((y) => `<path d="M0 ${y}H600" stroke="#7fe3e0" stroke-opacity=".4" stroke-width="2"/>`).join("") +
      // techo: láminas y vigas en perspectiva
      '<path d="M0 0H600V60L450 182H150L0 60z" fill="#0d5a66"/>' + repetir(6, (i) => `<path d="M${n(-60 + i * 144)} 0h26L${n(168 + i * 53)} 182h-10z" fill="#063b46"/>`) +
      '<path d="M0 34 600 34V54H0zM62 96H538V110H62zM112 142H488V152H112z" fill="#1b8088"/><path d="M0 60 150 182V196L0 86zM600 60 450 182V196L600 86z" fill="#042a33"/>' +
      '<path d="M44 90h30V470H44zM526 90h30V470h-30z" fill="#063b46"/><path d="M44 90h9V470h-9zM526 90h9V470h-9z" fill="#3fb0b3"/><path d="M144 186h14V350h-14zM442 186h14V350h-14z" fill="#0a4854"/>' +
      guirnalda(150, 176, 450, 176, 34, 9, 5) + guirnalda(60, 104, 540, 104, 58, 10, 8) +
      silla(150, 372, .42) + silla(238, 372, .42) + silla(368, 372, .42) + silla(456, 372, .42) + mesa(194, 384, .4, flores(0, -22, 1.1)) + mesa(412, 384, .4, flores(0, -22, 1.1)) +
      silla(172, 462, .92) + silla(428, 462, .92) + silla(300, 440, .8) +
      mesa(300, 488, 1.05, flores(0, -34, 1) + copa(-88, -42, .62) + copa(84, -42, .62) + puesto(-70, 12, 1) + puesto(66, 12, 1) + puesto(-4, 24, 1)),
    pastel: () => '<path d="M0 0H400V400H0z" fill="#2c979c"/><circle cx="200" cy="170" r="190" fill="url(#halo)"/><path d="M0 312H400V400H0z" fill="#0d5a66"/>' +
      elipse(200, 322, 128, 20, "#042a33", 'opacity=".5"') + '<path d="M184 300h32v18h-32z" fill="#c4f5f1"/>' + elipse(200, 302, 118, 17, "#f4fffd") +
      [[92, 236, 60], [66, 178, 56], [42, 124, 52]].map(([r, y, h], k) => `<path d="M${200 - r} ${y}V${y + h}q${r} ${r * .32} ${r * 2} 0V${y}z" fill="#fff8f2"/><path d="M${200 + r * .35} ${y}V${y + h + r * .15}q${r * .4}-2 ${r * .65}-${r * .15}V${y}z" fill="#bfe6e4"/>${elipse(200, y, r, r * .2, "#ffffff")}` +
        `<path d="M${200 - r} ${y}q${r} ${r * .4} ${r * 2} 0v14${repetir(6, (i) => `q${n(-r / 6)} ${i % 2 ? 8 : 26} ${n(-r / 3)} ${0}`)}z" fill="${k === 1 ? "#7fe3e0" : "#ff8a7c"}"/>`).join("") +
      [[-22, 0], [0, 5], [22, 0]].map(([a, b]) => `<path d="M${196 + a} ${84 + b}h8v36h-8z" fill="#7fe3e0"/><circle cx="${200 + a}" cy="${72 + b}" r="26" fill="url(#halo)"/><path d="M${200 + a} ${56 + b}q9 14 0 26-9-12 0-26z" fill="#ffd98a"/>`).join("") +
      '<circle cx="128" cy="240" r="9" fill="#ff6f61"/><circle cx="144" cy="248" r="7" fill="#ffd0c6"/><circle cx="262" cy="186" r="8" fill="#ff6f61"/>',
    // Cristal: el interior de la gema, sin motivo; llena las facetas del filo
    cristal: () => '<path d="M0 0H400V400H0z" fill="#4fc4c4"/><path d="M0 0H150L60 400H0zM230 0h70L210 400h-60z" fill="#a8eeea"/><path d="M300 0h100V400H250z" fill="#2c979c"/><path d="M150 0h30L95 400H70z" fill="#1b8088"/><circle cx="270" cy="150" r="26" fill="#fff3d6" opacity=".8"/><circle cx="120" cy="270" r="18" fill="#fff" opacity=".6"/>',
    luces: () => '<path d="M0 0H400V400H0z" fill="#2c979c"/><path d="M0 0H400V110L0 190z" fill="#1b8088"/><circle cx="90" cy="320" r="60" fill="#a8eeea" opacity=".3"/><circle cx="310" cy="250" r="50" fill="#a8eeea" opacity=".25"/>' +
      guirnalda(-20, 40, 420, 60, 34, 6, 16) + guirnalda(-30, 170, 430, 130, 46, 5, 25) + guirnalda(-20, 300, 420, 270, 30, 6, 15),
    pista: () => '<path d="M0 0H400V400H0z" fill="#063b46"/><path d="M200 120-40 400H70zM200 120 150 400h110zM200 120 340 400h120z" fill="#7fe3e0" opacity=".34"/><path d="M200 120 60 400h70zM200 120 270 400h60z" fill="#ff6f61" opacity=".42"/>' +
      '<path d="M100 262H300L440 400H-40z" fill="#0d5a66"/>' + repetir(4, (f) => repetir(8, (c) => {
        const y = [262, 282, 310, 350, 400], x = (k, yy) => 200 + (k - 4) * (25 + (yy - 262) * .254);
        return (f + c) % 2 ? "" : `<path d="M${n(x(c, y[f]))} ${y[f]}H${n(x(c + 1, y[f]))}L${n(x(c + 1, y[f + 1]))} ${y[f + 1]}H${n(x(c, y[f + 1]))}z" fill="${f % 2 ? "#7fe3e0" : "#4fc4c4"}"/>`;
      })) +
      '<path d="M198 0h4v70h-4z" fill="#c4f5f1"/><circle cx="200" cy="138" r="130" fill="url(#halo)" opacity=".7"/><circle cx="200" cy="138" r="72" fill="#1b8088"/>' + repetir(7, (f) => repetir(9, (c) => {
        const a = (-67 + f * 22) * Math.PI / 180, b = (-76 + c * 19) * Math.PI / 180, x = 200 + 70 * Math.cos(a) * Math.sin(b), y = 138 + 70 * Math.sin(a), l = Math.cos(a + .5) * Math.cos(b + .6), w = 17 * Math.cos(a) * Math.cos(b) + 2;
        return `<path d="M${n(x - w / 2)} ${n(y - 9)}h${n(w)}v18h${n(-w)}z" fill="${l > .86 ? "#ffffff" : l > .6 ? "#c4f5f1" : (f * 3 + c) % 7 === 0 ? "#ff8a7c" : l > .3 ? "#7fe3e0" : "#2c979c"}"/>`;
      })) + '<path d="M170 92l5 13 13 5-13 5-5 13-5-13-13-5 13-5z" fill="#fff"/>',
    brindis: () => '<path d="M0 0H400V400H0z" fill="#4fc4c4"/><circle cx="200" cy="150" r="200" fill="url(#halo)"/>' +
      `<g transform="rotate(13 150 210)">${copa(146, 206, 2.1)}</g><g transform="rotate(-13 250 210)">${copa(256, 206, 2.1, "#ff8a7c")}</g>` +
      '<path d="M201 46l7 22 22 7-22 7-7 22-7-22-22-7 22-7z" fill="#fff"/>' + [[176, 34, 5], [228, 40, 6], [160, 66, 4], [246, 74, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff3d6"/>`).join(""),
    globos: () => '<path d="M0 0H400V400H0z" fill="#a8eeea"/>' + globo(118, 170, 58, "#7fe3e0", "#2c979c", "#0d5a66") + globo(284, 160, 60, "#ffffff", "#d6faf5", "#7cc4c5") + globo(200, 110, 60, "#ffb3a8", "#ff6f61", "#cf4a40") + globo(168, 238, 56, "#ffffff", "#e9fffd", "#86cccc") + globo(246, 244, 58, "#4fc4c4", "#0d5a66", "#063b46"),
    plato: () => '<path d="M0 0H400V400H0z" fill="#0d5a66"/><path d="M0 60 400 0M0 200 400 140M0 340 400 280" stroke="#1b8088" stroke-width="10"/>' + elipse(206, 212, 132, 132, "#042a33", 'opacity=".45"') +
      '<circle cx="200" cy="200" r="130" fill="#f4fffd"/><circle cx="200" cy="200" r="130" fill="none" stroke="#7fe3e0" stroke-width="8"/><circle cx="200" cy="200" r="88" fill="#d8f7f4"/><circle cx="196" cy="196" r="84" fill="#fff"/>' +
      '<path d="M146 214c-6-40 30-66 62-52 30 12 34 48 12 66-24 20-68 18-74-14z" fill="#b8603f"/><path d="M152 206c0-28 28-46 52-36 18 8 22 26 14 38-14-22-42-22-66-2z" fill="#e08a5c"/><path d="M168 190l34-14M176 206l36-14" stroke="#7a3522" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M206 236c-4-18 16-30 32-22 18-4 28 16 16 28-14 14-44 12-48-6z" fill="#fff1d0"/><path d="M150 244c12-16 34-10 38 6-12 14-34 12-38-6zM232 176c4-18 26-22 34-8-4 16-24 22-34 8z" fill="#1f9a72"/><circle cx="246" cy="198" r="10" fill="#ff6f61"/><circle cx="260" cy="208" r="9" fill="#ff6f61"/>' +
      '<path d="M34 110v60q0 18 12 20v106h12V190q12-2 12-20v-60h-7v52h-8v-52h-6v52h-8v-52z" fill="#e9fffd"/><path d="M344 104q24 20 20 104h-10v88h-12z" fill="#e9fffd"/>',
    papel: () => '<path d="M0 0H400V400H0z" fill="#7fe3e0"/><path d="M-10 96Q200 140 410 84" stroke="#063b46" stroke-width="4" fill="none"/><path d="M-10 236Q200 284 410 226" stroke="#063b46" stroke-width="4" fill="none"/>' +
      [[8, 98, "#ff6f61"], [104, 110, "#f4fffd"], [200, 110, "#0d5a66"], [296, 100, "#ff8a7c"], [8, 240, "#0d5a66"], [104, 254, "#ff8a7c"], [200, 254, "#f4fffd"], [296, 242, "#1b8088"]].map(([x, y, c]) => `<path fill-rule="evenodd" d="M${x} ${y}h88v82${repetir(4, () => "q-11 18-22 0")}zM${x + 44} ${y + 18}l11 18-11 18-11-18zM${x + 16} ${y + 24}a8 8 0 1 0 .1 0zM${x + 72} ${y + 24}a8 8 0 1 0 .1 0zM${x + 22} ${y + 62}l8 8-8 8-8-8zM${x + 44} ${y + 62}l8 8-8 8-8-8zM${x + 66} ${y + 62}l8 8-8 8-8-8z" fill="${c}"/>`).join(""),
  };

  const HALO = '<radialGradient id="halo"><stop stop-color="#fff6dd" stop-opacity=".9"/><stop offset=".4" stop-color="#fff0c4" stop-opacity=".32"/><stop offset="1" stop-color="#eafff2" stop-opacity="0"/></radialGradient>';

  // ---------- Talla
  const TALLA = { mesa: .6, corona: .4, inclinacion: 27, giro: -9, radio: 480 };
  // Escena de cada faceta grande, empezando por la derecha y siguiendo el reloj: [escena, ampliación]
  const CORONA = [["brindis", .62], ["plato", .66], ["pastel", .68], ["pista", .68], ["globos", .62], ["luces", .62], ["papel", .6], ["luces", .55]];

  const gema = () => {
    const G = Math.PI / 180, { mesa: rm, corona: h, radio } = TALLA, inc = TALLA.inclinacion * G, giro = TALLA.giro * G;
    const p3 = (r, a, y) => [r * Math.cos(a * G), y, r * Math.sin(a * G)];
    const rs = .79, hs = h * (1 - (rs * Math.cos(22.5 * G) - rm) / (1 - rm));
    const T = (i) => p3(rm, i * 45, h), S = (i) => p3(rs, i * 45 + 22.5, hs), A = (i) => p3(1, i * 45, 0), B = (i) => p3(1, i * 45 + 22.5, 0);
    const plano = ([x, y, z]) => {
      const sy = z * Math.cos(inc) - y * Math.sin(inc), f = radio * (1 + .1 * (z * Math.sin(inc) + y * Math.cos(inc)));
      return [500 + f * (x * Math.cos(giro) - sy * Math.sin(giro)), 530 + f * (x * Math.sin(giro) + sy * Math.cos(giro))];
    };
    const trazo = (ps) => "M" + ps.map((p) => plano(p).map(n).join(" ")).join("L") + "z";
    const centro = (ps) => ps.map(plano).reduce(([a, b], [x, y]) => [a + x / ps.length, b + y / ps.length], [0, 0]);
    // Luz: inclinación de la faceta frente a un foco arriba a la izquierda, más el destello propio de cada corte
    const luz = (ps) => {
      const u = ps[1].map((v, k) => v - ps[0][k]), w = ps[2].map((v, k) => v - ps[0][k]);
      let q = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
      const m = Math.hypot(...q) * Math.sign(q[1]); q = q.map((v) => v / m);
      return -.62 * q[0] * 1.15 - .5 * q[2] * 1.15 + .2 * q[1];
    };
    let defs = "", dibujo = "", lineas = "";
    const faceta = (id, ps, escena, escala, brillo, fuerza = 1) => {
      const [cx, cy] = centro(ps), d = trazo(ps), l = Math.max(-1, Math.min(1, luz(ps) * 1.15 + brillo)) * fuerza;
      const pts = ps.map(plano), lado = escena === "salon" ? 300 : 200;
      defs += `<clipPath id="f-${id}"><path d="${d}"/></clipPath><linearGradient id="l-${id}" gradientUnits="userSpaceOnUse" x1="${n(pts[0][0])}" y1="${n(pts[0][1])}" x2="${n(pts[2][0])}" y2="${n(pts[2][1])}">` +
        (l > 0 ? `<stop stop-color="#fff" stop-opacity="${n(l * 9.5) / 10}"/><stop offset=".55" stop-color="#d6faf5" stop-opacity="${n(l * 4) / 10}"/><stop offset="1" stop-color="#7fe3e0" stop-opacity="${n(l * 1.5) / 10}"/>`
          : `<stop stop-color="#0d5a66" stop-opacity="${n(-l * 3) / 10}"/><stop offset=".5" stop-color="#063b46" stop-opacity="${n(-l * 6.5) / 10}"/><stop offset="1" stop-color="#042a33" stop-opacity="${n(-l * 9.5) / 10}"/>`) + "</linearGradient>";
      dibujo += `<g clip-path="url(#f-${id})"><use href="#e-${escena}" transform="translate(${n(cx)} ${n(cy)}) scale(${escala}) translate(${-lado} ${-lado})"/></g><path d="${d}" fill="url(#l-${id})"/>`;
      lineas += `<path d="${d}"/>`;
    };
    // Filo: triángulos pequeños junto a la cintura, con el color del cristal
    const TRUCO = [.34, -.3, .1, -.42, .42, -.12, .3, -.36, .16, .46, -.28, .4, -.2, .28, -.44, .12];
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8;
      faceta(`c${i}a`, [B(i), S(i), A(i)], "cristal", 1 + i % 3 * .3, TRUCO[i * 2], 1);
      faceta(`c${i}b`, [B(i), S(i), A(j)], "cristal", 1.5 - i % 2 * .4, TRUCO[i * 2 + 1], 1);
    }
    for (let i = 0; i < 8; i++) faceta(`k${i}`, [T(i), S((i + 7) % 8), A(i), S(i)], CORONA[i][0], CORONA[i][1], .06, .62);
    for (let i = 0; i < 8; i++) faceta(`e${i}`, [S(i), T(i), T((i + 1) % 8)], "luces", .8, [.2, .35, .15, .3, .3, .2, .35, .1][i], .7);
    const tabla = Array.from({ length: 8 }, (_, i) => T(i));
    faceta("t", tabla, "salon", 1.02, 0, 0);
    // Reflejos de las facetas del fondo, vistos a través de la mesa
    const fondo = plano([0, h, .04]);
    dibujo += '<g clip-path="url(#f-t)">' + repetir(8, (i) => {
      const a = plano(p3(rm * .99, i * 45 + 22.5, h)), b = plano(p3(rm * .99, i * 45 + 45, h));
      return `<path d="M${fondo.map(n).join(" ")}L${a.map(n).join(" ")} ${b.map(n).join(" ")}z" fill="${i % 3 ? "#fff" : "#063b46"}" opacity="${[.05, .13, .04, .1, .16, .2, .1, .12][i]}"/>`;
    }) + `<path d="${trazo([p3(.6, 158, h), p3(.6, 205, h), p3(.6, 262, h), p3(.3, 262, h)])}" fill="#fff" opacity=".2"/></g>`;
    const cintura = Array.from({ length: 16 }, (_, i) => p3(1, i * 22.5, 0)), grueso = cintura.map(([x, , z]) => [x, -.075, z]);
    const destello = (x, y, r) => `<path d="M${n(x)} ${n(y - r)}Q${n(x)} ${n(y)} ${n(x + r)} ${n(y)} ${n(x)} ${n(y)} ${n(x)} ${n(y + r)} ${n(x)} ${n(y)} ${n(x - r)} ${n(y)} ${n(x)} ${n(y)} ${n(x)} ${n(y - r)}z" fill="#fff"/>`;
    const [d1, d2, d3] = [T(5), S(3), A(1)].map(plano);
    return `<svg viewBox="8 100 984 900" role="img" aria-label="Ilustración de una gema aguamarina cuyas facetas muestran una mesa, luces, un pastel y una pista de baile"><defs>${HALO}` +
      Object.entries(ESCENAS).map(([id, f]) => `<g id="e-${id}">${f()}</g>`).join("") + `${defs}</defs><g id="talla"><path d="${trazo(grueso)}" fill="#1b8088" stroke="#7fe3e0" stroke-width="2"/>${dibujo}` +
      `<g fill="none" stroke="#f4fffd" stroke-width="2.2" stroke-linejoin="round" stroke-opacity=".8">${lineas}</g>${destello(...d1, 60)}${destello(...d2, 30)}${destello(...d3, 38)}</g></svg>`;
  };

  const escena = (id, x, y, ancho, alto) => `<svg viewBox="${x} ${y} ${ancho} ${alto}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><use href="#e-${id}"/></svg>`;
  const recorte = () => '<svg viewBox="8 100 984 900" aria-hidden="true"><use href="#talla"/></svg>';
  return { gema, escena, recorte };
})();

const ICONO_WHATSAPP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.1-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-1.5-.7-2.4-1.3-3.4-3-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s1 2.5 1.1 2.7c.1.2 1.9 2.9 4.6 4.1 1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>';
