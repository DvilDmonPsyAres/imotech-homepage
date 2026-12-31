{
  const $ = (id) => document.getElementById(id);
  const todos = (selector) => document.querySelectorAll(selector);
  const crear = (etiqueta, texto) => {
    const el = document.createElement(etiqueta);
    if (texto != null) el.textContent = texto;
    return el;
  };
  const nueva = { target: "_blank", rel: "noopener" };

  // ---- Datos del negocio
  for (const el of todos("[data-dato]")) el.textContent = NEGOCIO[el.dataset.dato];
  Object.assign($("mapa"), { href: NEGOCIO.mapa, ...nueva });
  Object.assign($("fuente"), { href: NEGOCIO.fuente, ...nueva });
  for (const a of todos("[data-llamar]")) a.href = `tel:+52${NEGOCIO.telefono.replace(/\D/g, "")}`;
  for (const { dias, horas } of NEGOCIO.horario) {
    const fila = crear("div");
    fila.append(crear("dt", dias), crear("dd", horas));
    $("horario").append(fila);
  }
  const { calificacion, cantidad, fecha } = NEGOCIO.resenas;
  $("resenas").textContent = `Horario y calificación de Google Maps: ${calificacion} con ${cantidad} reseñas, ${fecha}.`;
  for (const s of SECTORES) $("sectores").append(crear("li", s));
  $("aviso-ejemplo").hidden = $("pie-demo").hidden = !NEGOCIO.catalogoDeEjemplo;

  // ---- El corte: lo mueven la barra, el teclado o arrastrar sobre la pieza
  let limites = CORTE.colector;
  const cortar = () => {
    const v = Number($("corte").value);
    const x = limites[0] + (limites[1] - limites[0]) * v / 100;
    $("r-dentro").setAttribute("width", x);
    $("r-fuera").setAttribute("x", x);
    $("r-fuera").setAttribute("width", 1200 - x);
    $("cuchilla").setAttribute("transform", `translate(${x} 0)`);
    $("corte").setAttribute("aria-valuetext", `${v} % de la pieza en corte`);
  };
  $("corte").addEventListener("input", cortar);
  const seguir = (e) => {
    const c = $("dibujo").getBoundingClientRect();
    const x = (e.clientX - c.left) / c.width * 1200;
    $("corte").value = (x - limites[0]) / (limites[1] - limites[0]) * 100;
    cortar();
  };
  $("dibujo").addEventListener("pointerdown", (e) => {
    $("dibujo").setPointerCapture(e.pointerId);
    seguir(e);
  });
  $("dibujo").addEventListener("pointermove", (e) => { if ($("dibujo").hasPointerCapture(e.pointerId)) seguir(e); });

  // ---- La pieza elegida cambia el dibujo y el mensaje de WhatsApp
  const elegir = (p) => {
    if (p.dibujo) {
      $("dibujo").innerHTML = dibujarCorte(p.dibujo);
      limites = CORTE[p.dibujo];
      cortar();
    }
    const mensaje = `${NEGOCIO.saludo}\n\nPieza: ${p.mensaje}\n${RENGLONES.map((r) => `${r}: `).join("\n")}`;
    const enlace = `https://wa.me/${NEGOCIO.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(mensaje)}`;
    for (const a of todos("[data-whatsapp]")) Object.assign(a, { href: enlace, ...nueva });
  };
  PIEZAS.forEach((p, i) => {
    const etiqueta = crear("label");
    const radio = Object.assign(crear("input"), { type: "radio", name: "pieza", checked: i === 0 });
    radio.addEventListener("change", () => elegir(p));
    etiqueta.append(radio, crear("span", p.nombre));
    $("piezas").append(etiqueta);
  });
  elegir(PIEZAS[0]);

  // En el celular, el botón fijo aparece solo si no se ve otro botón de WhatsApp.
  const visibles = new Set();
  const vigia = new IntersectionObserver((entradas) => {
    for (const e of entradas) e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target);
    $("fija").hidden = visibles.size > 0;
  });
  for (const a of todos("main [data-whatsapp]")) vigia.observe(a);
}
