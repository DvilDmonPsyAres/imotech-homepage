{
  const $ = (id) => document.getElementById(id);
  const crear = (etiqueta, clase, texto) => {
    const el = document.createElement(etiqueta);
    if (clase) el.className = clase;
    if (texto != null) el.textContent = texto;
    return el;
  };
  const nueva = { target: "_blank", rel: "noopener" };

  // ---- Portada
  const vertical = matchMedia("(max-width: 760px)");
  const pintarBoca = () => { $("boca").innerHTML = dibujarBoca(vertical.matches ? "alto" : "largo"); };
  vertical.addEventListener("change", pintarBoca);
  pintarBoca();

  // ---- Datos del consultorio
  for (const el of document.querySelectorAll("[data-dato]")) el.textContent = NEGOCIO[el.dataset.dato];
  const { calificacion, cantidad, fecha } = NEGOCIO.resenas;
  $("resenas").append(crear("b", "", calificacion), ` de calificación en Google Maps, con ${cantidad} reseñas (${fecha})`);
  Object.assign($("resenas"), { href: NEGOCIO.mapa, ...nueva });
  Object.assign($("mapa"), { href: NEGOCIO.mapa, ...nueva });
  for (const [dias, horas] of NEGOCIO.horario) {
    const fila = crear("div");
    fila.append(crear("dt", "", dias), crear("dd", "", horas));
    $("horario").append(fila);
  }
  $("aviso-ejemplo").hidden = $("pie-demo").hidden = !NEGOCIO.catalogoDeEjemplo;

  // ---- Tratamientos y equipo
  for (const t of TRATAMIENTOS) {
    const li = crear("li");
    li.append(crear("h3", "", t.nombre), crear("p", "", t.descripcion));
    $("lista-tratamientos").append(li);
  }
  EQUIPO.forEach((p, i) => {
    const li = crear("li"), texto = crear("div");
    let retrato;
    if (p.foto) {
      retrato = crear("img", "retrato");
      Object.assign(retrato, { src: p.foto, alt: "", loading: "lazy" });
    } else {
      retrato = crear("div", "retrato");
      retrato.innerHTML = dibujarRetrato(i);
    }
    texto.append(crear("h3", "", p.nombre), crear("p", "", p.area));
    li.append(retrato, texto);
    $("lista-equipo").append(li);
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
