/* Auto de costado dentro del visor. Cambia la puerta según la etapa. */
const dibujarFoto = (etapa) => {
  const laca = "#e0162b", llanta = (x) => `<circle cx="${x}" cy="352" r="62" fill="#1c1f24"/><circle cx="${x}" cy="352" r="38" fill="#e4e7eb"/><g stroke="#8b929d" stroke-width="9">${[0, 72, 144, 216, 288].map((g) => `<path d="M${x} 352v-32" transform="rotate(${g} ${x} 352)"/>`).join("")}</g><circle cx="${x}" cy="352" r="9" fill="#1c1f24"/>`;
  const puerta = {
    golpe: `<path d="M566 244l44 22 30-16 34 30 40-6-14 34 20 22-48-4-36 20-26-26-46 4 18-34z" fill="#8d0c1a"/><path d="M590 268l38 28 30-22M640 296l44 6M628 296l-6 30" stroke="#5a0610" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M536 250l-46-8M530 300l-60 6M540 276l-34 0" stroke="#f4f5f7" stroke-width="5" stroke-linecap="round"/>`,
    lamina: `<path d="M520 236q100-22 206 0 14 50-4 96-100 14-200 0-14-46-2-96z" fill="#a7aeb8"/><g stroke="#d3d8de" stroke-width="5" fill="none" stroke-linecap="round"><path d="M560 262a40 30 0 0 1 60 8M600 306a44 30 0 0 1 66-6M660 258a34 26 0 0 1 44 16M546 306a30 20 0 0 1 36 4"/></g>`,
    fondo: `<path d="M474 200H752V344H474z" fill="#e6e8eb"/><path d="M474 200H752M752 200V344M474 200V344" stroke="#3f8fe0" stroke-width="13"/>`,
    pintura: `<path d="M500 226q120-20 236-2" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" opacity=".85"/><path d="M540 246q80-12 130-8" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".55"/><g fill="#fff"><path d="M790 176l7 21 21 7-21 7-7 21-7-21-21-7 21-7z"/><path d="M430 186l5 15 15 5-15 5-5 15-5-15-15-5 15-5z"/></g>`,
  }[etapa];
  const vidrio = etapa === "fondo" ? "#d9b98a" : "#1c1f24";
  const papel = etapa === "fondo" ? `<path d="M424 186l60-70M640 178l36-68M700 178l40-46" stroke="#c09c66" stroke-width="4"/>` : `<path d="M470 170l52-62M660 170l40-54" stroke="#fff" stroke-width="12" opacity=".22"/>`;
  return `<svg viewBox="0 0 1180 440" role="img" aria-label="Auto rojo en la etapa: ${etapa}"><path d="M0 0H1180V440H0z" fill="#b9c0c8"/><path d="M0 352H1180V440H0z" fill="#9aa2ad"/><ellipse cx="596" cy="410" rx="420" ry="16" fill="#7c8591"/>
<path d="M176 322q-14-88 72-108l128-22q92-104 210-108h96q104 4 186 106l110 20q44 12 40 84-2 56-34 60H214q-34 0-38-32z" fill="${laca}"/><path d="M176 318H1016q-2 32-32 36H214q-34 0-38-36z" fill="#b00f20"/>
<path d="M412 192q80-82 172-84v84zM604 108h76q82 6 142 84H604z" fill="${vidrio}"/>${papel}<path d="M594 104V340M466 200q-10 80 6 142M834 200q-4 54-34 84" stroke="#9c0c1b" stroke-width="5" fill="none"/>
${puerta}<path d="M622 216h38M494 216h38" stroke="${etapa === "fondo" ? "#aab1bb" : "#7c0a16"}" stroke-width="9" stroke-linecap="round"/><path d="M182 262q34-22 72-18-20 28-70 34z" fill="#fff6d6"/><path d="M1014 236q-34-8-54-4 8 28 58 30z" fill="#ff7a5c"/>
<path d="M232 356a72 72 0 0 1 144 0zM766 356a72 72 0 0 1 144 0z" fill="#3a3f48"/>${llanta(304)}${llanta(838)}
<g stroke="#fff" stroke-width="8" fill="none"><path d="M24 74V24H74M1106 24h50V74M1156 366v50h-50M74 416H24V366"/></g></svg>`;
};
