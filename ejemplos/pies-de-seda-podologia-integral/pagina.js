{
  const $ = (id) => document.getElementById(id);
  const crear = (etiqueta, texto) => {
    const el = document.createElement(etiqueta);
    if (texto != null) el.textContent = texto;
    return el;
  };
  const nueva = { target: "_blank", rel: "noopener" };

  // ---- Ilustraciones
  $("escena").innerHTML = dibujarEscena();
  $("cierre-cinta").innerHTML = dibujarCinta();

  // ---- Datos del consultorio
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

  // ---- Tratamientos y citas
  const listar = (destino, datos) => {
    for (const { nombre, descripcion } of datos) {
      const li = crear("li");
      li.append(crear("h3", nombre), crear("p", descripcion));
      destino.append(li);
    }
  };
  listar($("lista-tratamientos"), TRATAMIENTOS);
  listar($("lista-citas"), CITAS);

  // ---- WhatsApp: todos los botones abren el mismo mensaje ya escrito
  const enlace = `https://wa.me/${NEGOCIO.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(NEGOCIO.mensaje)}`;
  if (!NEGOCIO.whatsapp) console.warn("Falta el número de WhatsApp en datos.js");

  // En el celular, el botón fijo aparece solo si no se ve otro botón de WhatsApp.
  const visibles = new Set();
  const vigia = new IntersectionObserver((entradas) => {
    for (const e of entradas) e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target);
    $("fija").hidden = visibles.size > 0;
  });
  for (const a of document.querySelectorAll("[data-whatsapp]")) {
    Object.assign(a, { href: enlace, ...nueva });
    a.insertAdjacentHTML("afterbegin", ICONO_WHATSAPP);
    if (!$("fija").contains(a)) vigia.observe(a);
  }
}
