{
  const $ = (id) => document.getElementById(id);
  const todos = (selector) => document.querySelectorAll(selector);
  const crear = (etiqueta, texto) => {
    const el = document.createElement(etiqueta);
    if (texto != null) el.textContent = texto;
    return el;
  };
  const nueva = { target: "_blank", rel: "noopener" };
  let parada = 0;

  // ---- WhatsApp: todos los botones abren el mismo mensaje ya escrito
  const enlazar = (interes) => {
    const mensaje = NEGOCIO.mensaje.replace("{interes}", interes);
    const enlace = `https://wa.me/${NEGOCIO.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(mensaje)}`;
    for (const a of todos("[data-whatsapp]")) Object.assign(a, { href: enlace, ...nueva });
    $("previo").textContent = mensaje;
  };
  if (!NEGOCIO.whatsapp) console.warn("Falta el número de WhatsApp en datos.js");

  // ---- Corredor: arcos en perspectiva hacia un punto de fuga en (400, 440)
  const X = 400, Y = 440, PASO = 0.3, ARCOS = 4;
  const RADIO = 245, ALTO = 70, PISO = 215;
  const escala = (z) => 1.2 / (1 + z * PASO);
  const hueco = (s, extra = 0, cierre = "z") => {
    const r = (RADIO + extra) * s, base = Y + PISO * s;
    return `M${X - r} ${base}V${Y - ALTO * s}A${r} ${r} 0 0 1 ${X + r} ${Y - ALTO * s}V${base}${cierre}`;
  };
  const muro = (s) => `M-900-900H1700V${Y + PISO * s}H-900z`;
  const punto = (x, z) => { const s = escala(z); return `${X + x * s} ${Y + PISO * s}`; };
  const dibujar = (avance, vista) => {
    const fondo = escala(ARCOS - 1);
    let luces = "", arcos = "";
    for (let i = ARCOS + 1; i >= -1; i--) {
      const z = i - avance;
      if (z < -1.6) continue;
      luces += `<path d="M${punto(-RADIO, z + .3)}L${punto(150, z + .12)}L${punto(190, z + .62)}L${punto(-RADIO, z + .8)}z"/>`;
      // Desaparece suavemente al llegar al fondo y se oculta al pasar junto a ti.
      if (z <= .02 || z > ARCOS - 1 + .98) continue;
      const s = escala(Math.min(z, ARCOS - 1)), claro = 84 - z * 5;
      const opaco = z > ARCOS - 1 ? 1 - (z - ARCOS + 1) : 1;
      arcos += `<g opacity="${opaco.toFixed(2)}"><path fill-rule="evenodd" fill="hsl(262 40% ${claro - 22}%)" d="${muro(s * .95)}${hueco(s * .95)}"/>
        <path fill-rule="evenodd" fill="hsl(258 46% ${claro}%)" d="${muro(s)}${hueco(s)}"/><path fill="none" stroke="#fff" stroke-width="${7 * s}" d="${hueco(s, 13, "")}"/></g>`;
    }
    const e = fondo * 1.75;
    $("corredor").firstElementChild.innerHTML = `<path d="M-900 ${Y}H1700V900H-900z" fill="#8d6aa3"/><g fill="#f7e3b5">${luces}</g>
      <svg x="${X - 150 * e}" y="${Y + PISO * fondo - 330 * e}" width="${300 * e}" height="${330 * e}" viewBox="0 0 300 330">${VISTAS[vista]}</svg>${arcos}
      <path fill-rule="evenodd" fill="#7b5a96" d="M-900-900H1700V900H-900z${hueco(escala(0) * .965)}"/><path fill-rule="evenodd" fill="#ddd6f0" d="M-900-900H1700V900H-900z${hueco(escala(0))}"/>
      <path fill="none" stroke="#fff" stroke-width="12" d="${hueco(escala(0), 16, "")}"/>
      <path d="M-900 ${Y + PISO * 1.2}H1700V900H-900z" fill="#4a2354"/>`;
  };
  $("corredor").innerHTML = '<svg viewBox="40 0 720 760" preserveAspectRatio="xMidYMax slice" aria-hidden="true"></svg>';

  const quieto = matchMedia("(prefers-reduced-motion: reduce)");
  let cuadro;
  const detener = () => {
    const p = PARADAS[parada];
    $("parada").textContent = p.nombre;
    $("atras").disabled = parada === 0;
    $("adelante").disabled = parada === PARADAS.length - 1;
  };
  const caminar = (sentido) => {
    const antes = PARADAS[parada].vista;
    parada += sentido;
    const ahora = PARADAS[parada].vista;
    detener();
    enlazar(PARADAS[parada].interes);
    cancelAnimationFrame(cuadro);
    if (quieto.matches) return dibujar(0, ahora);
    let inicio;
    const paso = (t) => {
      inicio ??= t;
      const p = Math.min((t - inicio) / 1100, 1), suave = p * p * (3 - 2 * p);
      dibujar(p === 1 ? 0 : sentido > 0 ? suave : 1 - suave, p < .5 ? antes : ahora);
      if (p < 1) cuadro = requestAnimationFrame(paso);
    };
    cuadro = requestAnimationFrame(paso);
  };
  for (const [id, sentido] of [["atras", -1], ["adelante", 1]]) $(id).addEventListener("click", () => {
    caminar(sentido);
    // El foco no se pierde al llegar a un extremo.
    if ($(id).disabled) $(id === "atras" ? "adelante" : "atras").focus();
  });
  dibujar(0, PARADAS[0].vista);
  detener();
  enlazar("");

  // ---- Datos del negocio
  for (const el of todos("[data-dato]")) el.textContent = NEGOCIO[el.dataset.dato];
  const { calificacion, cantidad, fecha } = NEGOCIO.resenas;
  $("resenas").append(crear("b", calificacion), ` en Google Maps, con ${cantidad} reseñas`);
  $("resenas").title = `Consultado en ${fecha}`;
  for (const id of ["resenas", "mapa"]) Object.assign($(id), { href: NEGOCIO.mapa, ...nueva });
  for (const a of todos("[data-llamar]")) a.href = `tel:+52${NEGOCIO.telefono.replace(/\D/g, "")}`;
  for (const { que, hora } of NEGOCIO.horas) {
    const fila = crear("div");
    fila.append(crear("dt", que), crear("dd", hora));
    $("horas").append(fila);
  }
  for (const s of SERVICIOS) $("servicios-lista").append(crear("li", s));
  $("pie-demo").hidden = !NEGOCIO.demostracion;

  // En el celular, el botón fijo aparece solo si no se ve otro botón de WhatsApp.
  const visibles = new Set();
  const vigia = new IntersectionObserver((entradas) => {
    for (const e of entradas) e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target);
    $("fija").hidden = visibles.size > 0;
  });
  for (const a of todos("main [data-whatsapp]")) vigia.observe(a);
}
