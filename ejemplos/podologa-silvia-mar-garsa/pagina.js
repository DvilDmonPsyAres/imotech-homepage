{
  const $ = (id) => document.getElementById(id);
  const todos = (selector) => document.querySelectorAll(selector);
  const crear = (etiqueta, texto) => {
    const el = document.createElement(etiqueta);
    if (texto != null) el.textContent = texto;
    return el;
  };
  const nueva = { target: "_blank", rel: "noopener" };

  let mensaje = NEGOCIO.mensaje;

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
  for (const s of SERVICIOS) {
    const li = crear("li");
    li.append(crear("h3", s.nombre), crear("p", s.descripcion));
    $("servicios-lista").append(li);
  }

  // ---- Huella: la zona elegida se explica y se escribe en el mensaje
  $("huella").innerHTML = dibujarHuella(ZONAS);
  $("olas").innerHTML = OLAS;
  const partes = [...todos(".parte")];
  const mostrar = (i) => {
    partes.forEach((p, k) => p.setAttribute("aria-pressed", String(k === i)));
    $("zona").replaceChildren(crear("b", ZONAS[i].nombre), crear("p", ZONAS[i].texto));
  };
  const elegir = (i) => {
    mostrar(i);
    mensaje = NEGOCIO.mensaje.replace("Dónde me molesta: ", `Dónde me molesta: ${ZONAS[i].nombre.toLowerCase()}`);
    enlazar();
  };
  partes.forEach((p, i) => {
    p.addEventListener("click", () => elegir(i));
    p.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      elegir(i);
    });
  });
  $("zona").replaceChildren(crear("b", "Elige una zona"), crear("p", "Te decimos qué puede ser y lo escribimos en tu mensaje."));
  // En el celular, el botón fijo aparece solo si no se ve otro botón de WhatsApp.
  const visibles = new Set();
  const vigia = new IntersectionObserver((entradas) => {
    for (const e of entradas) e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target);
    $("fija").hidden = visibles.size > 0;
  });
  for (const a of todos("main [data-whatsapp]")) vigia.observe(a);
}
