/* Ilustraciones propias en SVG. Cada vista mide 300 x 330 y se ve al fondo del corredor. */
const VISTAS = {
  vinedo: `<path d="M0 0h300v170H0z" fill="#ffd98a"/><circle cx="206" cy="92" r="30" fill="#fff6d8"/><path d="M0 150l54-46 44 26 58-58 62 54 40-26 42 34v60H0z" fill="#a98fc9"/><path d="M0 172q80-30 160-10t140-8v40H0z" fill="#5f9a4c"/>
    <path d="M0 184h300v146H0z" fill="#b98a5a"/><g fill="#3d7a3a"><path d="M144 184h12l6 146h-24zM110 184h12l-28 146H50zM178 184h12l60 146h-44zM76 184h12L-6 330h-70zM212 184h12l152 146h-70z"/></g>
    <g fill="#6b2f7c"><circle cx="146" cy="262" r="6"/><circle cx="154" cy="262" r="6"/><circle cx="150" cy="271" r="6"/><circle cx="90" cy="268" r="6"/><circle cx="98" cy="268" r="6"/><circle cx="94" cy="277" r="6"/><circle cx="205" cy="268" r="6"/><circle cx="213" cy="268" r="6"/><circle cx="209" cy="277" r="6"/></g>`,
  alberca: `<path d="M0 0h300v190H0z" fill="#a8e0ee"/><circle cx="82" cy="70" r="26" fill="#fff6d8"/><path d="M196 190V96h12v94z" fill="#7a4b2f"/><g fill="#3d7a3a"><circle cx="202" cy="76" r="42"/><circle cx="168" cy="96" r="30"/><circle cx="238" cy="98" r="32"/></g>
    <path d="M0 168h300v24H0z" fill="#5f9a4c"/><path d="M0 190h300v140H0z" fill="#f2e6cf"/><path d="M66 206h168l54 124H12z" fill="#22a3bd"/><path d="M84 232q16-10 32 0t32 0 32 0 32 0M66 268q20-12 40 0t40 0 40 0 40 0" fill="none" stroke="#c9f2f7" stroke-width="6" stroke-linecap="round"/>
    <path d="M58 206l10-26h34l10 26z" fill="#fff"/><path d="M62 196h46" stroke="#6b2f7c" stroke-width="7"/>`,
  comedor: `<path d="M0 0h300v330H0z" fill="#f3b64a"/><path d="M149 0h3v64h-3z" fill="#4a2354"/><path d="M116 92a34 30 0 0 1 68 0z" fill="#4a2354"/><circle cx="150" cy="96" r="12" fill="#fff6d8"/>
    <path d="M74 60h34v44H74zM196 60h34v44h-34z" fill="#fff6d8"/><path d="M0 250h300v80H0z" fill="#a35a3a"/>
    <path d="M78 178h144v18H78z" fill="#fff"/><path d="M78 196h144l10 66H68z" fill="#5f9a4c"/><path d="M142 178v-36c-6-4-6-12 0-14v-12h14v12c6 2 6 10 0 14v36z" fill="#3b1b45"/><path d="M174 176v-16c-12-4-12-20-10-26h28c2 6 2 22-10 26v16z" fill="#7d2f63"/>
    <ellipse cx="112" cy="176" rx="26" ry="5" fill="#fff"/><path d="M92 173c2-20 38-20 40 0z" fill="#c8402f"/><path d="M44 190h18v72H44zM238 190h18v72h-18z" fill="#6b3a24"/>`,
  cuarto: `<path d="M0 0h300v330H0z" fill="#cfe3c2"/><path d="M96 46h108v84H96z" fill="#fff"/><path d="M104 54h92v68h-92z" fill="#ffd98a"/><path d="M104 122l28-34 22 18 20-22 22 38z" fill="#a98fc9"/><path d="M148 54h4v68h-4z" fill="#fff"/>
    <path d="M0 262h300v68H0z" fill="#a35a3a"/><path d="M66 150h168v70H66z" fill="#6b3a24"/><path d="M60 196h180v78H60z" fill="#fff"/><path d="M80 178h62v30H80zM158 178h62v30h-62z" fill="#efeaf9"/><path d="M60 222h180v58H60z" fill="#6b2f7c"/><path d="M60 232h180v10H60z" fill="#f3b64a"/>
    <path d="M250 214h36v60h-36z" fill="#6b3a24"/><path d="M266 214v-28h4v28z" fill="#3b1b45"/><path d="M252 188l8-26h16l8 26z" fill="#fff6d8"/>`,
};
