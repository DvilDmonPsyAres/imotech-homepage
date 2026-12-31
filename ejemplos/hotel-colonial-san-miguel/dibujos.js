/* Ilustraciones propias en SVG. */
const ESCENAS = {
  cama: `<rect x="30" y="30" width="140" height="240" fill="#ffd27a"/><circle cx="138" cy="112" r="34" fill="#fff0c2"/>
    <path d="M126 122h24l-6-24h-12z" fill="#a62a45"/><path d="M137 122h3v40h-3z" fill="#5b3420"/><path d="M122 160h34v44h-34z" fill="#7c4a2c"/>
    <path d="M30 140h62v64H30z" fill="#7c4a2c"/><path d="M30 178h90v18H30z" fill="#fff"/><rect x="34" y="162" width="42" height="24" rx="8" fill="#fff"/>
    <path d="M30 192h112v36H30z" fill="#1f7a76"/><path d="M30 204h112v7H30z" fill="#f3b63f"/><path d="M30 228h140v42H30z" fill="#8d3b2c"/>`,
  mesa: `<rect x="30" y="30" width="140" height="240" fill="#ffc861"/><circle cx="100" cy="86" r="30" fill="#fff0c2"/><path d="M99 30h2v36h-2z" fill="#5b3420"/><path d="M78 88a22 22 0 0 1 44 0z" fill="#1f7a76"/>
    <path d="M30 176h140v14H30z" fill="#fff"/><path d="M30 190h140v80H30z" fill="#c8402f"/><path d="M52 190v80M76 190v80M100 190v80M124 190v80M148 190v80" stroke="#e9806a" stroke-width="5"/>
    <path d="M52 146h34v18a12 12 0 0 1-12 12h-10a12 12 0 0 1-12-12z" fill="#1f5f8b"/><path d="M86 151h6a7 7 0 0 1 0 15h-6" fill="none" stroke="#1f5f8b" stroke-width="5"/>
    <path d="M62 138c-6-8 6-12 0-20M76 138c-6-8 6-12 0-20" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="133" cy="174" rx="30" ry="6" fill="#1f5f8b"/><path d="M112 170c0-26 42-26 42 0z" fill="#d98b3a"/><path d="M121 158l5 8M131 153l4 11M142 156l1 9" stroke="#f7d79a" stroke-width="4" stroke-linecap="round"/>`,
  alberca: `<rect x="30" y="30" width="140" height="240" fill="#9fdcef"/><circle cx="138" cy="72" r="19" fill="#ffd34d"/><path d="M30 118h140v40H30z" fill="#e9a46a"/>
    <path d="M38 158c4-38 0-52-12-62 18 0 24 12 24 24 4-16 14-24 30-22-14 8-22 20-22 34v26z" fill="#2f7a4a"/>
    <path d="M30 158h140v16H30z" fill="#f3e7d6"/><path d="M30 174h140v96H30z" fill="#1f9fb8"/>
    <path d="M36 194q12-9 24 0t24 0 24 0 24 0 24 0M36 216q12-9 24 0t24 0 24 0 24 0 24 0" fill="none" stroke="#c9f2f7" stroke-width="5" stroke-linecap="round"/>
    <circle cx="112" cy="206" r="19" fill="none" stroke="#fff" stroke-width="12"/><path d="M112 181v13M112 218v13M87 206h13M124 206h13" stroke="#e0483c" stroke-width="12"/>
    <path d="M142 128v54M160 128v54M142 146h18M142 164h18" stroke="#fff" stroke-width="5"/>`,
  coche: `<rect x="30" y="30" width="140" height="240" fill="#f2c38f"/><path d="M48 90a52 52 0 0 1 104 0v110H48z" fill="#7c4a2c"/><path d="M100 40v160M66 58v142M134 58v142" stroke="#5b3420" stroke-width="4"/>
    <path d="M30 200h140v70H30z" fill="#8a8078"/><path d="M58 172l12-30h60l12 30z" fill="#bfe3ea"/><path d="M58 172l12-30h60l12 30z" fill="none" stroke="#1f5f8b" stroke-width="7" stroke-linejoin="round"/>
    <rect x="44" y="170" width="112" height="38" rx="10" fill="#2f86b8"/><circle cx="60" cy="187" r="8" fill="#fff3bf"/><circle cx="140" cy="187" r="8" fill="#fff3bf"/><path d="M80 184h40M80 192h40" stroke="#16405c" stroke-width="4"/>
    <path d="M52 208h20v13H52zM128 208h20v13h-20z" fill="#222"/>`,
};

