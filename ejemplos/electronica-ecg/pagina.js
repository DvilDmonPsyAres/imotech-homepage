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

  // ---- Falla y equipo se escriben en el mismo mensaje de WhatsApp
  let falla = FALLAS[0];
  let equipo = "";
  const enlazar = () => {
    const mensaje = `${NEGOCIO.saludo}\n\nEquipo: ${equipo}\nFalla: ${falla.nombre}\n${RENGLONES.map((r) => `${r}: `).join("\n")}`;
    const enlace = `https://wa.me/${NEGOCIO.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(mensaje)}`;
    for (const a of todos("[data-whatsapp]")) Object.assign(a, { href: enlace, ...nueva });
  };

  const elegirFalla = (f) => {
    falla = f;
    $("pantalla").innerHTML = dibujarSenal(f.senal);
    $("lectura").textContent = f.lectura;
    enlazar();
  };
  FALLAS.forEach((f, i) => {
    const etiqueta = crear("label");
    const radio = Object.assign(crear("input"), { type: "radio", name: "falla", checked: i === 0 });
    radio.addEventListener("change", () => elegirFalla(f));
    etiqueta.append(radio, crear("span", f.nombre));
    $("fallas").append(etiqueta);
  });

  // Tocar otra vez el mismo equipo lo quita del mensaje.
  for (const e of EQUIPOS) {
    const boton = Object.assign(crear("button"), { type: "button", innerHTML: dibujarEquipo(e.dibujo) });
    boton.append(crear("span", e.nombre));
    boton.setAttribute("aria-pressed", "false");
    boton.addEventListener("click", () => {
      equipo = equipo === e.nombre ? "" : e.nombre;
      for (const b of $("equipos-lista").children) b.setAttribute("aria-pressed", String(b === boton && equipo !== ""));
      enlazar();
    });
    $("equipos-lista").append(boton);
  }
  elegirFalla(falla);

  // En el celular, el botón fijo aparece solo si no se ve otro botón de WhatsApp.
  const visibles = new Set();
  const vigia = new IntersectionObserver((entradas) => {
    for (const e of entradas) e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target);
    $("fija").hidden = visibles.size > 0;
  });
  for (const a of todos("main [data-whatsapp]")) vigia.observe(a);
}
