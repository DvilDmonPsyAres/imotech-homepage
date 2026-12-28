{
  const $ = (id) => document.getElementById(id);
  const todos = (selector) => document.querySelectorAll(selector);
  const crear = (etiqueta, texto) => {
    const el = document.createElement(etiqueta);
    if (texto != null) el.textContent = texto;
    return el;
  };
  const nueva = { target: "_blank", rel: "noopener" };

  const mensaje = NEGOCIO.mensaje;

  // ---- WhatsApp: todos los botones abren el mismo mensaje ya escrito
  const enlazar = () => {
    const enlace = `https://wa.me/${NEGOCIO.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(mensaje)}`;
    for (const a of todos("[data-whatsapp]")) Object.assign(a, { href: enlace, ...nueva });
  };
  enlazar();
  if (!NEGOCIO.whatsapp) console.warn("Falta el número de WhatsApp en datos.js");

  // ---- Datos del negocio
  for (const el of todos("[data-dato]")) el.textContent = NEGOCIO[el.dataset.dato];
  const { calificacion, cantidad, fecha } = NEGOCIO.resenas;
  $("resenas").append(crear("b", calificacion), ` de calificación en Google Maps, con ${cantidad} reseñas`);
  $("fuente").textContent = `Calificación consultada en ${fecha}.`;
  for (const id of ["resenas", "mapa"]) Object.assign($(id), { href: NEGOCIO.mapa, ...nueva });
  for (const a of todos("[data-llamar]")) a.href = `tel:+52${NEGOCIO.telefono.replace(/\D/g, "")}`;
  for (const { dias, horas } of NEGOCIO.horario) {
    const fila = crear("div");
    fila.append(crear("dt", dias), crear("dd", horas));
    $("horario").append(fila);
  }
  $("aviso-ejemplo").hidden = $("pie-demo").hidden = !NEGOCIO.catalogoDeEjemplo;

  // ---- Servicios
  for (const lista of ["consulta", "estetica"]) {
    for (const s of SERVICIOS[lista]) {
      const li = crear("li");
      li.append(crear("b", s.nombre), s.descripcion);
      $(lista).append(li);
    }
  }

  // ---- Antes y después: la línea separa los dos dibujos
  $("perro").innerHTML = dibujarPerro();
  const mover = () => {
    const x = 30 + Number($("corte").value) * 5.4;
    $("lado-despues").setAttribute("x", x);
    $("linea").setAttribute("transform", `translate(${x} 0)`);
    $("corte").setAttribute("aria-valuetext", `${100 - $("corte").value} % después del corte`);
  };
  $("corte").addEventListener("input", mover);
  mover();
  // En el celular, el botón fijo aparece solo si no se ve otro botón de WhatsApp.
  const visibles = new Set();
  const vigia = new IntersectionObserver((entradas) => {
    for (const e of entradas) e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target);
    $("fija").hidden = visibles.size > 0;
  });
  for (const a of todos("main [data-whatsapp]")) vigia.observe(a);
}
