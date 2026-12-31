// Lógica de la página. Número, precios y ejemplos se editan en datos.js.
(() => {
  const $ = (s, raiz = document) => raiz.querySelector(s);
  const $$ = (s, raiz = document) => [...raiz.querySelectorAll(s)];
  const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)");

  const enlace = (texto) => `https://wa.me/${DATOS.whatsapp}?text=${encodeURIComponent(texto)}`;
  const dinero = (n) => `MX$ ${n.toLocaleString("es-MX")}`;

  let elegido = null; // negocio que la persona eligió en los ejemplos

  /* ---------- Precios y enlaces ---------- */

  $$("[data-precio]").forEach((el) => { el.textContent = dinero(DATOS.precios[el.dataset.precio]); });

  // Si ya eligió un negocio, el mensaje lo menciona.
  const conNegocio = (texto) => {
    if (!elegido || texto.endsWith(":")) return texto;
    if (texto.includes("mi negocio")) return texto.replace("mi negocio", elegido.frase);
    return `${texto} Es para ${elegido.frase}.`;
  };

  const flotante = $("#flotante");
  let seccion = null;

  function actualizarEnlaces() {
    $$("[data-wa]").forEach((a) => { a.href = enlace(conNegocio(a.dataset.wa)); });
    if (seccion) flotante.href = enlace(conNegocio(seccion.dataset.mensaje));
  }

  /* ---------- Logo animado: se reproduce una vez ---------- */

  const video = $("#logo-animado");
  if (!sinMovimiento.matches) {
    video.play().catch(() => { /* sin reproducción automática queda la imagen final */ });
  }

  /* ---------- Ejemplos por negocio ---------- */

  const giros = $("#giros");
  const chat = $("#chat");
  const captura = $("#captura");
  let relojes = [];
  let chatVisto = false;

  DATOS.negocios.forEach((n, i) => {
    const etiqueta = document.createElement("label");
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "giro";
    radio.value = n.id;
    radio.checked = i === 0;
    const texto = document.createElement("span");
    texto.textContent = n.nombre;
    etiqueta.append(radio, texto);
    giros.append(etiqueta);
  });

  function conversar(negocio) {
    relojes.forEach(clearTimeout);
    relojes = [];
    chat.replaceChildren(...negocio.chat.map((m) => {
      const li = document.createElement("li");
      li.className = m.de;
      const quien = document.createElement("span");
      quien.className = "solo-lector";
      quien.textContent = m.de === "agente" ? "Agente IA: " : "Cliente: ";
      li.append(quien, m.texto);
      return li;
    }));
    const mensajes = [...chat.children];
    if (sinMovimiento.matches || !chatVisto) {
      if (sinMovimiento.matches) mensajes.forEach((li) => li.classList.add("visible"));
      return;
    }
    let espera = 250;
    mensajes.forEach((li) => {
      if (li.classList.contains("agente")) {
        relojes.push(setTimeout(() => li.classList.add("escribiendo"), espera));
        espera += 900;
      }
      relojes.push(setTimeout(() => {
        li.classList.remove("escribiendo");
        li.classList.add("visible");
      }, espera));
      espera += 850;
    });
  }

  function mostrar(negocio) {
    captura.src = negocio.imagen;
    captura.alt = negocio.alt;
    $("#sitio").textContent = negocio.sitio;
    $("#chat-nombre").textContent = negocio.sitio;
    $("#chat-hora").textContent = negocio.hora;
    $("#recibes").textContent = negocio.recibes;
    const cta = $("#cta-ejemplo");
    $("span", cta).textContent = `Quiero algo así para ${negocio.frase}`;
    cta.href = enlace(`Hola, vi el ejemplo de ${negocio.nombre.toLowerCase()} en su página y quiero algo así para ${negocio.frase}. ¿Me envían una propuesta?`);
    conversar(negocio);
  }

  const cotizador = $("#cotizador");

  giros.addEventListener("change", (e) => {
    const campo = cotizador.elements.negocio;
    // Solo se rellena si está vacío o conserva lo que pusimos antes.
    const nuestro = !campo.value || (elegido && campo.value === elegido.nombre);
    elegido = DATOS.negocios.find((n) => n.id === e.target.value);
    if (nuestro) campo.value = elegido.nombre;
    chatVisto = true;
    mostrar(elegido);
    escribir();
    actualizarEnlaces();
  });

  // Las demás capturas se cargan cuando se acerca la sección.
  new IntersectionObserver((entradas, obs) => {
    if (!entradas.some((e) => e.isIntersecting)) return;
    obs.disconnect();
    DATOS.negocios.forEach((n) => { new Image().src = n.imagen; });
  }, { rootMargin: "300px" }).observe(giros);

  new IntersectionObserver((entradas, obs) => {
    if (!entradas.some((e) => e.isIntersecting)) return;
    obs.disconnect();
    if (chatVisto) return;
    chatVisto = true;
    conversar(DATOS.negocios[0]);
  }, { threshold: 0.4 }).observe(chat);

  /* ---------- Propuestas publicadas ---------- */

  const AL_INICIO = 6; // las más recientes; el resto aparece con el botón

  function tarjeta(p) {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = `ejemplos/${p.id}/`;
    const foto = document.createElement("img");
    Object.assign(foto, { loading: "lazy", width: 1200, height: 750, alt: "", src: p.imagen });
    const nombre = document.createElement("b");
    nombre.textContent = p.cliente;
    const giro = document.createElement("span");
    giro.textContent = p.giro;
    a.append(foto, nombre, giro);
    li.append(a);
    return li;
  }

  // Llena una sección con su lista. Si está vacía, esconde la sección y su enlace del menú.
  function mostrarLista(id, lista, verTodas) {
    const seccion = $(`#${id}`);
    const ul = $("ul", seccion);
    const boton = $("button", seccion);
    ul.append(...lista.slice(0, AL_INICIO).map(tarjeta));
    boton.hidden = lista.length <= AL_INICIO;
    boton.textContent = verTodas;
    boton.addEventListener("click", () => {
      ul.append(...lista.slice(AL_INICIO).map(tarjeta));
      boton.hidden = true;
      $("a", ul.children[AL_INICIO]).focus();
    });
    if (!lista.length) $$(`#${id}, [href="#${id}"]`).forEach((el) => { el.hidden = true; });
  }

  const catalogos = PROPUESTAS.filter((p) => p.tipo === "catalogo");
  const paginas = PROPUESTAS.filter((p) => p.tipo !== "catalogo");
  mostrarLista("propuestas", paginas, `Ver las ${paginas.length} propuestas`);
  mostrarLista("catalogos", catalogos, `Ver los ${catalogos.length} catálogos`);

  /* ---------- Mensaje final ---------- */

  function escribir() {
    const d = new FormData(cotizador);
    const nombre = d.get("nombre").trim();
    const negocio = d.get("negocio").trim();
    const texto = [
      nombre ? `Hola, soy ${nombre}.` : "Hola.",
      `Quiero ${d.get("servicio")}.`,
      negocio && `Mi negocio: ${negocio}.`,
      d.get("fecha"),
      "¿Me envían una propuesta?",
    ].filter(Boolean).join(" ");
    $("#vista").textContent = texto;
    $("#enviar").href = enlace(texto);
  }

  cotizador.addEventListener("input", escribir);
  cotizador.addEventListener("submit", (e) => { e.preventDefault(); $("#enviar").click(); });

  /* ---------- Invitación flotante según la sección ---------- */

  // Se esconde mientras haya otro botón de WhatsApp a la vista, para no competir con él.
  const botonesVisibles = new Set();
  const acomodarFlotante = () => { flotante.hidden = !seccion || botonesVisibles.size > 0; };
  const vigiaBotones = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => botonesVisibles[e.isIntersecting ? "add" : "delete"](e.target));
    acomodarFlotante();
  });
  $$("main .boton--wa").forEach((b) => vigiaBotones.observe(b));

  const vigia = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (e.isIntersecting) seccion = e.target;
      else if (seccion === e.target) seccion = null;
    });
    acomodarFlotante();
    if (!seccion) return;
    $("span", flotante).textContent = seccion.dataset.invitacion;
    actualizarEnlaces();
  }, { rootMargin: "-55% 0px -44% 0px" });
  $$("[data-invitacion]").forEach((s) => vigia.observe(s));

  mostrar(DATOS.negocios[0]);
  escribir();
  actualizarEnlaces();
})();
