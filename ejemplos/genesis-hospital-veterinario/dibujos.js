/* Perro sentado junto a una regla. Crece con la edad y al final tiene canas. */
const dibujarPerro = (edad) => {
  const escala = { cachorro: 0.58, adulto: 1, canas: 0.96 }[edad], cano = edad === "canas", cria = edad === "cachorro";
  const pelo = "#7a4326", oscuro = "#5a2e18", claro = cano ? "#f3f1ec" : "#e9b77f", sol = { cachorro: [470, 330], adulto: [470, 170], canas: [180, 330] }[edad];
  const regla = Array.from({ length: 10 }, (_, i) => `<path d="M560 ${490 - i * 46}h${i % 2 ? -22 : -36}"/>`).join("");
  return `<svg viewBox="0 0 640 540" role="img" aria-label="Perro ${cano ? "mayor, con canas" : edad}"><circle cx="${sol[0]}" cy="${sol[1]}" r="104" fill="#fff3a8"/><path d="M-900 500h2600v60H-900z" fill="#0b3a4d"/>
<rect x="516" y="42" width="52" height="458" rx="6" fill="#fff"/><g stroke="#0b3a4d" stroke-width="5">${regla}</g><path d="M508 ${520 - 440 * escala}h-76" stroke="#ff5a3c" stroke-width="7" stroke-dasharray="14 10"/>
<g class="crece"><g transform="translate(${330 * (1 - escala)} ${504 * (1 - escala)}) scale(${escala})">
<path d="M450 470q82 6 78-70-4-22-20-12 2 42-54 40z" fill="${pelo}"/><path d="M236 504q-6-120 30-196h128q82 74 74 196z" fill="${pelo}"/><path d="M286 330q44 30 88 0 14 90-6 174h-76q-20-84-6-174z" fill="${claro}"/><path d="M394 504q-14-66 34-90 46 20 42 90z" fill="${oscuro}"/>
<path d="M250 504v-24q0-16 26-16t26 16v24zM360 504v-24q0-16 26-16t26 16v24z" fill="${claro}"/>
<path d="M262 306q68 34 136 0l4 26q-72 36-144 0z" fill="#ff5a3c"/><circle cx="330" cy="346" r="17" fill="#fff3a8"/>
<g ${cria ? 'transform="translate(330 300) scale(1.24) translate(-330 -300)"' : ""}><path d="M330 82q104 0 108 112 0 118-108 122-108-4-108-122 4-112 108-112z" fill="${pelo}"/><path d="M330 84q18 0 20 66 6 32 40 50 24 112-60 116-84-4-60-116 34-18 40-50 2-66 20-66z" fill="${claro}"/>
<path d="M244 108q-62-6-72 74-6 62 24 78 34-10 38-68 4-44 26-66zM416 108q62-6 72 74 6 62-24 78-34-10-38-68-4-44-26-66z" fill="${oscuro}"/>
<circle cx="280" cy="188" r="${cria ? 16 : 13}" fill="#1f0f08"/><circle cx="380" cy="188" r="${cria ? 16 : 13}" fill="#1f0f08"/><circle cx="285" cy="183" r="5" fill="#fff"/><circle cx="385" cy="183" r="5" fill="#fff"/>
${cano ? '<path d="M256 162q18-16 38-8M366 154q20-8 38 8" stroke="#f3f1ec" stroke-width="10" fill="none" stroke-linecap="round"/>' : ""}<path d="M300 224q30-16 60 0 2 26-30 32-32-6-30-32z" fill="#1f0f08"/><path d="M330 254v14M330 268q-20 18-36 2M330 268q20 18 36 2" stroke="#1f0f08" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M316 278h28v12q0 16-14 16t-14-16z" fill="#ff8a93"/></g></g></g></svg>`;
};
