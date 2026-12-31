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
  $("opinion").textContent = NEGOCIO.opinion;

  // ---- Niveles
  for (const n of NIVELES) {
    const li = crear("li");
    li.style.setProperty("--c", n.color);
    li.append(crear("h3", n.nombre), crear("p", n.texto));
    $("niveles").append(li);
  }

  // ---- Gises: cambian el idioma del dibujo y lo escriben en el mensaje
  const escribir = (idioma, elegido) => {
    $("dibujo").style.setProperty("--gis", idioma.gis);
    $("dibujo").innerHTML = dibujarPizarron(idioma.palabras, idioma.codigo);
    for (const b of todos("#gises button")) b.setAttribute("aria-pressed", b.textContent === idioma.nombre);
    if (elegido) enlazar(NEGOCIO.mensaje.replace("nos interesa: ", `nos interesa: ${idioma.nombre.toLowerCase()}`));
  };
  for (const idioma of IDIOMAS) {
    const b = crear("button", idioma.nombre);
    b.type = "button";
    b.style.setProperty("--c", idioma.gis);
    b.addEventListener("click", () => escribir(idioma, true));
    $("gises").append(b);
  }
  escribir(IDIOMAS[2], false);

  // En el celular, el botón fijo aparece solo si no se ve otro botón de WhatsApp.
  const visibles = new Set();
  const vigia = new IntersectionObserver((entradas) => {
    for (const e of entradas) e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target);
    $("fija").hidden = visibles.size > 0;
  });
  for (const a of todos("main [data-whatsapp]")) vigia.observe(a);
}
