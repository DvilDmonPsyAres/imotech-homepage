/* Diente con cara. Entre más manchas, menos contento. */
const dibujarDiente = (manchas) => {
  const lugares = [[176, 196, 26], [420, 236, 22], [250, 150, 17], [196, 304, 21], [404, 330, 25], [352, 156, 23], [224, 412, 20], [438, 164, 15], [150, 252, 15], [382, 430, 18], [300, 372, 16]];
  const mancha = ([x, y, r], i) => `<g class="mancha" style="animation-delay:${i * 45}ms"><path d="M${x - r} ${y}q-2-${r} ${r * 0.9}-${r}t${r * 1.1} ${r * 0.8}-${r * 0.7} ${r}-${r * 1.3}-${r * 0.8}z" fill="${i % 2 ? "#e0b43c" : "#c99a2a"}"/><circle cx="${x - r * 0.2}" cy="${y - r * 0.2}" r="${r * 0.22}" fill="#fff" opacity=".6"/></g>`;
  const cara = manchas === 0
    ? `<path d="M226 260q18-22 36 0M338 260q18-22 36 0" stroke="#3d0c14" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M250 296h100q-6 48-50 48t-50-48z" fill="#3d0c14"/><path d="M270 326q30-16 60 0-12 18-30 18t-30-18z" fill="#ff6f61"/>`
    : manchas < 8
      ? `<circle cx="246" cy="256" r="12" fill="#3d0c14"/><circle cx="354" cy="256" r="12" fill="#3d0c14"/><path d="M262 312q38 10 76 0" stroke="#3d0c14" stroke-width="10" fill="none" stroke-linecap="round"/>`
      : `<circle cx="246" cy="262" r="12" fill="#3d0c14"/><circle cx="354" cy="262" r="12" fill="#3d0c14"/><path d="M224 234l34-12M376 234l-34-12" stroke="#3d0c14" stroke-width="9" stroke-linecap="round"/><path d="M264 322q18-20 36-4t36-4" stroke="#3d0c14" stroke-width="10" fill="none" stroke-linecap="round"/>`;
  const brillo = manchas ? "" : `<g fill="#fff"><path d="M96 90l13 37 37 13-37 13-13 37-13-37-37-13 37-13z"/><path d="M516 60l10 28 28 10-28 10-10 28-10-28-28-10 28-10z"/><path d="M540 330l8 22 22 8-22 8-8 22-8-22-22-8 22-8z"/></g>`;
  return `<svg viewBox="30 20 550 580" role="img" aria-label="${manchas ? "Diente con manchas" : "Diente limpio"}"><ellipse cx="300" cy="580" rx="170" ry="14" fill="#e2574a"/><path d="M300 112C230 48 100 70 100 196c0 90 44 130 58 222 10 74 24 158 70 158 40 0 26-122 72-122s32 122 72 122c46 0 60-84 70-158 14-92 58-132 58-222 0-126-130-148-200-84z" fill="#fff"/><path d="M134 176q6-62 62-72" stroke="#ffd3cd" stroke-width="16" fill="none" stroke-linecap="round"/>${lugares.slice(0, manchas).map(mancha).join("")}${cara}${brillo}</svg>`;
};
