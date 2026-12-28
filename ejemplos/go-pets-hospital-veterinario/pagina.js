{
  const $ = (id) => document.getElementById(id);
  const todos = (selector) => document.querySelectorAll(selector);
  const crear = (etiqueta, texto) => {
    const el = document.createElement(etiqueta);
    if (texto != null) el.textContent = texto;
    return el;
  };
  const nueva = { target: "_blank", rel: "noopener" };

  // ---- Datos del hospital
  for (const el of todos("[data-dato]")) el.textContent = NEGOCIO[el.dataset.dato];
  const { calificacion, cantidad, fecha } = NEGOCIO.resenas;
  $("resenas").append(crear("b", calificacion), ` de calificación en Google Maps, con ${cantidad} reseñas (${fecha})`);
  Object.assign($("resenas"), { href: NEGOCIO.mapa, ...nueva });
  Object.assign($("mapa"), { href: NEGOCIO.mapa, ...nueva });
  for (const a of todos("[data-llamar]")) a.href = `tel:+52${NEGOCIO.telefono.replace(/\D/g, "")}`;
  $("aviso-ejemplo").hidden = $("pie-demo").hidden = !NEGOCIO.catalogoDeEjemplo;

  // ---- Servicios
  for (const [id, lista] of [["con-cita", SERVICIOS.conCita], ["siempre", SERVICIOS.siempre]]) {
    for (const s of lista) {
      const li = crear("li");
      li.append(crear("b", s.nombre), crear("span", s.descripcion));
      $(id).append(li);
    }
  }

  // ---- WhatsApp: todos los botones abren el mismo mensaje ya escrito
  const enlace = `https://wa.me/${NEGOCIO.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(NEGOCIO.mensaje)}`;
  for (const a of todos("[data-whatsapp]")) Object.assign(a, { href: enlace, ...nueva });
  if (!NEGOCIO.whatsapp) console.warn("Falta el número de WhatsApp en datos.js");

  // ---- Reloj: el disco gira hasta dejar arriba la hora de quien visita
  $("reloj").innerHTML = dibujarReloj();
  const reloj = $("reloj").firstElementChild, disco = $("disco");
  const quieto = matchMedia("(prefers-reduced-motion: reduce)");

  const correr = (pasos) => {
    reloj.classList.remove("corre");
    if (quieto.matches) return;
    reloj.style.setProperty("--pasos", pasos); // par: terminan en la misma postura en que empiezan
    reloj.getBoundingClientRect();
    reloj.classList.add("corre");
  };
  // Arriba queda la hora que corresponde al giro, y el centro dice siempre esa misma hora.
  const girar = (grados) => {
    const minutos = ((Math.round(-grados * 4) % 1440) + 1440) % 1440;
    disco.style.transform = `rotate(${grados}deg)`;
    $("hora").textContent = `${Math.floor(minutos / 60)}:${String(minutos % 60).padStart(2, "0")}`;
  };
  const ponerHora = () => {
    const ahora = new Date();
    girar(-(ahora.getHours() * 60 + ahora.getMinutes()) / 4);
  };
  const cadaMinuto = () => setTimeout(() => {
    ponerHora();
    correr(8);
    cadaMinuto();
  }, 60000 - Date.now() % 60000);

  // Al abrir la página, el reloj avanza las últimas cuatro horas hasta la actual.
  ponerHora();
  if (!quieto.matches) {
    const final = -(new Date().getHours() * 60 + new Date().getMinutes()) / 4, inicio = performance.now();
    const paso = (t) => {
      const avance = Math.min(1, Math.max(0, (t - inicio) / 1500));
      if (avance === 1) return ponerHora();
      girar(final + 60 * (1 - avance) ** 3);
      requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
    correr(8);
  }
  cadaMinuto();

  // En el celular, el botón fijo aparece solo si no se ve otro botón de WhatsApp.
  const visibles = new Set();
  const vigia = new IntersectionObserver((entradas) => {
    for (const e of entradas) e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target);
    $("fija").hidden = visibles.size > 0;
  });
  for (const id of ["boton-portada", "boton-servicios", "boton-cierre"]) vigia.observe($(id));
}
