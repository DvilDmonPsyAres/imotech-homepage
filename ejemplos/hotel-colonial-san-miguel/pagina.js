{
  const $ = (id) => document.getElementById(id);
  const todos = (selector) => document.querySelectorAll(selector);
  const crear = (etiqueta, texto) => {
    const el = document.createElement(etiqueta);
    if (texto != null) el.textContent = texto;
    return el;
  };
  const nueva = { target: "_blank", rel: "noopener" };
  const lista = new Intl.ListFormat("es", { type: "conjunction" });
  const abiertas = new Set(VENTANAS.filter((v) => v.abierta));

  // ---- WhatsApp: todos los botones abren el mismo mensaje ya escrito
  const enlazar = () => {
    const interes = lista.format(VENTANAS.filter((v) => abiertas.has(v)).map((v) => v.interes));
    const mensaje = NEGOCIO.mensaje.replace("{interes}", interes);
    const enlace = `https://wa.me/${NEGOCIO.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(mensaje)}`;
    for (const a of todos("[data-whatsapp]")) Object.assign(a, { href: enlace, ...nueva });
    $("anotado").textContent = interes ? `En tu mensaje: ${interes}.` : "Abre una ventana para anotarla en tu mensaje.";
  };
  if (!NEGOCIO.whatsapp) console.warn("Falta el número de WhatsApp en datos.js");

  // ---- Ventanas: cada una es un botón que abre los postigos
  for (const v of VENTANAS) {
    const boton = crear("button");
    boton.type = "button";
    boton.innerHTML = dibujarVentana(v.escena);
    boton.append(crear("span", v.nombre));
    const pintar = () => boton.setAttribute("aria-pressed", abiertas.has(v));
    boton.addEventListener("click", () => {
      abiertas.has(v) ? abiertas.delete(v) : abiertas.add(v);
      pintar();
      enlazar();
    });
    pintar();
    $("ventanas").append(boton);
  }
  enlazar();

  // ---- Datos del negocio
  for (const el of todos("[data-dato]")) el.textContent = NEGOCIO[el.dataset.dato];
  const { calificacion, cantidad, fecha } = NEGOCIO.resenas;
  $("resenas").append(crear("b", calificacion), ` en Google Maps, con ${cantidad} reseñas`);
  for (const id of ["resenas", "mapa"]) Object.assign($(id), { href: NEGOCIO.mapa, ...nueva });
  for (const a of todos("[data-llamar]")) a.href = `tel:+52${NEGOCIO.telefono.replace(/\D/g, "")}`;
  for (const { que, hora } of NEGOCIO.horas) {
    const fila = crear("div");
    fila.append(crear("dt", que), crear("dd", hora));
    $("horas").append(fila);
  }
  $("fecha").textContent = fecha;
  for (const s of SERVICIOS) $("servicios").append(crear("li", s));
  $("croquis").innerHTML = CROQUIS;
  $("pie-demo").hidden = !NEGOCIO.demostracion;

  // En el celular, el botón fijo aparece solo si no se ve otro botón de WhatsApp.
  new IntersectionObserver(([e]) => { $("fija").hidden = e.isIntersecting; }).observe(document.querySelector("main [data-whatsapp]"));
}