/* La reja de abajo es la misma en todas; los postigos se abren con CSS. */
const dibujarVentana = (escena) => `<svg viewBox="0 0 200 300" aria-hidden="true">
  <path d="M6 14h188v18H6z" fill="#f3e6dc"/><path d="M14 6h172v8H14z" fill="#d9c1b2"/>
  <path d="M16 32h168v244H16z" fill="#e9d9cf"/><path d="M16 32h8v244h-8zM176 32h8v244h-8z" fill="#d9c1b2"/>
  <svg x="30" y="30" width="140" height="240" viewBox="30 30 140 240"><g class="interior">${ESCENAS[escena]}</g></svg>
  <g class="postigo izquierdo"><path d="M30 30h70v240H30z" fill="#1d4a40"/><path d="M38 42h54v96H38zM38 152h54v106H38z" fill="none" stroke="#3b7566" stroke-width="4"/><circle cx="90" cy="150" r="4" fill="#e8b84a"/></g>
  <g class="postigo derecho"><path d="M100 30h70v240h-70z" fill="#1d4a40"/><path d="M108 42h54v96h-54zM108 152h54v106h-54z" fill="none" stroke="#3b7566" stroke-width="4"/><circle cx="110" cy="150" r="4" fill="#e8b84a"/></g>
  <path d="M8 276h184v14H8z" fill="#f3e6dc"/>
  <g fill="none" stroke="#1b1517" stroke-width="4"><path d="M10 226h180M10 272h180" stroke-width="6"/><path d="M20 226v46M44 226v46M68 226v46M92 226v46M116 226v46M140 226v46M164 226v46M184 226v46"/><path d="M32 240c-9 0-9 18 0 18s9-18 0-18M80 240c-9 0-9 18 0 18s9-18 0-18M128 240c-9 0-9 18 0 18s9-18 0-18M174 240c-7 0-7 18 0 18s7-18 0-18" stroke-width="3"/></g>
</svg>`;

/* Croquis del centro, sin escala. */
const CROQUIS = `<rect width="560" height="330" fill="#f1e3da"/>
  <g stroke="#fff"><path d="M-10 196H570" stroke-width="36"/><path d="M176-10V340M356-10V340" stroke-width="22"/></g>
  <path d="M84 196H470" stroke="#a62a45" stroke-width="7" stroke-dasharray="1 15" stroke-linecap="round"/>
  <path d="M196 50h140v122H196z" fill="#6fa36f"/><circle cx="218" cy="148" r="15" fill="#2f7a4a"/><circle cx="314" cy="148" r="15" fill="#2f7a4a"/>
  <path d="M238 142V94l28-26 28 26v48z" fill="#d98b3a"/><path d="M257 142v-20a9 9 0 0 1 18 0v20zM264 48h4v22h-4z" fill="#5b3420"/>
  <path d="M402 172V96h26V46l15-24 15 24v50h66v76z" fill="#d98b3a"/><path d="M474 172v-28a15 15 0 0 1 30 0v28zM436 62h14v18h-14z" fill="#5b3420"/>
  <path d="M24 100h132v72H24z" fill="#a62a45"/><path d="M38 116h22v32H38zM79 116h22v56H79zM120 116h22v32h-22z" fill="#ffd27a"/>
  <g font-family="Alegreya Sans, sans-serif" font-size="27" font-weight="700" fill="#2b1118" text-anchor="middle"><text x="90" y="252">El hotel</text><text x="266" y="252">San Francisco</text><text x="463" y="252">Catedral</text></g>`;
