{
  const $ = (id) => document.getElementById(id);
  const todos = (selector) => document.querySelectorAll(selector);
  const crear = (etiqueta, texto) => {
    const el = document.createElement(etiqueta);
    if (texto != null) el.textContent = texto;
    return el;
  };
  const nueva = { target: "_blank", rel: "noopener" };

  // ---- Datos del negocio
  for (const el of todos("[data-dato]")) el.textContent = NEGOCIO[el.dataset.dato];
  Object.assign($("mapa"), { href: NEGOCIO.mapa, ...nueva });
  for (const a of todos("[data-llamar]")) a.href = `tel:+52${NEGOCIO.telefono.replace(/\D/g, "")}`;
  for (const { dias, horas } of NEGOCIO.horario) {
    const fila = crear("div");
    fila.append(crear("dt", dias), crear("dd", horas));
    $("horario").append(fila);
  }
  $("aviso-ejemplo").hidden = $("pie-demo").hidden = !NEGOCIO.catalogoDeEjemplo;

  // ---- La pieza se aplasta como hule al elegirla o al tocarla
  const quieto = matchMedia("(prefers-reduced-motion: reduce)");
  const aplastar = () => {
    if (quieto.matches) return;
    $("pieza").firstElementChild.animate(
      [[1, 1], [1.16, .74], [.9, 1.12], [1.06, .95], [1, 1]].map(([x, y]) => ({ transform: `scale(${x}, ${y})` })),
      { duration: 620, easing: "ease-out" },
    );
  };
  $("pieza").addEventListener("click", aplastar);

  const elegir = (p, mover) => {
    $("pieza").innerHTML = dibujarPieza(p.dibujo, true);
    $("pieza").setAttribute("aria-label", `${p.nombre}. Toca para apretar la pieza`);
    $("nombre").textContent = p.nombre;
    $("medidas").replaceChildren(...p.medidas.map((m) => crear("li", m)));
    const mensaje = `${NEGOCIO.saludo}\n\nPieza: ${p.nombre}\n${RENGLONES.map((r) => `${r}: `).join("\n")}`;
    const enlace = `https://wa.me/${NEGOCIO.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(mensaje)}`;
    for (const a of todos("[data-whatsapp]")) Object.assign(a, { href: enlace, ...nueva });
    if (mover) aplastar();
  };
  PIEZAS.forEach((p, i) => {
    const etiqueta = crear("label");
    const radio = Object.assign(crear("input"), { type: "radio", name: "pieza", checked: i === 0 });
    radio.addEventListener("change", () => elegir(p, true));
    etiqueta.innerHTML = dibujarPieza(p.dibujo);
    etiqueta.prepend(radio);
    etiqueta.append(crear("span", p.nombre));
    $("formas").append(etiqueta);
  });
  elegir(PIEZAS[0]);

  // En el celular, el botón fijo aparece solo si no se ve otro botón de WhatsApp.
  const visibles = new Set();
  const vigia = new IntersectionObserver((entradas) => {
    for (const e of entradas) e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target);
    $("fija").hidden = visibles.size > 0;
  });
  for (const a of todos("main [data-whatsapp]")) vigia.observe(a);
}
