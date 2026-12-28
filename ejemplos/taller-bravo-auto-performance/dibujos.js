/* Testigos del tablero, trazados en una caja de 56 por 48. */
const TESTIGOS = {
  motor: `<path d="M14 16h8l4-5h12l5 6v6h4v-4h5v18h-5v-4h-4l-5 6H22l-6-6h-2zM14 24H6M6 17v14M31 11V6M25 6h12"/>`,
  frenos: `<circle cx="28" cy="24" r="14"/><path d="M28 16v9M28 31v.5M9 11a23 23 0 0 0 0 26M47 11a23 23 0 0 1 0 26"/>`,
  aceite: `<path d="M12 22h8l4-4h8l4 4 14-7-10 19H18zM24 18v-5M19 13h10M12 22l-7-4v7l9 5M51 26c-3 4-3 6 0 6s3-2 0-6z"/>`,
  bateria: `<path d="M7 15h42v24H7zM13 15V9h8v6M35 15V9h8v6M14 26h8M34 26h8M38 22v8"/>`,
  temperatura: `<path d="M28 28V7a4 4 0 0 0-8 0v21a7 7 0 1 0 8 0zM28 11h8M28 18h8M4 42c4-4 8-4 12 0M32 42c4-4 8-4 12 0s6 3 8 0"/>`,
  abs: `<circle cx="28" cy="24" r="15"/><path d="M9 11a23 23 0 0 0 0 26M47 11a23 23 0 0 1 0 26"/><text x="28" y="29" text-anchor="middle" style="font:800 12px Saira,sans-serif;fill:var(--c);stroke:none">ABS</text>`,
};
/* Tacómetro de 0 a 8, con zona roja a partir de 6. */
const dibujarAguja = () => {
  const punto = (g, r) => { const a = ((g - 90) * Math.PI) / 180; return `${(160 + Math.cos(a) * r).toFixed(1)} ${(160 + Math.sin(a) * r).toFixed(1)}`; };
  const marcas = Array.from({ length: 9 }, (_, i) => `<path d="M${punto(-120 + i * 30, 116)}L${punto(-120 + i * 30, 136)}"/>`).join("");
  const cifras = Array.from({ length: 9 }, (_, i) => { const [x, y] = punto(-120 + i * 30, 92).split(" "); return `<text x="${x}" y="${Number(y) + 9}">${i}</text>`; }).join("");
  return `<svg viewBox="0 0 320 250" aria-hidden="true"><g fill="none" stroke="#9fd4ec" stroke-width="6" stroke-linecap="round"><path d="M${punto(-120, 146)}A146 146 0 1 1 ${punto(120, 146)}" stroke-width="5"/>${marcas}<path d="M${punto(60, 146)}A146 146 0 0 1 ${punto(120, 146)}" stroke="#ff5a4d" stroke-width="11"/></g><g fill="#fff" text-anchor="middle" font-size="26" font-weight="700">${cifras}</g><text x="160" y="226" fill="#9fd4ec" text-anchor="middle" font-size="17">rpm x 1000</text><path id="manecilla" d="M153 178L157 52h6l4 126z" fill="#ff6a1f"/><circle cx="160" cy="160" r="17" fill="#ff6a1f"/><circle cx="160" cy="160" r="7" fill="#0f2038"/></svg>`;
};
