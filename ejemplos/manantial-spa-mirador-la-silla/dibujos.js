/* Tres piedras apiladas en el agua, con seis ondas alrededor. */
const AGUA = `<svg viewBox="0 0 700 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
${[0, 1, 2, 3, 4, 5].map((i) => `<ellipse class="onda" style="animation-delay:${i * 0.12}s" cx="370" cy="290" rx="${150 + i * 62}" ry="${42 + i * 24}"/>`).join("")}
<ellipse cx="370" cy="304" rx="122" ry="27" fill="#7fb0be"/>
<path d="M256 268c0-34 52-50 116-50s114 18 114 50-50 44-114 44-116-10-116-44z" fill="#36444f"/><path d="M280 254c20-18 56-24 92-24" stroke="#5c6d79" stroke-width="9" stroke-linecap="round" fill="none"/>
<path d="M288 196c0-28 38-42 88-42s82 16 82 42-36 38-86 38-84-10-84-38z" fill="#8b979c"/><path d="M308 184c16-12 40-17 64-17" stroke="#b3bdc1" stroke-width="8" stroke-linecap="round" fill="none"/>
<path d="M318 134c0-24 24-34 54-34s56 12 56 34-26 32-56 32-54-10-54-32z" fill="#f3f0e8"/><path d="M344 146c16 6 36 6 52-2" stroke="#d5cfc0" stroke-width="6" stroke-linecap="round" fill="none"/>
<path d="M376 100c-4-30 12-50 44-54 2 30-14 50-44 54zM374 100c-20-10-30-28-24-48 20 8 28 26 24 48z" fill="#53682a"/></svg>`;
