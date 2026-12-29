{
  const $ = (id) => document.getElementById(id);
  const todos = (selector) => document.querySelectorAll(selector);
  const crear = (etiqueta, texto) => {
    const el = document.createElement(etiqueta);
    if (texto != null) el.textContent = texto;
    return el;
  };
  const nueva = { target: "_blank", rel: "noopener" };

  let mensaje = NEGOCIO.mensaje;

  // ---- WhatsApp: todos los botones abren el mismo mensaje ya escrito
  const enlazar = () => {
    const enlace = `https://wa.me/${NEGOCIO.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(mensaje)}`;
    for (const a of todos("[data-whatsapp]")) Object.assign(a, { href: enlace, ...nueva });
  };
  enlazar();
  if (!NEGOCIO.whatsapp) console.warn("Falta el número de WhatsApp en datos.js");

  // ---- Datos del negocio
  for (const el of todos("[data-dato]")) el.textContent = NEGOCIO[el.dataset.dato];
  const { calificacion, cantidad, fecha } = NEGOCIO.resenas;
  $("resenas").append(crear("b", calificacion), ` de calificación en Google Maps, con ${cantidad} reseñas`);
  $("fuente").textContent = `Calificación consultada en ${fecha}.`;
  for (const id of ["resenas", "mapa"]) Object.assign($(id), { href: NEGOCIO.mapa, ...nueva });
  for (const a of todos("[data-llamar]")) a.href = `tel:+52${NEGOCIO.telefono.replace(/\D/g, "")}`;
  for (const { dias, horas } of NEGOCIO.horario) {
    const fila = crear("div");
    fila.append(crear("dt", dias), crear("dd", horas));
    $("horario").append(fila);
  }
  $("aviso-ejemplo").hidden = $("pie-demo").hidden = !NEGOCIO.catalogoDeEjemplo;


  // ---- Servicios
  for (const s of SERVICIOS) {
    const li = crear("li");
    li.append(crear("h3", s.nombre), crear("p", s.descripcion));
    $("servicios-lista").append(li);
  }

  // ---- Medidor: mueve la figura y escribe los grados en el mensaje
  const control = $("grados");
  let parte = PARTES[0], tocado = false;
  const medir = () => {
    const g = Number(control.value);
    $("figura").setAttribute("viewBox", parte.encuadre);
    $("figura").innerHTML = dibujarMedida(parte.dibujo, g, parte.maximo);
    $("lectura").textContent = `${g}°`;
    control.setAttribute("aria-valuetext", `${g} grados`);
    if (!tocado) return;
    mensaje = NEGOCIO.mensaje.replace("Hasta dónde llego: ", `Hasta dónde llego: ${parte.frase} como ${g} grados`);
    enlazar();
  };
  control.addEventListener("input", () => { tocado = true; medir(); });
  PARTES.forEach((o, i) => {
    const caja = crear("label");
    const campo = Object.assign(crear("input"), { type: "radio", name: "partes", checked: i === 0 });
    campo.addEventListener("change", () => { parte = o; tocado = true; control.max = o.maximo; medir(); });
    caja.append(campo, crear("span", o.nombre));
    $("partes").append(caja);
  });
  medir();
  // En el celular, el botón fijo aparece solo si no se ve otro botón de WhatsApp.
  const visibles = new Set();
  const vigia = new IntersectionObserver((entradas) => {
    for (const e of entradas) e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target);
    $("fija").hidden = visibles.size > 0;
  });
  for (const a of todos("main [data-whatsapp]")) vigia.observe(a);
}
