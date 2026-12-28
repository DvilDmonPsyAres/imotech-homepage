{
  const $ = (id) => document.getElementById(id);
  const crear = (etiqueta, texto) => {
    const el = document.createElement(etiqueta);
    if (texto != null) el.textContent = texto;
    return el;
  };
  const nueva = { target: "_blank", rel: "noopener" };

  $("placa").innerHTML = dibujarRadiografia(NOTAS);

  // ---- Datos del hospital
  for (const el of document.querySelectorAll("[data-dato]")) el.textContent = NEGOCIO[el.dataset.dato];
  const { calificacion, cantidad, fecha } = NEGOCIO.resenas;
  $("resenas").append(crear("b", calificacion), ` de calificación en Google Maps, con ${cantidad} reseñas (${fecha})`);
  for (const a of document.querySelectorAll("[data-mapa]")) Object.assign(a, { href: NEGOCIO.mapa, ...nueva });
  for (const a of document.querySelectorAll("[data-llamar]")) a.href = `tel:+52${NEGOCIO.telefono.replace(/\D/g, "")}`;
  for (const [dias, horas] of NEGOCIO.horario) {
    const fila = crear("div");
    fila.append(crear("dt", dias), crear("dd", horas));
    $("horario").append(fila);
  }
  for (const el of document.querySelectorAll("[data-ejemplo]")) el.hidden = !NEGOCIO.catalogoDeEjemplo;

  // ---- Servicios: el nombre y lo que significa
  for (const { nombre, claro } of SERVICIOS) {
    const fila = crear("div");
    fila.append(crear("dt", nombre), crear("dd", claro));
    $("lista-servicios").append(fila);
  }

  // ---- WhatsApp: todos los botones abren el mismo mensaje ya escrito
  const enlace = `https://wa.me/${NEGOCIO.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(NEGOCIO.mensaje)}`;
  for (const a of document.querySelectorAll("[data-whatsapp]")) Object.assign(a, { href: enlace, ...nueva });
  if (!NEGOCIO.whatsapp) console.warn("Falta el número de WhatsApp en datos.js");

  // En el celular, el botón fijo aparece solo si no se ve otro botón de WhatsApp.
  const visibles = new Set();
  const vigia = new IntersectionObserver((entradas) => {
    for (const e of entradas) e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target);
    $("fija").hidden = visibles.size > 0;
  });
  for (const a of document.querySelectorAll("main [data-whatsapp]")) vigia.observe(a);
}
