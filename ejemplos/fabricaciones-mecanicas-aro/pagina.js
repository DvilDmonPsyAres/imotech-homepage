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
  Object.assign($("correo"), { href: `mailto:${NEGOCIO.correo}`, textContent: NEGOCIO.correo });
  for (const { dias, horas } of NEGOCIO.horario) {
    const fila = crear("div");
    fila.append(crear("dt", dias), crear("dd", horas));
    $("horario").append(fila);
  }
  $("aviso-ejemplo").hidden = $("pie-demo").hidden = !NEGOCIO.catalogoDeEjemplo;

  // ---- El trabajo elegido cambia el plano, el cuadro y el mensaje de WhatsApp
  const elegir = (trabajo) => {
    $("plano").innerHTML = dibujarPlano(trabajo.dibujo);
    $("nota").textContent = trabajo.nota;
    $("cuadro").replaceChildren(...[["Trabajo", trabajo.nombre], ...RENGLONES.map((r) => [r, ""])].map(([k, v]) => {
      const fila = crear("div");
      fila.append(crear("dt", k), crear("dd", v || "Por completar"));
      if (v) fila.className = "lleno";
      return fila;
    }));
    const mensaje = `${NEGOCIO.saludo}\n\nTrabajo: ${trabajo.nombre}\n${RENGLONES.map((r) => `${r}: `).join("\n")}`;
    const enlace = `https://wa.me/${NEGOCIO.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(mensaje)}`;
    for (const a of todos("[data-whatsapp]")) Object.assign(a, { href: enlace, ...nueva });
  };
  TRABAJOS.forEach((trabajo, i) => {
    const etiqueta = crear("label");
    const radio = Object.assign(crear("input"), { type: "radio", name: "trabajo", checked: i === 0 });
    radio.addEventListener("change", () => elegir(trabajo));
    etiqueta.append(radio, crear("span", trabajo.nombre));
    $("trabajos").append(etiqueta);
  });
  elegir(TRABAJOS[0]);

  // En el celular, el botón fijo aparece solo si no se ve otro botón de WhatsApp.
  const visibles = new Set();
  const vigia = new IntersectionObserver((entradas) => {
    for (const e of entradas) e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target);
    $("fija").hidden = visibles.size > 0;
  });
  for (const a of todos("main [data-whatsapp]")) vigia.observe(a);
}
