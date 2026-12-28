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

  // ---- Tablero: la luz elegida se explica y se escribe en el mensaje
  $("aguja").innerHTML = dibujarAguja();
  const girar = (r) => { $("manecilla").style.transform = `rotate(${-120 + r * 30}deg)`; };
  girar(0);
  $("significado").append(crear("b", "Todas encendidas, como al girar la llave"), "Toca la que se quedó prendida en tu auto.");
  for (const luz of LUCES) {
    const boton = Object.assign(crear("button"), { type: "button", innerHTML: `<svg viewBox="0 0 56 48" aria-hidden="true">${TESTIGOS[luz.dibujo] || ""}</svg>` });
    boton.style.setProperty("--c", luz.roja ? "#ff5a4d" : "#ffc52e");
    boton.setAttribute("aria-pressed", "false");
    boton.append(crear("span", luz.nombre));
    boton.addEventListener("click", () => {
      for (const b of $("luces").children) b.setAttribute("aria-pressed", String(b === boton));
      $("luces").classList.add("elegida");
      girar(luz.revoluciones);
      $("significado").replaceChildren(crear("b", `${luz.nombre}: ${luz.roja ? "roja, detente en cuanto sea seguro" : "amarilla, revísalo pronto"}`), luz.texto);
      mensaje = NEGOCIO.mensaje.replace("Luz que se prendió: ", `Luz que se prendió: ${luz.nombre} (${luz.roja ? "roja" : "amarilla"})`);
      enlazar();
    });
    $("luces").append(boton);
  }
  // En el celular, el botón fijo aparece solo si no se ve otro botón de WhatsApp.
  const visibles = new Set();
  const vigia = new IntersectionObserver((entradas) => {
    for (const e of entradas) e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target);
    $("fija").hidden = visibles.size > 0;
  });
  for (const a of todos("main [data-whatsapp]")) vigia.observe(a);
}
