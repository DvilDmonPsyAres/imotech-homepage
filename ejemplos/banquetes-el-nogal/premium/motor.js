// Motor 3D mínimo para web-premium: WebGL2 puro, sin dependencias.
// No sabe nada del negocio. La escena de cada sitio va en escena.js.
const Motor = (() => {
  const { sin, cos, tan, sqrt, exp, PI, max, min } = Math;

  /* ---------- Números ---------- */
  const sujetar = (v, a = 0, b = 1) => max(a, min(b, v));
  const mezclar = (a, b, t) => a + (b - a) * t;
  const mezclar3 = (a, b, t) => [mezclar(a[0], b[0], t), mezclar(a[1], b[1], t), mezclar(a[2], b[2], t)];
  const suave = (t) => { t = sujetar(t); return t * t * t * (t * (t * 6 - 15) + 10); };
  const tramo = (v, a, b) => sujetar((v - a) / (b - a));
  const color = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

  /* ---------- Matrices 4x4 por columnas ---------- */
  const M4 = {
    por(a, b) {
      const r = new Float32Array(16);
      for (let c = 0; c < 4; c++) for (let f = 0; f < 4; f++)
        r[c * 4 + f] = a[f] * b[c * 4] + a[4 + f] * b[c * 4 + 1] + a[8 + f] * b[c * 4 + 2] + a[12 + f] * b[c * 4 + 3];
      return r;
    },
    // Posición, escala (número o [x,y,z]) y giros en radianes sobre Y y X.
    de([x, y, z], escala = 1, giroY = 0, giroX = 0) {
      const [ex, ey, ez] = Array.isArray(escala) ? escala : [escala, escala, escala];
      const a = cos(giroY), b = sin(giroY), c = cos(giroX), d = sin(giroX);
      return new Float32Array([a * ex, 0, -b * ex, 0, b * d * ey, c * ey, a * d * ey, 0, b * c * ez, -d * ez, a * c * ez, 0, x, y, z, 1]);
    },
    punto: (m, [x, y, z]) => [0, 1, 2, 3].map((f) => m[f] * x + m[4 + f] * y + m[8 + f] * z + m[12 + f]),
  };

  /* ---------- Resorte: para todo lo que responde a un dedo ---------- */
  class Resorte {
    constructor(valor = 0, rigidez = 220, freno = 20) { Object.assign(this, { valor, meta: valor, v: 0, rigidez, freno }); }
    paso(dt) {
      const n = Math.ceil(dt / 0.008), h = dt / n;
      for (let i = 0; i < n; i++) { this.v += ((this.meta - this.valor) * this.rigidez - this.v * this.freno) * h; this.valor += this.v * h; }
      if (this.quieto()) { this.valor = this.meta; this.v = 0; }
      return this.valor;
    }
    quieto() { return Math.abs(this.meta - this.valor) < 0.0004 && Math.abs(this.v) < 0.002; }
    fijar(v) { this.valor = this.meta = v; this.v = 0; }
  }

  /* ---------- Mallas: { p: posiciones, n: normales, i: índices } ---------- */
  function caja(lado = 1) {
    const p = [], n = [], i = [], h = lado / 2;
    for (const [eje, s] of [[0, 1], [0, -1], [1, 1], [1, -1], [2, 1], [2, -1]]) {
      const base = p.length / 3, u = (eje + 1) % 3, v = (eje + 2) % 3;
      for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        const q = [0, 0, 0], m = [0, 0, 0];
        q[eje] = s * h; q[u] = a * h; q[v] = b * h * s; m[eje] = s;
        p.push(...q); n.push(...m);
      }
      i.push(base, base + 1, base + 2, base, base + 2, base + 3);
    }
    return { p, n, i };
  }
  function esfera(radio, [cx, cy, cz] = [0, 0, 0], lados = 20, anillos = 12) {
    const p = [], n = [], i = [];
    for (let a = 0; a <= anillos; a++) for (let l = 0; l <= lados; l++) {
      const f = (a / anillos) * PI, t = (l / lados) * 2 * PI, q = [sin(f) * cos(t), cos(f), sin(f) * sin(t)];
      n.push(...q); p.push(cx + q[0] * radio, cy + q[1] * radio, cz + q[2] * radio);
      if (a < anillos && l < lados) { const k = a * (lados + 1) + l; i.push(k, k + 1, k + lados + 1, k + 1, k + lados + 2, k + lados + 1); }
    }
    return { p, n, i };
  }
  // Cilindro sin tapas entre dos puntos.
  function tubo(a, b, radio, lados = 20) {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = sqrt(d[0] ** 2 + d[1] ** 2 + d[2] ** 2), w = d.map((x) => x / l);
    const guia = Math.abs(w[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
    const cruz = (x, y) => [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]];
    const norma = (x) => { const m = sqrt(x[0] ** 2 + x[1] ** 2 + x[2] ** 2); return x.map((c) => c / m); };
    const u = norma(cruz(guia, w)), v = cruz(w, u), p = [], n = [], i = [];
    for (let s = 0; s <= lados; s++) {
      const t = (s / lados) * 2 * PI, q = [0, 1, 2].map((k) => u[k] * cos(t) + v[k] * sin(t));
      for (const e of [a, b]) { p.push(...e.map((c, k) => c + q[k] * radio)); n.push(...q); }
      if (s < lados) { const k = s * 2; i.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); }
    }
    return { p, n, i };
  }
  // Tubo con tapas: ruedas, tanques, botes.
  function cilindro(a, b, radio, lados = 32) {
    const m = tubo(a, b, radio, lados), w = [0, 1, 2].map((k) => b[k] - a[k]), l = sqrt(w[0] ** 2 + w[1] ** 2 + w[2] ** 2);
    [a, b].forEach((c, e) => {
      const base = m.p.length / 3, n = w.map((x) => (x / l) * (e ? 1 : -1));
      m.p.push(...c); m.n.push(...n);
      for (let s = 0; s <= lados; s++) { const q = (s * 2 + e) * 3; m.p.push(m.p[q], m.p[q + 1], m.p[q + 2]); m.n.push(...n); if (s < lados) m.i.push(base, base + 1 + s, base + 2 + s); }
    });
    return m;
  }
  // Caja con medidas propias y cantos redondeados: atrapa la luz y no parece de cartón.
  function bloque([w, h, d], radio = 0.02, [cx, cy, cz] = [0, 0, 0], pasos = 3) {
    const p = [], n = [], i = [], m = [w / 2, h / 2, d / 2], r = min(radio, ...m);
    const corte = (t) => { const c = []; for (let k = 0; k <= pasos; k++) c.push(-t + r * (1 - cos((k / pasos) * PI / 2))); return [...c, ...c.map((x) => -x).reverse()]; };
    for (const [eje, s] of [[0, 1], [0, -1], [1, 1], [1, -1], [2, 1], [2, -1]]) {
      const u = (eje + 1) % 3, v = (eje + 2) % 3, cu = corte(m[u]), cv = corte(m[v]), base = p.length / 3, N = cu.length;
      for (const b of cv) for (const a of cu) {
        const q = [0, 0, 0]; q[eje] = s * m[eje]; q[u] = a; q[v] = b;
        const dentro = q.map((x, k) => max(-(m[k] - r), min(m[k] - r, x))), e = q.map((x, k) => x - dentro[k]), l = sqrt(e[0] ** 2 + e[1] ** 2 + e[2] ** 2) || 1;
        n.push(...e.map((x) => x / l)); p.push(...e.map((x, k) => [cx, cy, cz][k] + dentro[k] + (x / l) * r));
      }
      for (let b = 0; b < N - 1; b++) for (let a = 0; a < N - 1; a++) { const k = base + b * N + a; i.push(k, k + 1, k + N + 1, k, k + N + 1, k + N); }
    }
    return { p, n, i };
  }
  // Polígono plano y convexo: toldos, triángulos, ondas. La normal sale de sus puntos.
  function poligono(...puntos) {
    const [a, b, c] = puntos, x = b.map((v, k) => v - a[k]), y = c.map((v, k) => v - a[k]);
    const n = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]], l = sqrt(n[0] ** 2 + n[1] ** 2 + n[2] ** 2), i = [];
    for (let k = 1; k < puntos.length - 1; k++) i.push(0, k, k + 1);
    return { p: puntos.flat(), n: puntos.flatMap(() => n.map((v) => v / l)), i };
  }
  function unir(...mallas) {
    const r = { p: [], n: [], i: [] };
    for (const m of mallas) { const base = r.p.length / 3; r.p.push(...m.p); r.n.push(...m.n); r.i.push(...m.i.map((k) => k + base)); }
    return r;
  }

  /* ---------- Sombreadores ---------- */
  const VERTICE = `#version 300 es
  layout(location=0) in vec3 p; layout(location=1) in vec3 n;
  uniform mat4 uM, uVP; out vec3 vP, vN, vL;
  void main(){ vec4 w=uM*vec4(p,1.); vP=w.xyz; vN=mat3(uM)*n; vL=p; gl_Position=uVP*w; }`;

  const COMUN = `#version 300 es
  precision highp float;
  in vec3 vP, vN, vL; out vec4 salida;
  uniform vec3 uOjo, uFondo, uA, uB, uEje; uniform float uAlfa, uBrillo; uniform vec2 uNiebla;
  // Estudio de fotografía: cielo claro, una caja de luz arriba y una tira lateral.
  vec3 estudio(vec3 r){
    vec3 c=mix(uFondo*.5, mix(uFondo,vec3(1.),.6), smoothstep(-.5,.9,r.y));
    c+=1.1*smoothstep(.80,.90,dot(r,normalize(vec3(.35,1.,.55))));
    c+=.7*smoothstep(.10,.03,abs(dot(r,normalize(vec3(.8,-.15,-.6)))-.55))*smoothstep(-.5,.2,r.y);
    return c;
  }
  float niebla(){ return smoothstep(uNiebla.x,uNiebla.y,distance(vP,uOjo)); }
  // Lo que pasa pegado a la cámara se desvanece en vez de cortarse.
  float cerca(){ return smoothstep(.12,.55,distance(vP,uOjo)); }`;

  // uMate: 0 barnizado, 1 maqueta de papel. uCorte: no dibuja nada por encima de esa altura.
  const ESMALTE = COMUN + `
  uniform float uMate, uCorte;
  void main(){
    if(vP.y>uCorte) discard;
    vec3 N=normalize(vN), V=normalize(uOjo-vP), R=reflect(-V,N);
    vec3 base=mix(uA,uB,smoothstep(-.62,.62,dot(vL,uEje)));
    float luz=.5+.5*dot(N,normalize(vec3(.35,1.,.55)));
    float F=.045+.75*pow(1.-max(dot(N,V),0.),4.);
    // Barniz: el reflejo de las luces se ve siempre; el del entorno, solo en los bordes.
    float lampara=smoothstep(.86,.97,dot(R,normalize(vec3(.35,1.,.55))))+.3*smoothstep(.2,.03,abs(dot(R,normalize(vec3(.8,-.1,-.6)))-.35));
    vec3 c=base*mix(mix(.56,1.1,luz),.38+.78*pow(luz,1.25),uMate)+(estudio(R)*F+vec3(lampara*.42))*(1.-uMate)+base*uBrillo;
    c=mix(c,uFondo,niebla());
    float a=uAlfa*cerca(); salida=vec4(c*a,a);
  }`;

  const VIDRIO = COMUN + `
  void main(){
    vec3 V=normalize(uOjo-vP), N=normalize(vN); if(dot(N,V)<0.) N=-N;
    float F=pow(1.-max(dot(N,V),0.),3.);
    vec3 tinte=mix(uA,uB,smoothstep(-.62,.62,dot(vL,uEje)));
    float borde=max(max(min(abs(vL.x),abs(vL.y)),min(abs(vL.y),abs(vL.z))),min(abs(vL.x),abs(vL.z)))*2.;
    float cuerpo=mix(.05,.20,smoothstep(.2,1.,borde))+.30*uBrillo;
    float reflejo=.10+.35*F;
    vec3 e=estudio(reflect(-V,N));
    float a=(1.-(1.-cuerpo)*(1.-reflejo*.55));
    vec3 c=tinte*cuerpo+e*reflejo*.55;
    float k=uAlfa*cerca()*(1.-niebla()); salida=vec4(c*k,a*k);
  }`;

  // Imagen con esquinas redondas y marco. uMedida: ancho y alto en mundo.
  const PANTALLA = COMUN + `
  uniform sampler2D uImagen; uniform vec2 uMedida; uniform float uRadio, uMarco, uLuz;
  float caja(vec2 q, vec2 m, float r){ vec2 d=abs(q)-m+r; return length(max(d,0.))+min(max(d.x,d.y),0.)-r; }
  void main(){
    vec2 q=vL.xy*uMedida; float px=fwidth(q.x)+1e-6;
    float fuera=caja(q,uMedida*.5,uRadio), dentro=caja(q,uMedida*.5-uMarco,max(uRadio-uMarco,.001));
    vec2 uv=q/(uMedida-2.*uMarco)+.5; uv.y=1.-uv.y;
    vec4 t=texture(uImagen,clamp(uv,0.,1.)); float orilla=smoothstep(-px,px,dentro);
    vec3 c=mix(t.rgb*uLuz,uA,orilla);
    c=mix(c,uFondo,niebla());
    float a=uAlfa*cerca()*mix(t.a,1.,orilla)*(1.-smoothstep(-px,px,fuera)); salida=vec4(c*a,a);
  }`;

  // Sombra de contacto de hasta 4 cajas iguales (uMitad), analítica: sin mapa de sombras.
  const SOMBRA = COMUN + `
  uniform vec4 uCajas[4]; uniform vec2 uMitad;
  float caja(vec2 q){ vec2 d=abs(q)-uMitad; return length(max(d,0.))+min(max(d.x,d.y),0.); }
  void main(){
    float s=0.;
    for(int i=0;i<4;i++){ float h=uCajas[i].z, b=.10+h*.55; float d=caja(vP.xz-uCajas[i].xy);
      s=max(s, uCajas[i].w*(1.-smoothstep(-b,b*1.6,d))/(1.+h*1.8)); }
    float a=s*uAlfa; salida=vec4(uA*a,a);
  }`;

  /* ---------- Motor ---------- */
  function crear(lienzo, { nitidez = 2 } = {}) {
    const gl = lienzo.getContext("webgl2", { antialias: true, alpha: false, powerPreference: "high-performance" });
    if (!gl) return null;
    let W = 1, H = 1, escala = 1, camara = null;
    const programas = {}, texturas = new Map();
    const compilar = (nombre, fragmento) => {
      const pr = gl.createProgram();
      for (const [tipo, fuente] of [[gl.VERTEX_SHADER, VERTICE], [gl.FRAGMENT_SHADER, fragmento]]) {
        const s = gl.createShader(tipo); gl.shaderSource(s, fuente); gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(`${nombre}: ${gl.getShaderInfoLog(s)}`);
        gl.attachShader(pr, s);
      }
      gl.linkProgram(pr);
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(`${nombre}: ${gl.getProgramInfoLog(pr)}`);
      const u = {};
      for (let k = 0; k < gl.getProgramParameter(pr, gl.ACTIVE_UNIFORMS); k++) {
        const nom = gl.getActiveUniform(pr, k).name; u[nom.replace("[0]", "")] = gl.getUniformLocation(pr, nom);
      }
      programas[nombre] = { pr, u };
    };
    const preparar = () => {
      compilar("esmalte", ESMALTE); compilar("vidrio", VIDRIO); compilar("pantalla", PANTALLA); compilar("sombra", SOMBRA);
      gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    };
    preparar();

    function malla({ p, n, i }) {
      const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
      [p, n].forEach((d, k) => { gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW); gl.enableVertexAttribArray(k); gl.vertexAttribPointer(k, 3, gl.FLOAT, false, 0, 0); });
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(i), gl.STATIC_DRAW);
      gl.bindVertexArray(null);
      return { vao, total: i.length };
    }
    const cuadro = malla({ p: [-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], n: [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1], i: [0, 1, 2, 0, 2, 3] });
    const suelo = malla({ p: [-6, 0, -6, -6, 0, 6, 6, 0, 6, 6, 0, -6], n: [0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], i: [0, 1, 2, 0, 2, 3] });

    // Devuelve la textura cuando está lista, o null. La pide la primera vez.
    function textura(ruta, alCargar) {
      const hay = texturas.get(ruta);
      if (hay) return hay.t;
      const ficha = { t: null }; texturas.set(ruta, ficha);
      const img = new Image();
      img.onload = async () => {
        await img.decode().catch(() => {});
        const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        const af = gl.getExtension("EXT_texture_filter_anisotropic"); if (af) gl.texParameterf(gl.TEXTURE_2D, af.TEXTURE_MAX_ANISOTROPY_EXT, 8);
        ficha.t = t; alCargar?.();
      };
      img.src = ruta;
      return null;
    }

    // Textura a partir de un <canvas> 2D, para letreros y datos que cambian. Llama a actualizar() tras dibujar.
    function lienzoVivo(cv) {
      const ficha = { t: gl.createTexture(), actualizar() {
        gl.bindTexture(gl.TEXTURE_2D, ficha.t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cv); gl.generateMipmap(gl.TEXTURE_2D);
      } };
      ficha.actualizar();
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const af = gl.getExtension("EXT_texture_filter_anisotropic"); if (af) gl.texParameterf(gl.TEXTURE_2D, af.TEXTURE_MAX_ANISOTROPY_EXT, 8);
      return ficha;
    }

    function medir() {
      const r = lienzo.getBoundingClientRect(); W = r.width || 1; H = r.height || 1;
      const d = min(devicePixelRatio || 1, nitidez) * escala, w = Math.round(W * d), h = Math.round(H * d);
      if (lienzo.width !== w || lienzo.height !== h) { lienzo.width = w; lienzo.height = h; }
    }
    medir();

    // Distancia para que "mundo" unidades midan "px" píxeles en pantalla.
    const distanciaPara = (mundo, px, fov) => (mundo * H * 0.5) / (tan(fov / 2) * max(px, 1));

    // Cámara que orbita un objetivo; cx, cy: píxel de pantalla donde cae ese objetivo.
    function mirar({ objetivo, giro, inclinacion, fov, distancia, cx, cy }) {
      const f = 1 / tan(fov / 2), cerca = 0.05, lejos = 80, a = cos(giro), b = sin(giro), c = cos(inclinacion), d = sin(inclinacion);
      const z = [b * c, d, a * c], x = [a, 0, -b], y = [z[1] * x[2] - z[2] * x[1], z[2] * x[0] - z[0] * x[2], z[0] * x[1] - z[1] * x[0]];
      const ojo = objetivo.map((o, k) => o + z[k] * distancia), pr = (v) => -(v[0] * ojo[0] + v[1] * ojo[1] + v[2] * ojo[2]);
      const V = new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, pr(x), pr(y), pr(z), 1]);
      const P = new Float32Array([(f * H) / W, 0, 0, 0, 0, f, 0, 0, -((cx / W) * 2 - 1), (cy / H) * 2 - 1, (lejos + cerca) / (cerca - lejos), -1, 0, 0, (2 * lejos * cerca) / (cerca - lejos), 0]);
      camara = { VP: M4.por(P, V), ojo, x, y, z, f, cx, cy };
      return camara;
    }

    const proyectar = (p) => { const [x, y, , w] = M4.punto(camara.VP, p); return { x: (x / w * 0.5 + 0.5) * W, y: (0.5 - y / w * 0.5) * H, delante: w > 0.05, w }; };

    // matrix3d para que un elemento del DOM (medido en px, origen 0 0) viva en el mundo.
    function matrizCSS(modelo, anchoPx, altoPx, anchoMundo) {
      const k = anchoMundo / anchoPx;
      const local = new Float32Array([k, 0, 0, 0, 0, -k, 0, 0, 0, 0, 1, 0, -anchoMundo / 2, (altoPx * k) / 2, 0, 1]);
      const ventana = new Float32Array([W / 2, 0, 0, 0, 0, -H / 2, 0, 0, 0, 0, 0, 0, W / 2, H / 2, 0, 1]);
      const m = M4.por(ventana, M4.por(camara.VP, M4.por(modelo, local)));
      if (m[15] <= 0.05) return null;
      m[10] = 1;
      return `matrix3d(${[...m].map((v) => +(v / m[15]).toFixed(7)).join()})`;
    }

    function rayo(px, py) {
      const a = (((px - camara.cx) / W) * 2 * (W / H)) / camara.f, b = ((-(py - camara.cy) / H) * 2) / camara.f;
      return { o: camara.ojo, d: [0, 1, 2].map((k) => camara.x[k] * a + camara.y[k] * b - camara.z[k]) };
    }
    // Distancia al primer contacto con una caja alineada, o Infinity. mitad: número o [x, y, z].
    function toca({ o, d }, centro, mitad = 0.5) {
      let a = 0, b = Infinity;
      for (let k = 0; k < 3; k++) {
        const h = mitad[k] ?? mitad, t1 = (centro[k] - h - o[k]) / d[k], t2 = (centro[k] + h - o[k]) / d[k];
        a = max(a, min(t1, t2)); b = min(b, max(t1, t2));
      }
      return b >= a ? a : Infinity;
    }

    function pintar({ fondo, niebla = [50, 60], objetos }) {
      gl.viewport(0, 0, lienzo.width, lienzo.height); gl.clearColor(...fondo, 1); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      let actual = null;
      const dibujar = (o) => {
        const { pr, u } = programas[o.material];
        if (actual !== pr) { gl.useProgram(pr); actual = pr; gl.uniformMatrix4fv(u.uVP, false, camara.VP); gl.uniform3fv(u.uOjo, camara.ojo); gl.uniform3fv(u.uFondo, fondo); gl.uniform2fv(u.uNiebla, niebla); }
        gl.uniformMatrix4fv(u.uM, false, o.matriz); gl.uniform1f(u.uAlfa, o.alfa ?? 1); gl.uniform1f(u.uBrillo, o.brillo ?? 0); gl.uniform1f(u.uMate, o.mate ?? 0); gl.uniform1f(u.uCorte, o.corte ?? 1e6); gl.uniform1f(u.uLuz, o.luz ?? 1);
        gl.uniform3fv(u.uA, o.a ?? [0, 0, 0]); gl.uniform3fv(u.uB, o.b ?? o.a ?? [0, 0, 0]); gl.uniform3fv(u.uEje, o.eje ?? [0.7, 0, -0.7]);
        let m = o.malla;
        if (o.material === "pantalla") { m = cuadro; gl.bindTexture(gl.TEXTURE_2D, o.textura); gl.uniform2fv(u.uMedida, o.medida); gl.uniform1f(u.uRadio, o.radio ?? 0.02); gl.uniform1f(u.uMarco, o.marco ?? 0); }
        if (o.material === "sombra") { m = suelo; const c = new Float32Array(16); o.cajas.slice(0, 4).forEach((q, k) => c.set(q, k * 4)); gl.uniform4fv(u.uCajas, c); gl.uniform2fv(u.uMitad, (o.medida ?? [1, 1]).map((v) => v / 2)); }
        gl.bindVertexArray(m.vao);
        if (o.material === "vidrio") { gl.enable(gl.CULL_FACE); for (const cara of [gl.FRONT, gl.BACK]) { gl.cullFace(cara); gl.drawElements(gl.TRIANGLES, m.total, gl.UNSIGNED_INT, 0); } gl.disable(gl.CULL_FACE); }
        else gl.drawElements(gl.TRIANGLES, m.total, gl.UNSIGNED_INT, 0);
      };
      const lejania = (o) => (o.matriz[12] - camara.ojo[0]) ** 2 + (o.matriz[13] - camara.ojo[1]) ** 2 + (o.matriz[14] - camara.ojo[2]) ** 2;
      const visibles = objetos.filter((o) => (o.alfa ?? 1) > 0.004 && (o.material !== "pantalla" || o.textura));
      const macizo = (o) => o.material === "esmalte" && (o.alfa ?? 1) > 0.99;
      visibles.filter((o) => o.material === "sombra").forEach((o) => { gl.depthMask(false); dibujar(o); });
      gl.depthMask(true); visibles.filter(macizo).forEach(dibujar);
      // Lo transparente va de atrás hacia delante. Las pantallas sí escriben profundidad.
      visibles.filter((o) => o.material !== "sombra" && !macizo(o)).map((o) => [lejania(o), o]).sort((a, b) => b[0] - a[0])
        .forEach(([, o]) => { gl.depthMask(o.material !== "vidrio"); dibujar(o); });
      gl.depthMask(true); gl.bindVertexArray(null);
    }

    // Una cámara desde el inicio: el ratón puede moverse antes del primer cuadro.
    mirar({ objetivo: [0, 0, 0], giro: 0, inclinacion: 0, fov: 0.5, distancia: 8, cx: W / 2, cy: H / 2 });
    return {
      malla, textura, lienzoVivo, medir, mirar, proyectar, matrizCSS, rayo, toca, pintar, distanciaPara,
      get ancho() { return W; }, get alto() { return H; },
      // Baja la resolución si el equipo no alcanza 60 cuadros. Devuelve false si ya no puede bajar.
      aligerar(piso = 0.5) { if (escala <= piso) return false; escala = max(piso, escala * 0.75); medir(); return true; },
    };
  }

  // Órbita con el dedo: arrastre, inercia y regreso. Devuelve { giro, inclinacion, paso(dt), quieto() }.
  // alTocar(x, y) se llama si fue un toque y no un arrastre.
  function orbita(zona, { alTocar, alPasar, alPresionar, despertar, limite = 0.5, tope } = {}) {
    // tope: [mínimo, máximo] de giro, para objetos con un frente que no debe perderse de vista.
    const o = { giro: 0, inclinacion: 0, vg: 0, vi: 0, activa: false };
    let id = null, x = 0, y = 0, recorrido = 0;
    zona.style.touchAction = "pan-y";
    zona.addEventListener("pointerdown", (e) => { if (e.button) return; id = e.pointerId; x = e.clientX; y = e.clientY; recorrido = 0; o.activa = true; o.vg = o.vi = 0; alPresionar?.(e.clientX, e.clientY); despertar?.(); });
    addEventListener("pointermove", (e) => {
      if (e.pointerId !== id) { if (e.target === zona && e.pointerType === "mouse") alPasar?.(e.clientX, e.clientY); return; }
      const dx = e.clientX - x, dy = e.clientY - y; x = e.clientX; y = e.clientY; recorrido += Math.abs(dx) + Math.abs(dy);
      if (recorrido > 6) { zona.classList.add("arrastrando"); alPresionar?.(null); }
      const lado = tope && (dx > 0 ? tope[0] : tope[1]), cede = tope ? sujetar(1 - o.giro / lado, 0, 1) : 1; // resiste al llegar al tope
      o.giro -= dx * 0.008 * cede; o.vg = -dx * 0.35 * cede;
      if (e.pointerType === "mouse") { o.inclinacion = sujetar(o.inclinacion + dy * 0.006, -limite, limite); o.vi = 0; }
      despertar?.();
    });
    const soltar = (e) => {
      if (e.pointerId !== id) return;
      id = null; o.activa = false; zona.classList.remove("arrastrando"); alPresionar?.(null);
      if (e.type === "pointerup" && recorrido <= 6) alTocar?.(e.clientX, e.clientY);
      despertar?.();
    };
    addEventListener("pointerup", soltar); addEventListener("pointercancel", soltar);
    zona.addEventListener("pointerleave", () => { if (id === null) alPasar?.(null); });
    o.paso = (dt) => {
      if (o.activa) return;
      // Regresa a la vuelta completa más cercana, para no deshacer giros.
      const casa = Math.round(o.giro / (2 * PI)) * 2 * PI;
      o.vg += (casa - o.giro) * 5 * dt; o.vg *= exp(-2.4 * dt); o.giro += o.vg * dt;
      if (tope && o.giro !== sujetar(o.giro, tope[0], tope[1])) { o.giro = sujetar(o.giro, tope[0], tope[1]); o.vg = 0; }
      o.inclinacion *= exp(-2.2 * dt);
      if (o.quieto()) { o.giro = 0; o.vg = 0; o.inclinacion = 0; }
    };
    o.quieto = () => !o.activa && Math.abs(o.vg) < 0.002 && Math.abs(o.giro - Math.round(o.giro / (2 * PI)) * 2 * PI) < 0.002 && Math.abs(o.inclinacion) < 0.002;
    return o;
  }

  return { crear, orbita, Resorte, M4, caja, bloque, esfera, tubo, cilindro, poligono, unir, sujetar, mezclar, mezclar3, suave, tramo, color };
})();
