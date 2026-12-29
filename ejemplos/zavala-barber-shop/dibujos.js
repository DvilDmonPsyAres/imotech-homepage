/* Cliente frente al espejo. Cambia el pelo y la barba según el corte. */
const dibujarCorte = (corte) => {
  const pelo = "#1c1512", rapado = "#7a5139";
  const lados = `<path d="M176 262q-14-88 26-116h156q40 28 26 116l-20-6q2-54-18-76H214q-20 22-18 76z" fill="${corte === "clasico" ? pelo : rapado}"/>`;
  const puntos = Array.from({ length: 17 }, (_, i) => { const a = Math.PI * (1.04 + (i % 9) * 0.115), r = i < 9 ? 88 : 56; return `<circle cx="${280 + Math.cos(a) * r * 1.08}" cy="${176 + Math.sin(a) * r}" r="27"/>`; }).join("");
  const arriba = {
    fade: `<path d="M196 188q-10-96 84-98 96-4 86 98-28-26-58-28-62-6-112 28z" fill="${pelo}"/><path d="M212 156q26-44 80-46" stroke="#4a382f" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    clasico: `<path d="M206 128h90l10 28-90 22z" fill="${pelo}"/><path d="M184 200q-16-112 76-116 118-12 116 104l-10 14q-10-42-44-46-62 4-92-30-4 48-46 74z" fill="${pelo}"/><path d="M236 124q40 34 98 30M250 106q36 26 84 26" stroke="#4a382f" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    rizos: `<g fill="${pelo}">${puntos}<path d="M196 176q84-60 168 0v-40H196z"/></g><g stroke="#4a382f" stroke-width="5" fill="none" stroke-linecap="round"><path d="M222 126a14 14 0 1 1 18 14M276 104a14 14 0 1 1 18 14M326 128a14 14 0 1 1 18 14M256 146a12 12 0 1 1 14 12M302 150a12 12 0 1 1 14 12"/></g>`,
    barba: `<path d="M196 188q-4-88 74-100 104-12 96 100-24-34-54-32-68 6-116 32z" fill="${pelo}"/><path d="M226 138q34-34 92-26" stroke="#4a382f" stroke-width="6" fill="none" stroke-linecap="round"/>`,
  }[corte];
  const barba = corte === "barba" ? `<path d="M190 262q4 22 18 26 14-24 36-22 36-14 72 0 22-2 36 22 14-4 18-26 6 128-90 132-96-4-90-132z" fill="${pelo}"/><path d="M252 306q28 16 56 0-10 20-28 20t-28-20z" fill="#b5574b"/>` : `<path d="M250 306q30 20 60 0" stroke="#8a4636" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  return `<svg viewBox="0 0 560 540" role="img" aria-label="Ejemplo del corte"><circle cx="280" cy="280" r="256" fill="#17223f"/><circle cx="280" cy="280" r="238" fill="#cfe3f5"/><path d="M96 170L190 76M120 214L240 94" stroke="#fff" stroke-width="16" stroke-linecap="round" opacity=".75"/>
<path d="M238 340h84v70h-84z" fill="#b97c58"/><path d="M182 236q-26-8-24 22t32 36zM378 236q26-8 24 22t-32 36z" fill="#c98d67"/><path d="M180 200q0-78 100-78t100 78v62q0 112-100 116-100-4-100-116z" fill="#d79c75"/>
${lados}${arriba}${barba}
<path d="M220 226q18-14 40-4M300 222q22-10 40 4" stroke="${pelo}" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="242" cy="248" r="8" fill="${pelo}"/><circle cx="318" cy="248" r="8" fill="${pelo}"/><path d="M280 250q-10 30-8 34t16 2" stroke="#a96b49" stroke-width="6" fill="none" stroke-linecap="round"/>
<path d="M70 540q6-120 130-142 80 44 160 0 124 22 130 142z" fill="#fff"/><path d="M200 398q80 44 160 0l8 18q-88 52-176 0z" fill="#17223f"/><path d="M130 452l-14 88M430 452l14 88M280 432v108" stroke="#d5dfeb" stroke-width="6"/></svg>`;
};
