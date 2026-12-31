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

  // ---- Tabla de niveles
  for (const n of NIVELES) {
    const tr = crear("tr");
    const th = crear("th", n.nombre);
    th.scope = "row";
    tr.append(th, crear("td", n.ofrece), crear("td", n.pregunta));
    $("tabla").append(tr);
  }

  // ---- Papalote: el nivel cambia la altura y se escribe en el mensaje
  $("paisaje").innerHTML = dibujarPaisaje();
  let actual = NIVEL_INICIAL;
  const subir = (i, elegido) => {
    actual = i;
    const nivel = NIVELES[i];
    volar($("paisaje"), i);
    $("mirador").replaceChildren(crear("strong", `${nivel.nombre}. `), nivel.ofrece);
    [...todos("#altura button")].forEach((b, k) => b.setAttribute("aria-pressed", k === i));
    if (elegido) enlazar(NEGOCIO.mensaje.replace("Nivel: ", `Nivel: ${nivel.nombre.toLowerCase()}`));
  };
  NIVELES.forEach((nivel, i) => {
    const b = crear("button", nivel.nombre);
    b.type = "button";
    b.addEventListener("click", () => subir(i, true));
    $("altura").append(b);
  });
  subir(NIVEL_INICIAL, false);
  addEventListener("resize", () => volar($("paisaje"), actual));

  // En el celular, el botón fijo aparece solo si no se ve otro botón de WhatsApp.
  const visibles = new Set();
  const vigia = new IntersectionObserver((entradas) => {
    for (const e of entradas) e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target);
    $("fija").hidden = visibles.size > 0;
  });
  for (const a of todos("main [data-whatsapp]")) vigia.observe(a);
}
