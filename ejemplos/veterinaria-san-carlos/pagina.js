{
  const $ = (id) => document.getElementById(id);
  const todos = (selector) => document.querySelectorAll(selector);
  const crear = (etiqueta, texto) => {
    const el = document.createElement(etiqueta);
    if (texto != null) el.textContent = texto;
    return el;
  };
  const nueva = { target: "_blank", rel: "noopener" };

  const mensaje = NEGOCIO.mensaje;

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

  // ---- Fachada: abierta o cerrada según el horario y la hora de Monterrey
  $("fachada").innerHTML = dibujarFachada();
  const DIAS = { "Lunes a viernes": [1, 2, 3, 4, 5], Sábado: [6], Domingo: [0] };
  const revisarHora = () => {
    const ahora = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Monterrey" }));
    const hoy = NEGOCIO.horario.find((h) => (DIAS[h.dias] || []).includes(ahora.getDay()));
    const [abre, cierra] = (hoy ? hoy.horas : "").split(" a ").map((h) => h.split(":").reduce((a, m) => a * 60 + Number(m), 0));
    const minuto = ahora.getHours() * 60 + ahora.getMinutes();
    const abierto = cierra > 0 && minuto >= abre && minuto < cierra;
    $("fachada").firstElementChild.classList.toggle("abierta", abierto);
    $("abierto").textContent = abierto ? `Hoy abrimos hasta las ${hoy.horas.split(" a ")[1]}.` : "Ahora está cerrado, pero puedes dejar tu mensaje.";
  };
  setTimeout(revisarHora, 200);
  setInterval(revisarHora, 60000);
  // En el celular, el botón fijo aparece solo si no se ve otro botón de WhatsApp.
  const visibles = new Set();
  const vigia = new IntersectionObserver((entradas) => {
    for (const e of entradas) e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target);
    $("fija").hidden = visibles.size > 0;
  });
  for (const a of todos("main [data-whatsapp]")) vigia.observe(a);
}
