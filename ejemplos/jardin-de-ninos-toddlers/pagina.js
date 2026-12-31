{
  const $ = (id) => document.getElementById(id);
  const todos = (selector) => document.querySelectorAll(selector);
  const crear = (etiqueta, texto) => {
    const el = document.createElement(etiqueta);
    if (texto != null) el.textContent = texto;
    return el;
  };
  const nueva = { target: "_blank", rel: "noopener" };

  // ---- WhatsApp: todos los botones abren el mismo mensaje ya escrito
  const enlazar = (mensaje) => {
    const enlace = `https://wa.me/${NEGOCIO.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(mensaje)}`;
    for (const a of todos("[data-whatsapp]")) Object.assign(a, { href: enlace, ...nueva });
  };
  enlazar(NEGOCIO.mensaje);
  if (!NEGOCIO.whatsapp) console.warn("Falta el número de WhatsApp en datos.js");

  // ---- Datos de la escuela
  for (const el of todos("[data-dato]")) el.textContent = NEGOCIO[el.dataset.dato];
  Object.assign($("mapa"), { href: NEGOCIO.mapa, ...nueva });
  for (const a of todos("[data-llamar]")) a.href = `tel:+52${NEGOCIO.telefono.replace(/\D/g, "")}`;
  for (const el of todos("[data-ejemplo]")) el.hidden = !NEGOCIO.datosDeEjemplo;
  const { calificacion, cantidad, fecha } = NEGOCIO.resenas;
  $("resenas").append(crear("b", calificacion), `en Google Maps, con ${cantidad} opiniones (${fecha})`);
  Object.assign($("resenas"), { href: NEGOCIO.mapa, ...nueva });

  // ---- Un día
  for (const m of DIA) {
    const li = crear("li");
    li.style.setProperty("--h", m.horas);
    li.style.setProperty("--c", m.color);
    if (m.letra) li.style.setProperty("--t", m.letra);
    li.append(crear("b", m.nombre), crear("span", m.desde));
    $("horas").append(li);
  }

  // ---- Bloques: la etapa cambia la figura y se escribe en el mensaje
  $("bloques").innerHTML = dibujarBloques();
  const armar = (etapa, elegida) => {
    acomodar($("bloques").firstElementChild, etapa.figura);
    $("frase").textContent = etapa.frase;
    for (const b of todos("#etapas button")) b.setAttribute("aria-pressed", b.textContent === etapa.nombre);
    if (elegida) enlazar(NEGOCIO.mensaje.replace("Etapa: ", `Etapa: ${etapa.nombre.toLowerCase()}`));
  };
  for (const etapa of ETAPAS) {
    const b = crear("button", etapa.nombre);
    b.type = "button";
    b.addEventListener("click", () => armar(etapa, true));
    $("etapas").append(b);
  }
  armar(ETAPAS[2], false);

  // En el celular, el botón fijo aparece solo si no se ve otro botón de WhatsApp.
  const visibles = new Set();
  const vigia = new IntersectionObserver((entradas) => {
    for (const e of entradas) e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target);
    $("fija").hidden = visibles.size > 0;
  });
  for (const a of todos("main [data-whatsapp]")) vigia.observe(a);
}
