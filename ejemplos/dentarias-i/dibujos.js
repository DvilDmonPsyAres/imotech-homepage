/* La letra i: un cepillo de dientes con un diente como punto. */
const dibujarLetra = () => {
  const cerdas = Array.from({ length: 9 }, (_, i) => `<rect x="286" y="${262 + i * 21}" width="${i % 2 ? 62 : 70}" height="16" rx="6" fill="${i % 3 === 1 ? "#ffd84a" : "#d9f5ec"}"/>`).join("");
  return `<svg viewBox="0 0 440 640" preserveAspectRatio="xMidYMin meet" aria-hidden="true">${cerdas}
<rect x="150" y="238" width="142" height="460" rx="68" fill="#fff"/><path d="M170 300a50 50 0 0 1 50-46" stroke="#d9f5ec" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M186 500h70M186 530h70M186 560h70M186 590h70" stroke="#17b98a" stroke-width="12" stroke-linecap="round"/>
<g transform="rotate(-8 220 118)"><path d="M220 48c-30-26-92-18-92 46 0 40 18 56 24 100 4 30 34 32 40 2 5-26 8-44 28-44s23 18 28 44c6 30 36 28 40-2 6-44 24-60 24-100 0-64-62-72-92-46z" fill="#fff"/><path d="M150 92c0-24 14-34 30-34" stroke="#17b98a" stroke-width="10" fill="none" stroke-linecap="round" opacity=".45"/><g fill="#05312a"><circle cx="192" cy="104" r="8"/><circle cx="248" cy="104" r="8"/></g><path d="M200 126q20 18 40 0" stroke="#05312a" stroke-width="7" fill="none" stroke-linecap="round"/></g>
<path d="M352 72l22-26M366 112l36-6M80 78L58 54M70 118l-34-4" stroke="#ffd84a" stroke-width="12" stroke-linecap="round"/></svg>`;
};
