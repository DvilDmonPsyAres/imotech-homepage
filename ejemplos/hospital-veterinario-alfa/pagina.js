{
  const $ = (id) => document.getElementById(id);
  const crear = (etiqueta, texto) => {
    const el = document.createElement(etiqueta);
    if (texto != null) el.textContent = texto;
    return el;
  };
  const nueva = { target: "_blank", rel: "noopener" };

  // ---- Ilustraciones
  $("escena-ancha").innerHTML = DIBUJOS.portadaAncha;
  $("escena-celular").innerHTML = DIBUJOS.portadaCelular;
  $("correa").innerHTML = DIBUJOS.cierre;

  // ---- Datos del hospital
  for (const el of document.querySelectorAll("[data-dato]")) el.textContent = NEGOCIO[el.dataset.dato];
  const { calificacion, cantidad, fecha } = NEGOCIO.resenas;
  $("resenas").textContent = `${calificacion} en Google Maps, con ${cantidad} reseñas (${fecha})`;
  Object.assign($("resenas"), { href: NEGOCIO.mapa, ...nueva });
  Object.assign($("mapa"), { href: NEGOCIO.mapa, ...nueva });
  $("llamar").href = `tel:+52${NEGOCIO.telefono.replace(/\D/g, "")}`;
  for (const [dias, horas] of NEGOCIO.horario) {
    const fila = crear("div");
    fila.append(crear("dt", dias), crear("dd", horas));
    $("horario").append(fila);
  }
  $("aviso-ejemplo").hidden = $("pie-demo").hidden = !NEGOCIO.catalogoDeEjemplo;

  // ---- Servicios
  for (const { nombre, descripcion } of SERVICIOS) {
    const li = crear("li");
    li.append(crear("h3", nombre), crear("p", descripcion));
    $("lista-servicios").append(li);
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
  vigia.observe($("boton-portada"));
  vigia.observe($("boton-cierre"));
}
