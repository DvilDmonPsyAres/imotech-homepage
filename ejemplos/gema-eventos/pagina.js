{
  const $ = (id) => document.getElementById(id);
  const crear = (etiqueta, texto) => {
    const el = document.createElement(etiqueta);
    if (texto != null) el.textContent = texto;
    return el;
  };
  const nueva = { target: "_blank", rel: "noopener" };

  // ---- Ilustraciones: la gema define las escenas y las demás las reutilizan
  $("gema").innerHTML = dibujos.gema();
  $("vista-salon").innerHTML = dibujos.escena("salon", 0, 0, 600, 600);
  $("vista-comida").innerHTML = dibujos.escena("plato", 20, 50, 360, 300);
  $("vista-brindis").innerHTML = dibujos.escena("brindis", 20, 20, 360, 300);
  $("cierre-gema").innerHTML = dibujos.recorte();

  // ---- Datos del salón
  for (const el of document.querySelectorAll("[data-dato]")) el.textContent = NEGOCIO[el.dataset.dato];
  const { calificacion, cantidad, fecha } = NEGOCIO.resenas;
  $("resenas").append(crear("b", calificacion), ` de calificación en Google Maps, con ${cantidad} reseñas (${fecha})`);
  Object.assign($("resenas"), { href: NEGOCIO.mapa, ...nueva });
  Object.assign($("mapa"), { href: NEGOCIO.mapa, ...nueva });
  $("llamar").href = `tel:+52${NEGOCIO.telefono.replace(/\D/g, "")}`;

  const listar = (destino, pares) => {
    for (const [termino, detalle] of pares) {
      const fila = crear("div");
      fila.append(crear("dt", termino), crear("dd", detalle));
      destino.append(fila);
    }
  };
  listar($("horario"), NEGOCIO.horario);
  listar($("lista-incluye"), INCLUYE.map((i) => [i.nombre, i.descripcion]));
  $("aviso-ejemplo").hidden = $("pie-demo").hidden = !NEGOCIO.catalogoDeEjemplo;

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
