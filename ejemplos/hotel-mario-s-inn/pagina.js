{
  const $ = (id) => document.getElementById(id);
  const todos = (selector) => document.querySelectorAll(selector);
  const crear = (etiqueta, texto) => {
    const el = document.createElement(etiqueta);
    if (texto != null) el.textContent = texto;
    return el;
  };
  const nueva = { target: "_blank", rel: "noopener" };
  const elegido = { origen: "", habitacion: "" };

  // ---- WhatsApp: todos los botones abren el mismo mensaje ya escrito
  const enlazar = () => {
    const mensaje = NEGOCIO.mensaje.replace("{origen}", elegido.origen).replace("{habitacion}", elegido.habitacion);
    const enlace = `https://wa.me/${NEGOCIO.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(mensaje)}`;
    for (const a of todos("[data-whatsapp]")) Object.assign(a, { href: enlace, ...nueva });
  };
  enlazar();
  if (!NEGOCIO.whatsapp) console.warn("Falta el número de WhatsApp en datos.js");

  // Grupo de botones donde solo uno queda elegido
  const elegir = (grupo, boton, clave, valor) => {
    for (const b of grupo.children) b.setAttribute("aria-pressed", b === boton);
    elegido[clave] = valor;
    enlazar();
  };

  // ---- Carretera: el coche llega por el lado de donde vienes
  $("escena").innerHTML = dibujarEscena();
  const coche = $("coche");
  const LUGAR = { izquierda: [-420, 690, 1], derecha: [1620, 900, -1] };
  const poner = (x, mira) => coche.setAttribute("transform", `translate(${x} 596) scale(${mira} 1)`);
  const quieto = matchMedia("(prefers-reduced-motion: reduce)");
  let cuadro;
  const manejar = (lado) => {
    const [desde, hasta, mira] = LUGAR[lado];
    cancelAnimationFrame(cuadro);
    if (quieto.matches) return poner(hasta, mira);
    let inicio;
    const paso = (t) => {
      inicio ??= t;
      const p = Math.min((t - inicio) / 1600, 1);
      poner(desde + (hasta - desde) * (1 - (1 - p) ** 3), mira);
      if (p < 1) cuadro = requestAnimationFrame(paso);
    };
    cuadro = requestAnimationFrame(paso);
  };
  poner(LUGAR.izquierda[1], 1);

  for (const o of ORIGENES) {
    const boton = crear("button", o.nombre);
    boton.type = "button";
    boton.setAttribute("aria-pressed", false);
    boton.addEventListener("click", () => {
      elegir($("origenes"), boton, "origen", o.nombre.toLowerCase().startsWith("el ") ? o.nombre.toLowerCase() : o.nombre);
      $("anotado").textContent = `Anotado en tu mensaje: vienes de ${elegido.origen}.`.replace("de el ", "del ");
      manejar(o.lado);
    });
    $("origenes").append(boton);
  }
  $("anotado").textContent = "Elige tu origen y mira llegar tu coche.";

  // ---- Habitaciones
  for (const h of HABITACIONES) {
    const boton = crear("button");
    boton.type = "button";
    boton.setAttribute("aria-pressed", false);
    boton.innerHTML = dibujarCuarto(h.camas);
    boton.append(crear("strong", h.nombre), crear("span", h.detalle));
    boton.addEventListener("click", () => elegir($("cuartos"), boton, "habitacion", h.nombre.toLowerCase()));
    $("cuartos").append(boton);
  }
  $("todas").textContent = EN_TODAS;

  // ---- Datos del negocio
  for (const el of todos("[data-dato]")) el.textContent = NEGOCIO[el.dataset.dato];
  Object.assign($("mapa"), { href: NEGOCIO.mapa, ...nueva });
  for (const a of todos("[data-llamar]")) a.href = `tel:+52${NEGOCIO.telefono.replace(/\D/g, "")}`;
  for (const { que, hora, nota } of NEGOCIO.horas) {
    const fila = crear("div");
    fila.append(crear("dt", que), crear("dd", hora), crear("dd", nota));
    $("horas").append(fila);
  }
  $("pie-demo").hidden = !NEGOCIO.demostracion;

  // En el celular, el botón fijo aparece solo si no se ve otro botón de WhatsApp.
  new IntersectionObserver(([e]) => { $("fija").hidden = e.isIntersecting; }).observe(document.querySelector("main [data-whatsapp]"));
}
