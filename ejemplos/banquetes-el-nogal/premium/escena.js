// La mesa de nogal: el objeto de Banquetes El Nogal. Se alarga con los invitados,
// recibe los platos elegidos y es el camino entre secciones. Los datos viven en datos.js.
(() => {
  const raiz = document.documentElement, lienzo = document.querySelector("#lienzo");
  if (!lienzo || !raiz.classList.contains("con3d")) return;
  const { M4, Resorte, suave, tramo, mezclar, mezclar3, sujetar, color, bloque, esfera, tubo, cilindro, unir } = Motor;
  const estado = Pagina.estado, calma = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let motor = null;
  try { motor = Motor.crear(lienzo, { nitidez: innerWidth < 860 ? 1.75 : 2 }); } catch (e) { console.warn(e); }
  if (!motor) { raiz.classList.remove("con3d"); raiz.classList.add("sin3d"); return; }

  /* ---------- Formas ---------- */
  // Perfil [radio, altura] que gira sobre el eje Y: loza, copas, jarras.
  function torno(perfil, lados = 32) {
    const p = [], n = [], i = [], N = perfil.length;
    // El sentido del perfil decide hacia dónde mira la superficie.
    const vuelta = [...perfil, [0, perfil[N - 1][1]], [0, perfil[0][1]]];
    const signo = Math.sign(vuelta.reduce((t, [x, y], k) => { const [u, v] = vuelta[(k + 1) % vuelta.length]; return t + x * v - u * y; }, 0)) || 1;
    const normales = perfil.map((_, k) => {
      const a = perfil[Math.max(0, k - 1)], b = perfil[Math.min(N - 1, k + 1)], x = b[1] - a[1], y = a[0] - b[0], l = Math.hypot(x, y) || 1;
      return [(signo * x) / l, (signo * y) / l];
    });
    for (let s = 0; s <= lados; s++) {
      const t = (s / lados) * 2 * Math.PI, c = Math.cos(t), d = Math.sin(t);
      perfil.forEach(([r, y], k) => { p.push(r * c, y, r * d); n.push(normales[k][0] * c, normales[k][1], normales[k][0] * d); });
      if (s < lados) for (let k = 0; k < N - 1; k++) { const q = s * N + k; i.push(q, q + 1, q + N, q + 1, q + N + 1, q + N); }
    }
    return { p, n, i };
  }
  const mover = (m, [x, y, z]) => ({ p: m.p.map((v, k) => v + [x, y, z][k % 3]), n: m.n, i: m.i });
  let semilla = 7;
  const azar = () => ((semilla = (semilla * 16807) % 2147483647) / 2147483647);
  const entre = (a, b) => a + (b - a) * azar();

  /* ---------- Medidas, en metros ---------- */
  const ALTO = 0.75, ANCHO = 1.1, PASO = 0.62, MAX_TRAMOS = 24;
  const zTramo = (k) => -0.42 - PASO * k;
  const subir = (m) => motor.malla(m);

  /* ---------- Mesa y lugares ---------- */
  const tablas = [0, 1].map((par) => subir(unir(...[0, 1, 2, 3, 4].filter((k) => k % 2 === par).map((k) => bloque([0.216, 0.05, 1], 0.008, [(k - 2) * 0.22, 0, 0])))));
  const patas = subir(unir(...[-1, 1].flatMap((s) => [bloque([0.07, ALTO - 0.05, 0.09], 0.012, [s * 0.38, (ALTO - 0.05) / 2, 0])]), bloque([0.86, 0.06, 0.07], 0.012, [0, 0.62, 0]), bloque([0.7, 0.05, 0.05], 0.012, [0, 0.2, 0])));
  const PLATO = [[0, 0.006], [0.085, 0.006], [0.1, 0.012], [0.128, 0.022], [0.132, 0.024], [0.128, 0.017], [0.09, 0.002], [0, 0]];
  const BASE = [[0, 0.004], [0.13, 0.004], [0.16, 0.012], [0.163, 0.01], [0.13, 0], [0, 0]];
  const COPA = [[0, 0.004], [0.032, 0.004], [0.034, 0.002], [0.006, 0.01], [0.005, 0.085], [0.018, 0.098], [0.036, 0.13], [0.038, 0.165], [0.031, 0.205]];
  const pares = (f) => unir(...[-1, 1].flatMap(f));
  const lugar = {
    base: subir(pares((s) => [mover(torno(BASE), [s * 0.37, 0, 0])])),
    plato: subir(pares((s) => [mover(torno(PLATO), [s * 0.37, 0.008, 0])])),
    servilleta: subir(pares((s) => [bloque([0.17, 0.014, 0.055], 0.006, [s * 0.37, 0.028, 0]), bloque([0.026, 0.02, 0.063], 0.006, [s * 0.36, 0.03, 0])])),
    cubierto: subir(pares((s) => [0.185, -0.185, -0.205].flatMap((z) => [bloque([0.19, 0.005, 0.011], 0.002, [s * 0.385, 0.004, z * s]), bloque([0.05, 0.005, 0.021], 0.002, [s * 0.3, 0.004, z * s])]))),
    copa: subir(pares((s) => [mover(torno(COPA, 20), [s * 0.22, 0, 0.2])])),
    silla: subir(pares((s) => [
      bloque([0.42, 0.045, 0.42], 0.02, [s * 0.83, 0.45, 0]),
      ...[-1, 1].flatMap((z) => [tubo([s * 0.66, 0, z * 0.17], [s * 0.66, 0.44, z * 0.17], 0.016, 8), tubo([s * 1.03, 0, z * 0.18], [s * 1.05, 0.95, z * 0.18], 0.017, 8)]),
      ...[0.62, 0.75, 0.88].map((y) => bloque([0.022, 0.07, 0.36], 0.008, [s * 1.045, y, 0])),
    ])),
  };

  /* ---------- Centros de mesa ---------- */
  const petalos = [], hojitas = [];
  for (let k = 0; k < 15; k++) {
    const a = k * 2.4, r = 0.02 + 0.075 * Math.sqrt(k / 15), y = 0.2 - r * 0.7 + entre(-0.01, 0.01);
    (k % 4 === 3 ? hojitas : petalos).push(esfera(k % 4 === 3 ? 0.02 : entre(0.02, 0.031), [Math.cos(a) * r, y, Math.sin(a) * r], 10, 7));
  }
  const centro = {
    florero: subir(torno([[0, 0], [0.04, 0], [0.058, 0.04], [0.05, 0.09], [0.034, 0.12], [0.042, 0.14]], 24)),
    flores: subir(unir(...petalos)), hojas: subir(unir(...hojitas)),
    vela: subir(unir(torno([[0, 0.09], [0.02, 0.09], [0.02, 0]], 16), mover(torno([[0, 0.05], [0.015, 0.04], [0.02, 0.01], [0.045, 0.006], [0.045, 0], [0, 0]], 20), [0, -0.005, 0]))),
    llama: subir(torno([[0, 0], [0.007, 0.008], [0.008, 0.016], [0, 0.036]], 10)),
  };
  const nueces = subir(unir(...[[-0.13, -0.05], [0.12, 0.03], [0.14, -0.02], [-0.11, 0.06]].map(([x, z]) => esfera(0.018, [x, 0.016, z], 12, 8))));

  /* ---------- El nogal ---------- */
  const rama = (a, b, r) => tubo(a, b, r, 10);
  const tronco = subir(unir(torno([[0.32, 0], [0.22, 0.14], [0.17, 0.6], [0.15, 1.5], [0.13, 2.2]], 16), rama([0, 2.05, 0], [1.05, 3.15, 0.5], 0.075), rama([0, 2.1, 0], [-0.8, 3.2, 0.1], 0.07), rama([0, 2.1, 0], [0.2, 3.5, -0.6], 0.07), rama([0.5, 2.6, 0.25], [1.5, 2.95, -0.2], 0.04)));
  const NUBES = [[1.1, 3.2, 0.5, 0.75], [1.75, 3.0, -0.1, 0.55], [-0.9, 3.3, 0.1, 0.8], [0.1, 3.7, -0.5, 0.9], [0.4, 3.75, 0.45, 0.75], [-0.4, 3.0, 0.75, 0.55], [-1.5, 3.0, -0.3, 0.55], [0.9, 3.45, -0.8, 0.65]];
  const hojas = [0, 1].map((par) => {
    const m = { p: [], n: [], i: [] };
    for (const [cx, cy, cz, r] of NUBES) for (let k = 0; k < 150; k++) {
      const u = entre(-1, 1), t = entre(0, 6.283), q = Math.sqrt(1 - u * u), d = [q * Math.cos(t), u, q * Math.sin(t)], R = r * entre(0.72, 1.08);
      const c = [cx + d[0] * R, cy + d[1] * R * 0.72, cz + d[2] * R], v = [entre(-1, 1), entre(-0.9, 0.1), entre(-1, 1)], l = Math.hypot(...v), e = v.map((x) => (x / l) * 0.13);
      const w = [d[1] * e[2] - d[2] * e[1], d[2] * e[0] - d[0] * e[2], d[0] * e[1] - d[1] * e[0]].map((x) => x * 0.34);
      if (k % 2 !== par) continue;
      const b = m.p.length / 3;
      m.p.push(...c.map((x, j) => x - e[j]), ...c.map((x, j) => x + w[j]), ...c.map((x, j) => x + e[j]), ...c.map((x, j) => x - w[j]));
      for (let j = 0; j < 4; j++) m.n.push(...d);
      m.i.push(b, b + 1, b + 2, b, b + 2, b + 3);
    }
    return subir(m);
  });
  const follaje = subir(unir(...NUBES.map(([x, y, z, r]) => { const m = esfera(1, [0, 0, 0], 18, 12); return { p: m.p.map((v, k) => v * [r * 0.74, r * 0.52, r * 0.74][k % 3] + [x, y, z][k % 3]), n: m.n, i: m.i }; })));
  const NOGAL = [-1.75, 0, -2.5];

  /* ---------- Guirnalda de luces ---------- */
  const hilos = [], focos = [];
  const POSTE = [[1.9, 2.75, -4.2], [1.9, 2.75, -8.8]], RAMA = [[-0.6, 3.1, -2.2], [-1.9, 2.75, -7]];
  for (const [a, b] of [[POSTE[0], RAMA[0]], [POSTE[0], RAMA[1]], [POSTE[1], RAMA[1]]]) {
    let previo = a;
    for (let k = 1; k <= 14; k++) {
      const t = k / 14, q = a.map((v, j) => mezclar(v, b[j], t)); q[1] -= Math.sin(t * Math.PI) * 0.45;
      hilos.push(tubo(previo, q, 0.006, 5)); if (k < 14) focos.push(esfera(0.042, [q[0], q[1] - 0.05, q[2]], 10, 8)); previo = q;
    }
  }
  const guirnalda = { hilo: subir(unir(...hilos, ...[...POSTE, RAMA[1]].map(([x, y, z]) => tubo([x, 0, z], [x, y, z], 0.028, 10)))), focos: subir(unir(...focos)) };

  /* ---------- Platos servidos ---------- */
  const LOZA = "#fbf8f1", BARRO = "#a5502c", MADERA = "#7a4527", NUEZ = "#a8703d";
  const TAZON = [[0, 0.03], [0.06, 0.035], [0.105, 0.07], [0.118, 0.1], [0.124, 0.1], [0.11, 0.05], [0.06, 0.008], [0.05, 0], [0, 0]];
  const PLATON = [[0, 0.014], [0.12, 0.014], [0.165, 0.032], [0.17, 0.03], [0.13, 0.004], [0, 0]];
  const disco = (r, y) => torno([[0, y + 0.006], [r * 0.7, y + 0.005], [r, y]], 28);
  const regar = (n, radio, alto, hacer) => unir(...Array.from({ length: n }, (_, k) => { const a = k * 2.4, r = radio * Math.sqrt((k + 0.4) / n); return hacer(Math.cos(a) * r, alto + (1 - r / radio) * 0.02, Math.sin(a) * r, k); }));
  const trozos = (n, t, alto = 0.03, radio = 0.105) => regar(n, radio, alto, (x, y, z) => bloque([t * entre(0.9, 1.4), t * 0.75, t * entre(0.8, 1.2)], t * 0.25, [x, y, z], 2));
  const bolas = (n, t, alto, radio = 0.09) => regar(n, radio, alto, (x, y, z) => esfera(t * entre(0.8, 1.15), [x, y, z], 9, 6));
  const HACER = {
    tazon: (c, d) => [[torno(TAZON), LOZA], [disco(0.112, 0.082), c], [bolas(7, 0.013, 0.09, 0.06), d]],
    guiso: (c, d) => [[torno(TAZON), BARRO], [disco(0.112, 0.08), c], [trozos(11, 0.032, 0.088, 0.085), d]],
    platon: (c, d) => [[torno(PLATON), LOZA], [trozos(13, 0.045), c], [bolas(12, 0.011, 0.062, 0.1), d]],
    filetes: (c, d) => [[torno(PLATON), LOZA], [unir(...[0, 1, 2, 3, 4, 5].map((k) => bloque([0.17, 0.032, 0.03], 0.012, [0, 0.04, -0.09 + k * 0.036], 2))), c], [bolas(9, 0.014, 0.05, 0.13), d]],
    monte: (c, d) => [[torno(PLATON), LOZA], [torno([[0, 0.085], [0.05, 0.075], [0.1, 0.045], [0.125, 0.016]], 28), c], [bolas(16, 0.008, 0.062, 0.085), d]],
    hojas: (c, d) => [[torno(TAZON), MADERA], [regar(26, 0.1, 0.095, (x, y, z) => { const m = esfera(1, [0, 0, 0], 8, 6); const g = [entre(0.022, 0.036), 0.01, entre(0.02, 0.034)]; return { p: m.p.map((v, k) => v * g[k % 3] + [x, y, z][k % 3]), n: m.n, i: m.i }; }), c], [bolas(9, 0.013, 0.106, 0.08), d]],
    jarra: (c) => [[cilindro([0, 0.006, 0], [0, 0.15, 0], 0.052, 24), c], [torno([[0.05, 0], [0.058, 0.02], [0.057, 0.15], [0.045, 0.2], [0.05, 0.225]], 24), "#ffffff", "vidrio"], [unir(tubo([0.055, 0.18, 0], [0.095, 0.15, 0], 0.007, 8), tubo([0.095, 0.15, 0], [0.09, 0.07, 0], 0.007, 8), tubo([0.09, 0.07, 0], [0.056, 0.05, 0], 0.007, 8)), "#e6f1f0"]],
    olla: (c) => [[unir(torno([[0, 0], [0.055, 0], [0.092, 0.05], [0.09, 0.11], [0.06, 0.145], [0.07, 0.165], [0.062, 0.163], [0.05, 0.145]], 28), ...[-1, 1].map((s) => tubo([s * 0.085, 0.12, 0], [s * 0.115, 0.09, 0], 0.01, 8))), BARRO], [disco(0.058, 0.148), c]],
    pastel: (c, d) => [[torno([[0, 0.1], [0.14, 0.1], [0.142, 0.094], [0.02, 0.085], [0.016, 0.02], [0.06, 0.006], [0.06, 0], [0, 0]], 32), LOZA], [cilindro([0, 0.1, 0], [0, 0.185, 0], 0.108, 36), c], [cilindro([0, 0.137, 0], [0, 0.147, 0], 0.1095, 36), "#fff3dc"], [unir(...Array.from({ length: 9 }, (_, k) => esfera(0.015, [Math.cos(k * 0.698) * 0.085, 0.192, Math.sin(k * 0.698) * 0.085], 9, 6))), d]],
    pan: (c, d) => [[bloque([0.32, 0.018, 0.24], 0.008, [0, 0.01, 0]), MADERA], [unir(...[[-0.085, -0.05], [0, -0.055], [0.085, -0.05], [-0.045, 0.045], [0.045, 0.045]].map(([x, z]) => { const m = esfera(1, [0, 0, 0], 16, 10); return { p: m.p.map((v, k) => v * [0.046, 0.036, 0.05][k % 3] + [x, 0.045, z][k % 3]), n: m.n, i: m.i }; })), c], [unir(...[[-0.085, -0.05], [0, -0.055], [0.085, -0.05], [-0.045, 0.045], [0.045, 0.045]].map(([x, z]) => esfera(0.012, [x, 0.08, z], 8, 6))), d]],
  };
  const menu = typeof MENU === "undefined" ? [] : MENU;
  const servidos = menu.filter((m) => HACER[m.pieza?.tipo]).map((m, k) => ({
    id: m.id, z: -0.42 - k * 0.42, r: new Resorte(0, 150, 15),
    partes: HACER[m.pieza.tipo](m.pieza.a, m.pieza.b || NUEZ).map(([malla, a, material = "esmalte"]) => ({ malla: subir(malla), a: color(a), material })),
  }));

  /* ---------- Sarape ---------- */
  function tejer(w, h, dibujar) { const c = Object.assign(document.createElement("canvas"), { width: w, height: h }); dibujar(c.getContext("2d")); return motor.lienzoVivo(c).t; }
  const RAYAS = [["#1d2a6b", 10], ["#ffffff", 3], ["#d6246b", 12], ["#f0532d", 9], ["#ffb629", 9], ["#fff1c9", 4], ["#19a08d", 12], ["#0c5d5b", 6], ["#ffffff", 3], ["#6b2a8c", 9], ["#d6246b", 7], ["#ffb629", 5]];
  const rayar = (x, w, h, y = 0) => {
    const total = RAYAS.reduce((s, [, a]) => s + a, 0) * 2; let q = 0;
    for (const [c, a] of [...RAYAS, ...RAYAS.slice().reverse()]) { x.fillStyle = c; const d = (a / total) * w; x.fillRect(q, y, d + 1, h); q += d; }
  };
  const sarape = tejer(512, 8, (x) => rayar(x, 512, 8));
  const colgante = tejer(512, 512, (x) => {
    rayar(x, 512, 440); x.globalCompositeOperation = "source-over";
    for (let k = 0; k < 64; k++) { x.save(); x.beginPath(); x.rect(k * 8 + 1, 430, 5, 60 + (k % 3) * 8); x.clip(); rayar(x, 512, 82, 430); x.restore(); }
  });
  const rombo = tejer(256, 256, (x) => ["#1d2a6b", "#ffffff", "#d6246b", "#ffb629", "#19a08d", "#1d2a6b", "#fff1c9"].forEach((c, k) => {
    const s = 128 - k * 17; x.fillStyle = c; x.beginPath();
    for (let j = 0; j <= 8; j++) x.lineTo(128 - s + (s / 8) * j, 128 - (s / 8) * j), j < 8 && x.lineTo(128 - s + (s / 8) * (j + 1), 128 - (s / 8) * j);
    for (let j = 0; j <= 8; j++) x.lineTo(128 + (s / 8) * j, 128 - s + (s / 8) * j), j < 8 && x.lineTo(128 + (s / 8) * (j + 1), 128 - s + (s / 8) * j);
    for (let j = 0; j <= 8; j++) x.lineTo(128 + s - (s / 8) * j, 128 + (s / 8) * j), j < 8 && x.lineTo(128 + s - (s / 8) * (j + 1), 128 + (s / 8) * j);
    for (let j = 0; j <= 8; j++) x.lineTo(128 - (s / 8) * j, 128 + s - (s / 8) * j), j < 8 && x.lineTo(128 - (s / 8) * (j + 1), 128 + s - (s / 8) * j);
    x.fill();
  }));

  /* ---------- Colores ---------- */
  const C = Object.fromEntries(Object.entries({ nogal: "#6b3a20", nogal2: "#7d4729", silla: "#4a2615", loza: "#fdfaf3", latonA: "#d9a441", metal: "#d9dde0", cera: "#fff4da", llama: "#ffc14d", vidrio: "#ffffff", tronco: "#5b4334", hoja1: "#4f8a3c", hoja2: "#79ad45", hojaHonda: "#2f5f32", negro: "#20120c", foco: "#ffdf8e", tela: "#fffdf8" }).map(([k, v]) => [k, color(v)]));
  const CIELOS = {
    atardecer: { fondo: color("#ffbf94"), noche: 0.35 },
    manana: { fondo: color("#bfe0f0"), noche: 0 },
    tarde: { fondo: color("#f7a98a"), noche: 0.6 },
    noche: { fondo: color("#1e2659"), noche: 1 },
  };

  /* ---------- Poses ---------- */
  const angosto = () => innerWidth <= 860;
  const G = Math.PI / 180;
  const taller = document.querySelector(".taller"), tope = () => parseFloat(getComputedStyle(raiz).getPropertyValue("--tope")) || 0;
  // En el celular la mesa ocupa una franja de 40 % arriba; el lienzo sigue midiendo toda la pantalla.
  const franja = () => (tope() + innerHeight * 0.2) / motor.alto;
  // Portada en celular: la mesa y el nogal caben justo entre el texto y las opciones.
  const hueco = () => {
    const a = document.querySelector(".portada h1 + p").getBoundingClientRect().bottom + scrollY, b = document.querySelector(".portada .etiqueta + .fichas").getBoundingClientRect().top + scrollY - 34;
    return { objetivo: [0.35, 2.2, -1.9], giro: 32 * G, inclinacion: 10 * G, distancia: motor.distanciaPara(5.5, Math.max(b - a, 160), 0.6), cx: 0.5, cy: (a + b) / 2 / motor.alto };
  };
  const POSES = {
    portada: () => angosto() ? hueco() : { objetivo: [-0.1, 1.45, -1.9], giro: 34 * G, inclinacion: 11 * G, distancia: 8.6, cx: 0.71, cy: 0.57 },
    comida: () => ({ objetivo: [0.1, 0.8, -0.95], giro: 60 * G, inclinacion: 38 * G, distancia: angosto() ? 4.4 : 2.9, cx: angosto() ? 0.5 : 0.74, cy: angosto() ? 0.28 : 0.5 }),
    montaje: () => ({ objetivo: [0, 0.88, -2.3], giro: 16 * G, inclinacion: 21 * G, distancia: angosto() ? 7.4 : 4.6, cx: angosto() ? 0.5 : 0.74, cy: angosto() ? 0.3 : 0.56 }),
    mesa: () => ({ objetivo: [0, 0.8, -1.75], giro: 31 * G, inclinacion: (angosto() ? 30 : 33) * G, distancia: angosto() ? 13.4 : 6.1, cx: angosto() ? 0.5 : 0.76, cy: angosto() ? franja() + 0.015 : 0.54 }),
    plato: (z) => ({ ...POSES.mesa(), objetivo: [0, 0.82, z], inclinacion: 38 * G, distancia: angosto() ? 5.6 : 2.9 }),
    noche: () => ({ ...POSES.mesa(), objetivo: [-0.1, 1.55, -2.0], giro: 33 * G, inclinacion: 12 * G, distancia: angosto() ? 21 : 8.8 }),
  };
  const mezclarPose = (a, b, t) => { const r = {}; for (const k in b) r[k] = Array.isArray(b[k]) ? mezclar3(a[k], b[k], t) : mezclar(a[k], b[k], t); return r; };

  /* ---------- Estado animado ---------- */
  // Con 20 invitados ya caben los 12 platillos; de ahí crece hasta perderse a lo lejos.
  const tramos = () => Math.round(sujetar(9 + ((estado.invitados - 20) / 280) * 15, 9, MAX_TRAMOS));
  const largo = new Resorte(tramos(), 60, 13), flores = new Resorte(0, 90, 16), luces = new Resorte(0, 60, 15), mantel = new Resorte(0, 90, 18);
  let cielo = structuredClone(CIELOS.atardecer), tinte = null, servilleta = null, pose = null, destacado = null, hasta = 0, asoma = calma ? 0 : 1, pedido = 0, ultimo = 0;
  const estaciones = [...document.querySelectorAll("[data-estacion]")];
  const enTaller = () => scrollY >= taller.offsetTop - tope() - 2;

  function poseDeScroll() {
    const topes = estaciones.map((e) => e.offsetTop), y = scrollY, P = POSES;
    let k = 0; while (k < topes.length - 1 && y >= topes[k + 1]) k++;
    const de = P[estaciones[k].dataset.estacion]();
    if (k === topes.length - 1) return de;
    const t = suave(tramo((y - topes[k]) / (topes[k + 1] - topes[k]), 0.18, 0.92));
    return mezclarPose(de, P[estaciones[k + 1].dataset.estacion](), calma ? Math.round(t) : t);
  }
  function metas() {
    largo.meta = tramos();
    const hay = (id) => estado.elegidos.has(id);
    flores.meta = !estado.elegidos.size || hay("centros") ? 1 : 0;
    luces.meta = !estado.elegidos.size || hay("luces") || estado.hora >= 18 ? 1 : 0;
    mantel.meta = hay("mantel") ? 1 : 0;
    for (const s of servidos) {
      const m = hay(s.id) ? 1 : 0;
      if (m && !s.r.meta && s.lista) { destacado = s; hasta = performance.now() + 1500; }
      s.r.meta = m; s.lista = true;
    }
    if (calma) for (const r of [largo, flores, luces, mantel, ...servidos.map((s) => s.r)]) r.fijar(r.meta);
  }
  const metaCielo = () => !estado.hora ? CIELOS.atardecer : CIELOS[estado.hora < 14 ? "manana" : estado.hora < 18 ? "tarde" : "noche"];
  const metaPose = (ahora) => {
    if (!enTaller()) return poseDeScroll();
    if (destacado && ahora < hasta && !calma) return POSES.plato(destacado.z);
    destacado = null;
    return estado.hora ? POSES.noche() : POSES.mesa();
  };

  const orbitas = [...document.querySelectorAll(".toque")].map((zona) => Motor.orbita(zona, {
    despertar: () => despertar(), limite: 0.25, tope: [-0.9, 0.9],
    alTocar(x, y) {
      const r = lienzo.getBoundingClientRect(), rayo = motor.rayo(x - r.left, y - r.top);
      let cerca = Infinity, quien = null;
      for (const s of servidos) if (s.r.meta) { const d = motor.toca(rayo, [0, ALTO + 0.1, s.z], [0.17, 0.12, 0.17]); if (d < cerca) { cerca = d; quien = s; } }
      if (quien) { destacado = quien; hasta = performance.now() + 1800; Pagina.senalar?.(quien.id); despertar(); }
    },
  }));
  const orbita = { get giro() { return orbitas.reduce((t, o) => t + o.giro, 0); }, get inclinacion() { return orbitas.reduce((t, o) => t + o.inclinacion, 0); }, paso: (dt) => orbitas.forEach((o) => o.paso(dt)), quieto: () => orbitas.every((o) => o.quieto()) };

  /* ---------- Un cuadro ---------- */
  function pintar() {
    const W = motor.ancho, H = motor.alto, n = largo.valor, L = n * PASO + 0.24, N = cielo.noche;
    const p = { ...pose, giro: pose.giro + orbita.giro + asoma * 0.32, inclinacion: sujetar(pose.inclinacion + orbita.inclinacion, 0.03, 1.3), fov: 0.6 };
    motor.mirar({ ...p, distancia: p.distancia, cx: p.cx * W, cy: p.cy * H });
    const o = [], poner = (malla, matriz, a, mas) => o.push({ malla, matriz, material: "esmalte", a, ...mas }), en = (x, y, z, e = 1, g = 0) => M4.de([x, y, z], e, g);
    o.push({ material: "sombra", matriz: M4.de([0, 0, -L / 2], [1, 1, 4]), a: mezclar3(C.negro, cielo.fondo, 0.1), alfa: 0.38, cajas: [[0, -L / 2, 0.45, 1]], medida: [1.9, L] });
    o.push({ material: "sombra", matriz: M4.de([NOGAL[0], 0.002, NOGAL[2]]), a: C.negro, alfa: 0.22, cajas: [[NOGAL[0], NOGAL[2], 0.6, 1]], medida: [1.6, 1.4] });
    // Mesa
    tablas.forEach((t, k) => poner(t, M4.de([0, ALTO - 0.025, -L / 2], [1, 1, L]), k ? C.nogal2 : C.nogal, { mate: 0.35 }));
    for (let z = 0.3; z < L; z += 2.4) poner(patas, en(0, 0, -Math.min(z, L - 0.3)), C.nogal, { mate: 0.6 });
    poner(patas, en(0, 0, -L + 0.3), C.nogal, { mate: 0.6 });
    if (mantel.valor > 0.01) { const m = mantel.valor; poner(tela, M4.de([0, ALTO + 0.003, -L / 2], [1, 1, (L + 0.02) * m]), C.tela, { mate: 0.9 }); }
    const alto = ALTO + 0.0075;
    o.push({ material: "pantalla", textura: sarape, matriz: M4.de([0, alto, -L / 2], [0.36, L, 1], 0, -Math.PI / 2), medida: [0.36, L], radio: 0.001, luz: 1 - N * 0.16 });
    o.push({ material: "pantalla", textura: colgante, matriz: M4.de([0, alto - 0.19, 0.008], [0.36, 0.38, 1]), medida: [0.36, 0.38], radio: 0.001, luz: 0.92 - N * 0.16 });
    for (let z = 0.34; z < L - 0.2; z += 1.3) o.push({ material: "pantalla", textura: rombo, matriz: M4.de([0, alto + 0.0015, -z], [0.27, 0.42, 1], 0, -Math.PI / 2), medida: [0.27, 0.42], radio: 0.001, luz: 1 - N * 0.16 });
    // Lugares: cada tramo sienta a dos personas y crece al agregarse
    for (let k = 0; k < Math.ceil(n - 0.02); k++) {
      const e = sujetar(n - k, 0, 1.08), z = zTramo(k), m = en(0, ALTO, z, e), brillo = N * 0.1;
      poner(lugar.silla, M4.de([0, 0, z], [1, e, 1]), C.silla, { mate: 0.5 });
      poner(lugar.base, m, C.latonA, { mate: 0.2 }); poner(lugar.plato, m, C.loza, { mate: 0.25, brillo });
      poner(lugar.servilleta, m, servilleta, { mate: 1 }); poner(lugar.cubierto, m, C.metal, { mate: 0.1 });
      if (z > -9) o.push({ malla: lugar.copa, matriz: m, material: "vidrio", a: C.vidrio, brillo: 0.25, alfa: e > 1 ? 1 : e });
    }
    // Centros de mesa: solo donde no hay un plato servido
    const ocupado = (z) => servidos.some((s) => s.r.meta && Math.abs(s.z - z) < 0.24);
    for (let k = 0, z = -0.73; z > -L + 0.2; k++, z -= PASO) {
      if (ocupado(z)) continue;
      const f = flores.valor;
      if (k % 2 === 0 && f > 0.02) {
        const m = en(0, alto, z, 1.25 * f);
        poner(centro.florero, m, C.loza, { mate: 0.2 }); poner(centro.flores, m, tinte, { mate: 0.9 }); poner(centro.hojas, m, C.hoja1, { mate: 0.9 });
      } else {
        for (const [x, dz, e] of [[-0.09, 0.05, 1.1], [0.08, -0.06, 1.6]]) {
          poner(centro.vela, M4.de([x, alto + 0.005, z + dz], [1.1, e, 1.1]), C.cera, { mate: 0.8, brillo: N * 0.2 });
          poner(centro.llama, en(x, alto + 0.09 * e, z + dz), C.llama, { mate: 1, brillo: 0.9 });
        }
        poner(nueces, en(0, alto, z), color(NUEZ), { mate: 0.6 });
      }
    }
    for (const s of servidos) if (s.r.valor > 0.01) for (const q of s.partes)
      o.push({ malla: q.malla, matriz: en(0, alto + (1 - Math.min(s.r.valor, 1)) * 0.5, s.z, 1.2 * Math.max(s.r.valor, 0.01), 0.4), material: q.material, a: q.a, mate: 0.45, alfa: 1, brillo: q.material === "vidrio" ? 0.2 : N * 0.08 });
    // Nogal
    const osc = 1 - N * 0.42, ap = (c) => c.map((v) => v * osc), na = M4.de(NOGAL, 1.12);
    poner(tronco, na, ap(C.tronco), { mate: 1 }); poner(follaje, na, ap(C.hojaHonda), { mate: 1 });
    hojas.forEach((h, k) => poner(h, na, ap(k ? C.hoja2 : C.hoja1), { mate: 1 }));
    if (luces.valor > 0.02) {
      const a = luces.valor;
      poner(guirnalda.hilo, M4.de([0, 0, 0]), C.negro, { mate: 1, alfa: a }); poner(guirnalda.focos, M4.de([0, 0, 0]), C.foco, { mate: 1, brillo: 0.25 + N * 0.6, alfa: a });
    }
    motor.pintar({ fondo: cielo.fondo, niebla: [p.distancia + 3, p.distancia + 13], objetos: o });
    for (const [el, q] of anclas) {
      const s = motor.proyectar(q), ver = scrollY < innerHeight * 0.35;
      el.style.transform = `translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px) translate(-50%, -100%)`; el.classList.toggle("oculta", !ver);
    }
  }
  const tela = subir(bloque([ANCHO + 0.03, 0.008, 1], 0.003));
  const anclas = [...document.querySelectorAll("[data-ancla]")].map((el) => [el, JSON.parse(el.dataset.ancla)]);

  let lentos = 0;
  function cuadro(ahora) {
    pedido = 0;
    const real = (ahora - ultimo) / 1000, dt = Math.min(0.05, real || 0.016); ultimo = ahora;
    if (real > 0.034 && real < 0.08) { if (++lentos > 25) { motor.aligerar(0.6); lentos = 0; } } else lentos = 0;
    const k = calma ? 1 : 1 - Math.exp(-dt * (enTaller() ? 4.5 : 10)), m = metaPose(ahora), c = metaCielo(), ev = Pagina.evento();
    let vivo = destacado !== null;
    const antes = JSON.stringify([pose, cielo, tinte]);
    pose = pose ? mezclarPose(pose, m, k) : m;
    cielo = { fondo: mezclar3(cielo.fondo, c.fondo, k * 0.7), noche: mezclar(cielo.noche, c.noche, k * 0.7) };
    tinte = tinte ? mezclar3(tinte, color(ev.flor), k) : color(ev.flor); servilleta = servilleta ? mezclar3(servilleta, color(ev.servilleta), k) : color(ev.servilleta);
    asoma = asoma < 0.002 ? 0 : asoma * Math.exp(-dt * 1.7);
    for (const r of [largo, flores, luces, mantel, ...servidos.map((s) => s.r)]) { r.paso(dt); if (!r.quieto()) vivo = true; }
    orbita.paso(dt); if (!orbita.quieto() || asoma) vivo = true;
    const redondo = (x) => JSON.stringify(x, (_, v) => typeof v === "number" ? Math.round(v * 2000) : v);
    if (redondo(JSON.parse(antes)) !== redondo([pose, cielo, tinte])) vivo = true;
    pintar();
    raiz.classList.add("lista");
    if (vivo) despertar();
  }
  function despertar() { if (!pedido && !document.hidden) { pedido = requestAnimationFrame(cuadro); } }
  const alBajar = () => { raiz.classList.toggle("en-taller", enTaller()); despertar(); };
  addEventListener("scroll", alBajar, { passive: true }); alBajar();
  document.addEventListener("visibilitychange", despertar);
  new ResizeObserver(() => { motor.medir(); despertar(); }).observe(lienzo);
  Pagina.alCambiar(() => { metas(); despertar(); });
  lienzo.addEventListener("webglcontextlost", () => { raiz.classList.remove("con3d", "lista"); raiz.classList.add("sin3d"); });
  metas(); largo.fijar(calma ? largo.meta : Math.max(4, largo.meta - 5)); largo.meta = tramos();
  flores.fijar(flores.meta); luces.fijar(luces.meta);
  despertar();
})();
