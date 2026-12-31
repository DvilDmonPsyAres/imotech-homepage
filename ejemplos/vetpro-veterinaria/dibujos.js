/* Lo que cabe en la maleta. Cada objeto usa un cuadro de 120 x 120, apoyado abajo. */
const COSAS = {
  croquetas: `<path d="M26 22h68l8 92q-42 10-84 0z" fill="#ffc83d"/><path d="M26 22l8-12h52l8 12z" fill="#d99a10"/><circle cx="60" cy="70" r="24" fill="#fff"/><path d="M48 66a6 6 0 0 1 10-4h4a6 6 0 0 1 10 4 6 6 0 0 1 0 10 6 6 0 0 1-10 4h-4a6 6 0 0 1-10-4 6 6 0 0 1 0-10z" fill="#c4501f"/>`,
  cobija: `<path d="M8 62h104v24H8z" fill="#5a7de0"/><path d="M8 86h104v26q0 4-4 4H12q-4 0-4-4z" fill="#3d5fc4"/><path d="M16 44h88q8 0 8 9v9H8v-9q0-9 8-9z" fill="#86a3f2"/><path d="M28 44v72M52 44v72M76 44v72M98 44v72" stroke="#fff" stroke-width="4" opacity=".55"/>`,
  juguete: `<circle cx="60" cy="72" r="44" fill="#d7ec3f"/><path d="M26 44q28 26 4 62M94 44q-28 26-4 62" fill="none" stroke="#fff" stroke-width="7"/>`,
  fotos: `<rect x="28" y="6" width="64" height="110" rx="12" fill="#1d2b3a"/><rect x="34" y="18" width="52" height="82" fill="#8fdcd1"/><path d="M44 100q0-30 16-30t16 30z" fill="#b0703c"/><circle cx="60" cy="58" r="15" fill="#c98449"/><path d="M47 50q-9 4-5 20 8-2 9-13zM73 50q9 4 5 20-8-2-9-13z" fill="#7d4a22"/><circle cx="55" cy="57" r="2.500" fill="#1d2b3a"/><circle cx="65" cy="57" r="2.500" fill="#1d2b3a"/><ellipse cx="60" cy="65" rx="4" ry="3" fill="#1d2b3a"/>`,
  bano: `<path d="M34 46h44v66q0 4-4 4H38q-4 0-4-4z" fill="#ff9fc0"/><path d="M48 24h16v22H48z" fill="#fff"/><path d="M46 14h34v11H46z" fill="#e5588a"/><rect x="40" y="62" width="32" height="30" rx="4" fill="#fff"/><circle cx="92" cy="36" r="9" fill="#fff"/><circle cx="104" cy="58" r="6" fill="#fff"/><circle cx="90" cy="70" r="5" fill="#fff"/>`,
  mono: `<path d="M60 66L16 36q-10 30 0 60zM60 66l44-30q10 30 0 60z" fill="#a15bd6"/><path d="M52 72l-18 42 18-6 8 8 8-8 18 6-18-42z" fill="#8443b8"/><rect x="47" y="52" width="26" height="28" rx="8" fill="#c58bec"/>`,
};
const dibujoDe = (p) => COSAS[p.id] ? `<svg viewBox="0 0 120 120" aria-hidden="true">${COSAS[p.id]}</svg>` : "";

const SITIOS = { cobija: [172, 262, 1.2], croquetas: [92, 256, 1.05], juguete: [478, 268, 0.95], fotos: [452, 80, 0.8], bano: [402, 250, 1.1], mono: [289, 50, 0.85] };
// Maleta abierta con la mascota asomada. "noches" se escribe en la etiqueta.
function dibujarMaleta(lleva, noches, ultimo) {
  const poner = (id) => { const [x, y, e] = SITIOS[id]; return lleva(id) ? `<g${id === ultimo ? ' class="llega"' : ""}><g transform="translate(${x} ${y}) scale(${e})">${COSAS[id]}</g></g>` : ""; };
  const perro = `<path d="M262 420q-10-150 78-150t78 150z" fill="#b0703c"/><path d="M306 420q-6-96 34-96t34 96z" fill="#f3dcc0"/>
    <path d="M262 190q0-74 78-74t78 74q0 90-78 90t-78-90z" fill="#c98449"/><path d="M340 118q-22 40-14 84h28q8-44-14-84z" fill="#f3dcc0"/>
    <path d="M274 142q-46-6-48 76 0 26 20 22 30-8 38-60zM406 142q46-6 48 76 0 26-20 22-30-8-38-60z" fill="#7d4a22"/>
    <ellipse cx="340" cy="234" rx="42" ry="32" fill="#f3dcc0"/><path d="M322 214h36q0 20-18 22-18-2-18-22z" fill="#2a1a12"/><path d="M340 236v8q-6 14-22 10M340 244q6 14 22 10" fill="none" stroke="#2a1a12" stroke-width="5" stroke-linecap="round"/><path d="M330 256h20q2 22-10 22t-10-22z" fill="#ff8f9d"/>
    <circle cx="308" cy="190" r="9" fill="#2a1a12"/><circle cx="372" cy="190" r="9" fill="#2a1a12"/><circle cx="311" cy="187" r="3" fill="#fff"/><circle cx="375" cy="187" r="3" fill="#fff"/><path d="M280 284q60 28 120 0l4 18q-64 28-128 0z" fill="#0d3b40"/>`;
  return `<ellipse cx="340" cy="514" rx="300" ry="18" fill="#6cc3b7"/>
    <path d="M92 70q0-34 34-34h428q34 0 34 34v240H92z" fill="#c93c1f"/><path d="M116 84q0-24 24-24h400q24 0 24 24v226H116z" fill="#ffe3da"/>
    <path d="M150 60v250M530 60v250" stroke="#ffc0ae" stroke-width="8"/>
    ${["fotos", "bano"].map(poner).join("")}${perro}${["mono", "croquetas", "juguete", "cobija"].map(poner).join("")}
    <path d="M70 372h540v104q0 34-34 34H104q-34 0-34-34z" fill="#ff5b3a"/><path d="M70 372h540v26H70z" fill="#c93c1f"/><path d="M150 398v112M530 398v112" stroke="#c93c1f" stroke-width="16"/>
    <path d="M286 372h108v14q0 22-22 22h-64q-22 0-22-22z" fill="#0d3b40"/>
    <g transform="translate(340 460)"><rect x="-98" y="-30" width="196" height="60" rx="10" fill="#fff"/><text text-anchor="middle" y="10" font-family="Rowdies, sans-serif" font-size="29" fill="#0d3b40">${noches ? `${noches} ${noches === 1 ? "noche" : "noches"}` : "¿Cuándo?"}</text></g>`;
}
