// Propuestas publicadas en el sitio de imotechnologics. Lo instala publicar.py.
// Los botones de WhatsApp y teléfono muestran qué harían, sin contactar a nadie:
// así ningún cliente del negocio escribe por error a un número que no es el suyo.
(() => {
  const barra = document.querySelector(".imo-aviso");
  const { imoCliente: cliente, imoWhatsapp: whatsapp } = barra.dataset;

  // La cabecera fija de la página queda debajo del aviso.
  const fijas = [...document.querySelectorAll("body > header")].filter((el) => getComputedStyle(el).position === "sticky");
  const acomodar = () => {
    const alto = barra.offsetHeight;
    for (const el of fijas) el.style.top = `${alto}px`;
    document.documentElement.style.scrollPaddingTop = `${alto + (fijas[0]?.offsetHeight || 0)}px`;
  };
  new ResizeObserver(acomodar).observe(barra);
  acomodar();

  const crear = (etiqueta, texto, datos = {}) => Object.assign(document.createElement(etiqueta), { textContent: texto }, datos);
  const dialogo = crear("dialog", "", { className: "imo-dialogo" });
  dialogo.setAttribute("aria-labelledby", "imo-titulo");
  document.body.append(dialogo);
  dialogo.addEventListener("click", (e) => { if (e.target === dialogo) dialogo.close(); });

  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href*="wa.me/"], a[href^="tel:"]');
    if (!a || dialogo.contains(a)) return;
    e.preventDefault();
    const llamada = a.protocol === "tel:";
    const partes = [
      crear("h2", "Esta página es una propuesta", { id: "imo-titulo" }),
      crear("p", llamada
        ? `No es la página oficial de ${cliente}. Cuando el negocio la apruebe, este botón llamará a su teléfono.`
        : `No es la página oficial de ${cliente}. Cuando el negocio la apruebe, este botón abrirá su WhatsApp con este mensaje:`),
    ];
    if (!llamada) partes.push(crear("blockquote", new URL(a.href).searchParams.get("text") || ""));
    const mapa = typeof NEGOCIO !== "undefined" && NEGOCIO.mapa;
    if (mapa) {
      const p = crear("p", `¿Buscas a ${cliente}? `);
      p.append(crear("a", "Contáctalo desde Google Maps", { href: mapa, target: "_blank", rel: "noopener" }));
      partes.push(p);
    }
    const cerrar = crear("button", "Seguir viendo la página", { type: "button" });
    cerrar.addEventListener("click", () => dialogo.close());
    partes.push(crear("a", "Hablar con IMO Technologics", {
      className: "imo-boton", target: "_blank", rel: "noopener",
      href: `https://wa.me/${whatsapp}?text=${encodeURIComponent(`Hola, vi la propuesta de página para ${cliente} y quiero más información.`)}`,
    }), cerrar);
    dialogo.replaceChildren(...partes);
    dialogo.showModal();
  }, true);
})();
