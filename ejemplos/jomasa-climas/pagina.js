{
  const $ = (id) => document.getElementById(id);
  const todos = (selector) => document.querySelectorAll(selector);
  const crear = (etiqueta, texto, clase) => {
    const el = document.createElement(etiqueta);
    if (texto != null) el.textContent = texto;
    if (clase) el.className = clase;
    return el;
  };
  const nueva = { target: "_blank", rel: "noopener" };
  const pesos = (n) => `${NEGOCIO.moneda}${Math.round(n).toLocaleString("es-MX")}`;

  // Lo elegido: id del producto y cantidad.
  const carrito = new Map(Object.entries(INICIAL));

  const alCambiar = () => {};
  const precioDe = (p) => p.precio;
  // ---- El cuarto crece con los metros y marca los equipos que alcanzan
  const metros = $("metros");
  const recomendado = () => PRODUCTOS.find((p) => p.hasta >= Number(metros.value) && p.id !== "fijo1");
  const detalles = () => [`Mi cuarto mide: ${metros.value} m²`];
  const medir = () => {
    const p = recomendado();
    $("metros-valor").textContent = `${metros.value} m²`;
    $("sugerencia").textContent = `Te queda el ${p.nombre.replace("Minisplit ", "").toLowerCase()}.`;
    $("cuarto").innerHTML = dibujarCuarto(Number(metros.value));
    for (const x of PRODUCTOS.filter((y) => y.hasta)) fichas.get(x.id).li.classList.toggle("sugerida", x.hasta === p.hasta);
  };

  // ---- Datos del negocio
  for (const el of todos("[data-dato]")) el.textContent = NEGOCIO[el.dataset.dato];
  const { calificacion, cantidad, fecha } = NEGOCIO.resenas;
  $("resenas").append(crear("b", calificacion), ` de calificación en Google Maps, con ${cantidad} reseñas`);
  $("fuente").textContent = `Calificación consultada en ${fecha}.`;
  for (const id of ["resenas", "mapa"]) Object.assign($(id), { href: NEGOCIO.mapa, ...nueva });
  for (const a of todos("[data-llamar]")) a.href = `tel:+52${NEGOCIO.telefono.replace(/\D/g, "")}`;
  for (const { dias, horas } of NEGOCIO.horario) {
    const fila = crear("div");
    fila.append(crear("dt", dias), crear("dd", horas));
    $("horario").append(fila);
  }
  for (const el of todos("[data-ejemplo]")) el.hidden = !NEGOCIO.catalogoDeEjemplo;
  if (NEGOCIO.catalogoDeEjemplo) $("total-texto").textContent = "Total de ejemplo";
  if (!NEGOCIO.whatsapp) console.warn("Falta el número de WhatsApp en datos.js");

  // ---- Catálogo: una ficha por producto, en la lista de su grupo
  const fichas = new Map();
  const cambiar = (p, n) => {
    const cuantos = Math.max(0, Math.min(n, p.max ?? 1));
    if (cuantos) carrito.set(p.id, cuantos); else carrito.delete(p.id);
    pintar(p);
  };
  for (const p of PRODUCTOS) {
    const li = crear("li", null, "ficha");
    const texto = crear("div", null, "texto");
    texto.append(crear("h3", p.nombre), crear("p", p.detalle));
    const precio = crear("p", null, "precio");
    precio.append(crear("b"), " ", crear("span", p.por));
    const control = crear("div", null, "control");
    const agregar = crear("button", "Agregar");
    const menos = crear("button", "−", "paso");
    const cuenta = crear("output");
    const mas = crear("button", "+", "paso");
    for (const b of [agregar, menos, mas]) b.type = "button";
    menos.setAttribute("aria-label", `Quitar uno: ${p.nombre}`);
    mas.setAttribute("aria-label", `Agregar uno más: ${p.nombre}`);
    agregar.addEventListener("click", () => {
      cambiar(p, carrito.has(p.id) ? 0 : 1);
      if (agregar.hidden) mas.focus();
    });
    mas.addEventListener("click", () => {
      cambiar(p, (carrito.get(p.id) ?? 0) + 1);
      if (mas.disabled) menos.focus();
    });
    menos.addEventListener("click", () => {
      cambiar(p, carrito.get(p.id) - 1);
      if (menos.hidden) agregar.focus();
    });
    control.append(agregar, menos, cuenta, mas);
    const dibujo = crear("div", null, "dibujo");
    dibujo.innerHTML = dibujoDe(p);
    li.append(dibujo);
    li.append(texto, precio, control);
    document.querySelector(`[data-grupo="${p.grupo}"]`).append(li);
    fichas.set(p.id, { li, agregar, menos, cuenta, mas, precio: precio.firstChild });
  }

  // ---- Botones rápidos de la portada: agregan o quitan lo mismo que la ficha
  const rapidos = new Map();
  for (const id of $("rapidos") ? DESTACADOS : []) {
    const p = PRODUCTOS.find((x) => x.id === id);
    const b = crear("button", p.corto ?? p.nombre);
    b.type = "button";
    b.addEventListener("click", () => cambiar(p, carrito.has(id) ? 0 : 1));
    $("rapidos").append(b);
    rapidos.set(id, b);
  }

  // ---- Pedido, total y mensaje de WhatsApp
  const mensaje = (lineas, total) => {
    const pedido = lineas.length
      ? [PEDIDO.saludo, "", ...lineas.map(({ p, n, suma }) => `• ${n > 1 ? `${n} × ` : ""}${p.nombre}: ${pesos(suma)}`), `Total: ${pesos(total)}${NEGOCIO.catalogoDeEjemplo ? " (precios de ejemplo)" : ""}`]
      : [PEDIDO.saludoVacio];
    return [...pedido, "", ...detalles(), ...PEDIDO.preguntas.map((x) => `${x}: `)].join("\n");
  };
  const pintar = (ultimo) => {
    const lineas = PRODUCTOS.filter((p) => carrito.has(p.id)).map((p) => ({ p, n: carrito.get(p.id), suma: carrito.get(p.id) * precioDe(p) }));
    const total = lineas.reduce((s, l) => s + l.suma, 0);
    for (const p of PRODUCTOS) {
      const f = fichas.get(p.id), n = carrito.get(p.id) ?? 0, varios = (p.max ?? 1) > 1;
      f.li.classList.toggle("elegida", n > 0);
      f.precio.textContent = pesos(precioDe(p));
      f.agregar.hidden = varios && n > 0;
      f.agregar.textContent = n ? "Quitar" : "Agregar";
      f.agregar.setAttribute("aria-label", `${f.agregar.textContent} ${p.nombre}`);
      f.menos.hidden = f.mas.hidden = f.cuenta.hidden = !varios || !n;
      f.mas.disabled = n >= (p.max ?? 1);
      f.cuenta.textContent = n;
      rapidos.get(p.id)?.setAttribute("aria-pressed", n > 0);
    }
    $("pedido-lista").replaceChildren(...lineas.map(({ p, n, suma }) => {
      const li = crear("li");
      const quitar = crear("button", "×");
      quitar.type = "button";
      quitar.setAttribute("aria-label", `Quitar ${p.nombre}`);
      quitar.addEventListener("click", () => { cambiar(p, 0); ($("pedido-lista").querySelector("button") ?? fichas.get(p.id).agregar).focus(); });
      li.append(crear("span", `${n > 1 ? `${n} × ` : ""}${p.nombre}`), crear("b", pesos(suma)), quitar);
      return li;
    }));
    $("pedido-vacio").hidden = lineas.length > 0;
    $("total").textContent = pesos(total);
    $("fija-cuenta").textContent = lineas.length ? (NEGOCIO.catalogoDeEjemplo ? "Total de ejemplo" : `${lineas.length} en tu lista`) : "Tu lista está vacía";
    $("fija-total").textContent = pesos(total);
    const enlace = `https://wa.me/${NEGOCIO.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(mensaje(lineas, total))}`;
    for (const a of todos("[data-whatsapp]")) Object.assign(a, { href: enlace, ...nueva });
    alCambiar(ultimo);
  };
  for (const p of PRODUCTOS.filter((x) => x.hasta)) fichas.get(p.id).li.querySelector(".texto").append(crear("span", `Hasta ${p.hasta} m²`, "para"));
  metros.addEventListener("input", () => { medir(); pintar(); });
  $("usar").addEventListener("click", () => {
    for (const x of PRODUCTOS) if (x.hasta) carrito.delete(x.id);
    cambiar(recomendado(), 1);
    $("pedido").scrollIntoView();
  });
  medir();
  pintar();

  // En el celular, la barra con el total aparece solo si no se ve otro botón de WhatsApp.
  const visibles = new Set();
  const vigia = new IntersectionObserver((entradas) => {
    for (const e of entradas) e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target);
    $("fija").hidden = visibles.size > 0;
  });
  for (const a of todos("main [data-whatsapp]")) vigia.observe(a);
}
