/* Luna con la parte iluminada de 0 a 1, y un perro y un gato que la miran. */
function dibujarLuna(parte) {
  const cx = 240, cy = 168, r = 148, k = r * (1 - 2 * parte);
  const luz = parte <= 0 ? "" : parte >= 1
    ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffe9a3"/>`
    : `<path d="M${cx} ${cy - r}A${r} ${r} 0 0 1 ${cx} ${cy + r}A${Math.abs(k).toFixed(1)} ${r} 0 0 ${k > 0 ? 0 : 1} ${cx} ${cy - r}z" fill="#ffe9a3"/>`;
  const estrellas = [[34, 60], [70, 190], [440, 50], [452, 180], [410, 260], [24, 270], [96, 28]].map(([x, y], i) => `<path d="M${x} ${y - 7}l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="${i % 2 ? "#ffe9a3" : "#9fc4d6"}"/>`).join("");
  return `${estrellas}<circle cx="${cx}" cy="${cy}" r="${r}" fill="#1b4964"/>${luz}
    <g fill="#0b2f45" opacity=".13"><circle cx="300" cy="104" r="24"/><circle cx="338" cy="176" r="15"/><circle cx="270" cy="214" r="19"/><circle cx="184" cy="120" r="28"/><circle cx="146" cy="196" r="17"/><circle cx="226" cy="62" r="12"/></g>
    <path d="M0 400v-52q120-52 250-36t230-8v96z" fill="#061d2c"/>
    <g fill="#061d2c"><path d="M140 336q-6-72 42-78 48 6 42 78z"/><ellipse cx="182" cy="246" rx="33" ry="27"/><path d="M151 244l1-44 27 22zM213 244l-1-44-27 22z"/><path d="M150 324q-38 2-34-32 2-18-12-22" fill="none" stroke="#061d2c" stroke-width="10" stroke-linecap="round"/>
    <path d="M262 338q-8-102 54-108 62 6 54 108z"/><ellipse cx="316" cy="202" rx="38" ry="35"/><path d="M290 176q-30 2-32 58 4 14 17 7 16-18 23-46zM342 176q30 2 32 58-4 14-17 7-16-18-23-46z"/><path d="M362 326q40 2 42-40" fill="none" stroke="#061d2c" stroke-width="12" stroke-linecap="round"/></g>`;
}
