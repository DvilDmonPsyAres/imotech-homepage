// Lógica de la página. Los textos, precios y horarios se editan en datos.js.
const Pagina = (() => {
  const $ = (s, d = document) => d.querySelector(s), $$ = (s, d = document) => [...d.querySelectorAll(s)];
  const lista = typeof MENU === "undefined" ? [] : MENU;
  const estado = { evento: EVENTOS[0].id, invitados: 80, elegidos: new Set(), fecha: null, hora: null };
  const avisar = [];
  const evento = () => EVENTOS.find((e) => e.id === estado.evento);
  const dinero = (n) => `${NEGOCIO.moneda}${n.toLocaleString("es-MX")}`;
  const crear = (tag, clase, texto) => { const e = document.createElement(tag); if (clase) e.className = clase; if (texto != null) e.textContent = texto; return e; };
  const elegidos = () => lista.filter((m) => estado.elegidos.has(m.id));
  const porPersona = () => elegidos().reduce((s, m) => s + m.precio, 0);
  const fechaLarga = (d) => d.toLocaleDateString("es-MX", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const horaTexto = (h) => { const m = Math.round((h % 1) * 60), t = Math.floor(h); return `${((t + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${t < 12 ? "a. m." : "p. m."}`; };

  function mensaje() {
    const l = [`Hola, ${NEGOCIO.nombre}.`];
    if (document.documentElement.dataset.plan === "presencia") l.push("Vi su página y quiero cotizar un banquete.", "", "Evento: ", "Fecha: ", "Invitados: ", "Mi nombre: ");
    else {
      l.push(estado.fecha ? "Quiero agendar una degustación." : "Quiero cotizar este banquete.", "", `Evento: ${evento().nombre}`, `Invitados: ${estado.invitados}`);
      if (estado.fecha) l.push(`Día: ${fechaLarga(estado.fecha)}`, `Hora: ${horaTexto(estado.hora)}`);
      const nombre = $("#nombre")?.value.trim(); if (nombre) l.push(`Nombre: ${nombre}`);
      if (elegidos().length) l.push("", "Lo que elegí:", ...elegidos().map((m) => `- ${m.nombre}: ${dinero(m.precio)} por persona`), "", `Por persona: ${dinero(porPersona())}`, `Total estimado: ${dinero(porPersona() * estado.invitados)}`);
    }
    return l.join("\n");
  }
  const enlace = () => `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(mensaje())}`;

  function cambiar() {
    $$("[data-eventos] input").forEach((i) => { i.checked = i.value === estado.evento; });
    $$("[data-invitados]").forEach((e) => { e.textContent = estado.invitados; });
    const n = elegidos().length, total = porPersona() * estado.invitados;
    $$("[data-total]").forEach((e) => { e.textContent = dinero(total); });
    $$("[data-persona]").forEach((e) => { e.textContent = n ? `${dinero(porPersona())} por persona, ${estado.invitados} invitados` : "Elige al menos un platillo"; });
    const cuenta = $("#cuenta");
    if (cuenta) cuenta.replaceChildren(...(n ? elegidos().map((m) => { const li = crear("li"); li.append(crear("span", "", m.nombre), crear("b", "", dinero(m.precio * estado.invitados))); return li; }) : [crear("li", "vacia", "Todavía no eliges platillos. Toca los que te gusten y aquí verás la cuenta.")]));
    const cita = $("#cita"); if (cita) cita.textContent = estado.fecha && estado.hora ? `${fechaLarga(estado.fecha)}, ${horaTexto(estado.hora)}` : estado.fecha ? `${fechaLarga(estado.fecha)}. Falta la hora.` : "Falta elegir el día y la hora.";
    $$("[data-whatsapp]").forEach((a) => { a.href = enlace(); });
    const enviar = $("#enviar");
    if (enviar) {
      const falta = document.documentElement.dataset.plan !== "catalogo" ? (!estado.fecha ? "dia" : !estado.hora ? "horas" : null) : n ? null : "menu";
      enviar.dataset.falta = falta || "";
      enviar.textContent = falta === "menu" ? "Elegir platillos" : falta === "dia" ? "Elegir día" : falta === "horas" ? "Elegir hora" : document.documentElement.dataset.plan !== "catalogo" ? "Agendar por WhatsApp" : "Enviar pedido por WhatsApp";
      enviar.href = falta ? `#${falta}` : enlace();
    }
    const atajo = $(".barra a");
    if (atajo && cita) { const lista = estado.fecha && estado.hora; atajo.textContent = lista ? "Ver mi cita" : "Elegir día"; atajo.href = lista ? "#cita-final" : "#dia"; }
    avisar.forEach((f) => f());
  }

  /* Tipo de evento */
  $$("[data-eventos]").forEach((caja, grupo) => EVENTOS.forEach((e, k) => {
    const l = crear("label", "ficha"), i = Object.assign(crear("input"), { type: "radio", name: `evento-${grupo}`, value: e.id, checked: !k });
    i.addEventListener("change", () => { estado.evento = e.id; cambiar(); });
    const s = crear("span", "", e.nombre); s.style.setProperty("--flor", e.flor); l.append(i, s); caja.append(l);
  }));

  /* Invitados */
  const rango = $("#invitados");
  if (rango) rango.addEventListener("input", () => { estado.invitados = +rango.value; rango.setAttribute("aria-valuetext", `${rango.value} invitados`); cambiar(); });
  $$("[data-paso]").forEach((b) => b.addEventListener("click", () => { rango.value = +rango.value + +b.dataset.paso; rango.dispatchEvent(new Event("input")); }));

  /* Menú */
  const cajaMenu = $("#lista-menu");
  if (cajaMenu) for (const tiempo of [...new Set(lista.map((m) => m.tiempo))]) {
    const f = crear("fieldset", "tiempo"); f.append(crear("legend", "", tiempo));
    for (const m of lista.filter((x) => x.tiempo === tiempo)) {
      const l = crear("label", "plato"), i = Object.assign(crear("input"), { type: "checkbox", value: m.id, id: `m-${m.id}` }), t = crear("span", "plato__texto");
      t.append(crear("b", "", m.nombre), crear("small", "", m.detalle));
      if (m.foto) { const f = Object.assign(crear("img", "plato__foto"), { src: m.foto, alt: "", width: 200, height: 200, loading: "lazy" }); l.append(f); }
      const p = crear("span", "plato__precio", dinero(m.precio)); p.append(crear("small", "", "por persona"));
      i.addEventListener("change", () => { estado.elegidos[i.checked ? "add" : "delete"](m.id); if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(8); cambiar(); });
      l.append(i, crear("i", "plato__marca"), t, p); f.append(l);
    }
    cajaMenu.append(f);
  }
  function senalar(id) { const l = $(`#m-${id}`)?.closest("label"); if (!l) return; l.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); l.classList.remove("senalado"); void l.offsetWidth; l.classList.add("senalado"); }

  /* Calendario y horas */
  const cal = $("#calendario");
  if (cal) {
    const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
    let mes = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
    const desde = new Date(hoy); desde.setDate(desde.getDate() + CITAS.diasDeAnticipacion);
    const libre = (d) => d >= desde && CITAS.horario[d.getDay()]?.length;
    if (![...Array(31)].some((_, k) => { const d = new Date(hoy); d.setDate(d.getDate() + k + 1); return d.getMonth() === mes.getMonth() && libre(d); })) mes = new Date(mes.getFullYear(), mes.getMonth() + 1, 1);
    const primero = new Date(mes), ultimo = new Date(mes.getFullYear(), mes.getMonth() + CITAS.mesesAdelante, 1);
    const pintarHoras = () => {
      const h = $("#lista-horas"); h.replaceChildren();
      if (!estado.fecha) { h.append(crear("p", "vacia", "Primero elige un día.")); return; }
      for (const v of CITAS.horario[estado.fecha.getDay()]) {
        const l = crear("label", "hora"), i = Object.assign(crear("input"), { type: "radio", name: "hora", value: v, checked: estado.hora === v });
        i.addEventListener("change", () => { estado.hora = v; cambiar(); }); l.append(i, crear("span", "", horaTexto(v))); h.append(l);
      }
    };
    const pintarMes = () => {
      $("#mes").textContent = mes.toLocaleDateString("es-MX", { month: "long", year: "numeric" });
      $("#antes").disabled = mes <= primero; $("#despues").disabled = mes >= ultimo;
      cal.replaceChildren(...["L", "M", "M", "J", "V", "S", "D"].map((d) => { const e = crear("span", "semana", d); e.setAttribute("aria-hidden", "true"); return e; }));
      for (let k = 0; k < (mes.getDay() + 6) % 7; k++) cal.append(crear("span"));
      for (let d = new Date(mes); d.getMonth() === mes.getMonth(); d.setDate(d.getDate() + 1)) {
        const dia = new Date(d), b = Object.assign(crear("button", "dia", dia.getDate()), { type: "button", disabled: !libre(dia) });
        b.setAttribute("aria-label", fechaLarga(dia)); b.setAttribute("aria-pressed", String(+dia === +estado.fecha));
        b.addEventListener("click", () => {
          estado.fecha = dia; if (!CITAS.horario[dia.getDay()].includes(estado.hora)) estado.hora = null;
          $$(".dia", cal).forEach((x) => x.setAttribute("aria-pressed", String(x === b))); pintarHoras(); cambiar();
        });
        cal.append(b);
      }
    };
    $("#antes").addEventListener("click", () => { mes = new Date(mes.getFullYear(), mes.getMonth() - 1, 1); pintarMes(); });
    $("#despues").addEventListener("click", () => { mes = new Date(mes.getFullYear(), mes.getMonth() + 1, 1); pintarMes(); });
    pintarMes(); pintarHoras();
  }
  $("#nombre")?.addEventListener("input", cambiar);
  document.addEventListener("click", (e) => { const a = e.target.closest("a[data-whatsapp], #enviar"); if (a?.href.includes("wa.me")) a.href = enlace(); }, true);

  // Deja lugar para el aviso de propuesta cuando la página se publica como muestra.
  const barra = $(".imo-aviso");
  if (barra) new ResizeObserver(() => document.documentElement.style.setProperty("--tope", `${barra.offsetHeight}px`)).observe(barra);
  if (!NEGOCIO.catalogoDeEjemplo) $$(".ejemplo").forEach((e) => e.remove());
  cambiar();
  return { estado, evento, senalar, alCambiar: (f) => avisar.push(f) };
})();
