{
  const $ = (id) => document.getElementById(id);
  const crear = (etiqueta, texto, clase) => {
    const el = document.createElement(etiqueta);
    if (texto != null) el.textContent = texto;
    if (clase) el.className = clase;
    return el;
  };
  const nueva = { target: "_blank", rel: "noopener" };

  // ---- Dibujos
  $("plano").innerHTML = dibujarPlano();
  $("mesa-cierre").innerHTML = dibujarMesa();

  // ---- Datos del salón
  for (const el of document.querySelectorAll("[data-dato]")) el.textContent = NEGOCIO[el.dataset.dato];
  const { calificacion, cantidad, fecha } = NEGOCIO.resenas;
  $("resenas").append(crear("b", calificacion), ` de calificación en Google Maps, con ${cantidad} reseñas (${fecha})`);
  Object.assign($("resenas"), { href: NEGOCIO.mapa, ...nueva });
  Object.assign($("mapa"), { href: NEGOCIO.mapa, ...nueva });
  $("llamar").href = `tel:+52${NEGOCIO.telefono.replace(/\D/g, "")}`;
  for (const [dias, horas] of NEGOCIO.horario) {
    const fila = crear("div");
    fila.append(crear("dt", dias), crear("dd", horas));
    $("horario").append(fila);
  }
  $("aviso-ejemplo").hidden = $("pie-demo").hidden = !NEGOCIO.catalogoDeEjemplo;

  // ---- Paquetes: una flor marca lo que incluye cada uno
  for (const nombre of PAQUETES.nombres) $("nombres").append(Object.assign(crear("th", nombre), { scope: "col" }));
  for (const [concepto, ...incluido] of PAQUETES.incluye) {
    const fila = crear("tr");
    fila.append(Object.assign(crear("th", concepto), { scope: "row" }));
    for (const si of incluido) {
      const celda = crear("td");
      if (si) celda.innerHTML = dibujarFlor();
      celda.append(crear("span", si ? "Incluido" : "No incluido", "oculto"));
      fila.append(celda);
    }
    $("incluye").append(fila);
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
  for (const id of ["boton-portada", "boton-visita", "boton-cierre"]) vigia.observe($(id));
}
