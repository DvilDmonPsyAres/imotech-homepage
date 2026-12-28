{
  const $ = (id) => document.getElementById(id);
  const crear = (etiqueta, clase, texto) => {
    const el = document.createElement(etiqueta);
    if (clase) el.className = clase;
    if (texto != null) el.textContent = texto;
    return el;
  };
  const nueva = { target: "_blank", rel: "noopener" };

  // ---- Ilustraciones
  $("escena-ancha").innerHTML = DIBUJOS.portadaAncha;
  $("escena-celular").innerHTML = DIBUJOS.portadaCelular;
  $("reflejo").innerHTML = DIBUJOS.cierre;

  // ---- Datos del salón
  for (const el of document.querySelectorAll("[data-dato]")) el.textContent = NEGOCIO[el.dataset.dato];
  const { calificacion, cantidad, fecha } = NEGOCIO.resenas;
  $("resenas").textContent = `${calificacion} en Google Maps, con ${cantidad} reseñas (${fecha})`;
  Object.assign($("resenas"), { href: NEGOCIO.mapa, ...nueva });
  Object.assign($("mapa"), { href: NEGOCIO.mapa, ...nueva });
  $("llamar").href = `tel:+52${NEGOCIO.telefono.replace(/\D/g, "")}`;
  for (const [dias, horas] of NEGOCIO.horario) {
    const fila = crear("div");
    fila.append(crear("dt", "", dias), crear("dd", "", horas));
    $("horario").append(fila);
  }
  $("aviso-ejemplo").hidden = $("pie-demo").hidden = !NEGOCIO.catalogoDeEjemplo;
  // Cada evento va en su propia etiqueta para que "XV años" no se parta en dos líneas
  for (const { type, value } of new Intl.ListFormat("es-MX").formatToParts(EVENTOS)) $("lista-eventos").append(type === "element" ? crear("span", "evento", value) : value);

  // ---- Paquetes: cuelgan de una rama con una, dos o tres cerezas
  PAQUETES.forEach(({ nombre, suma, incluye }, i) => {
    const paquete = crear("article", "paquete"), racimo = crear("div", "racimo"), ul = crear("ul");
    racimo.innerHTML = DIBUJOS.racimos[Math.min(i, DIBUJOS.racimos.length - 1)];
    for (const linea of incluye) ul.append(crear("li", "", linea));
    paquete.append(racimo, crear("h3", "", nombre));
    if (suma) paquete.append(crear("p", "suma", suma));
    paquete.append(ul);
    $("lista-paquetes").append(paquete);
  });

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
