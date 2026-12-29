/* Perro con el cerro de las Mitras de fondo. El pelo cambia con el corte. */
const dibujarPaisaje = (corte) => {
  const nube = (x, y, r, color = "#fff") => { let d = ""; const n = Math.max(9, Math.round(r / 7)); for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; d += `<circle cx="${(x + Math.cos(a) * r * 0.8).toFixed(1)}" cy="${(y + Math.sin(a) * r * 0.8).toFixed(1)}" r="${(r * 0.36).toFixed(1)}"/>`; } return `<g fill="${color}">${d}<circle cx="${x}" cy="${y}" r="${(r * 0.92).toFixed(1)}"/></g>`; };
  const corto = corte === "corto", pelo = "#fff8ee", sombra = "#f1dfcd";
  const cuerpo = corto
    ? `<path d="M930 640q-20-190 50-250h120q70 60 50 250z" fill="${pelo}"/><path d="M1150 560q70-10 66-90" stroke="${pelo}" stroke-width="24" fill="none" stroke-linecap="round"/><path d="M985 640v-90M1095 640v-90" stroke="${sombra}" stroke-width="8" stroke-linecap="round"/>`
    : `${nube(1200, 500, 48, pelo)}${nube(1040, 540, 132, pelo)}${nube(985, 616, 46, sombra)}${nube(1095, 616, 46, sombra)}`;
  const orejas = corto
    ? `<path d="M944 214q-60 20-54 130 30 20 60-10zM1136 214q60 20 54 130-30 20-60-10z" fill="#e3b98d"/>`
    : `${nube(916, 312, 60, "#e9c49b")}${nube(1164, 312, 60, "#e9c49b")}`;
  const cabeza = corto ? `<path d="M1040 170q112 0 112 120 0 122-112 130-112-8-112-130 0-120 112-120z" fill="${pelo}"/>` : nube(1040, 292, 122, pelo);
  const arriba = {
    esponjado: nube(1040, 184, 66, pelo),
    corto: "",
    copete: `<path d="M984 196q-20-110 40-120-10 24 6 34 14-46 66-40-26 18-14 40 26-14 44 6-40 6-46 80z" fill="#e9c49b"/>`,
    mono: `${nube(1040, 176, 42, pelo)}<path d="M1040 178l-74-42q-16 40 0 84zM1040 178l74-42q16 40 0 84z" fill="#ff5d73"/><circle cx="1040" cy="178" r="17" fill="#c93550"/>`,
  }[corte];
  return `<svg viewBox="0 0 1440 680" preserveAspectRatio="xMaxYMax slice" role="img" aria-label="Perro con corte ${corte === "mono" ? "con moño" : corte} frente a los cerros"><circle cx="1010" cy="250" r="190" fill="#ffb866"/><path d="M0 520L120 430 210 470 330 350 420 410 520 330 640 420 700 330 760 360 830 210 880 250 930 150 990 230 1040 190 1120 300 1190 250 1290 380 1350 340 1440 420V680H0z" fill="#b48bcb"/><path d="M0 580L160 500 300 560 460 470 620 560 780 480 900 540 1080 450 1240 540 1440 470V680H0z" fill="#7a4fa3"/><path d="M0 640Q360 580 720 626T1440 610V680H0z" fill="#40265c"/>
<g class="pelo">${cuerpo}${orejas}${cabeza}${arriba}<circle cx="992" cy="276" r="13" fill="#2d1943"/><circle cx="1088" cy="276" r="13" fill="#2d1943"/><circle cx="996" cy="271" r="4.500" fill="#fff"/><circle cx="1092" cy="271" r="4.500" fill="#fff"/><path d="M1014 312q26-14 52 0 2 24-26 28-28-4-26-28z" fill="#2d1943"/><path d="M1040 340v12M1040 352q-18 18-36 2M1040 352q18 18 36 2" stroke="#2d1943" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M1027 362h26v14q0 14-13 14t-13-14z" fill="#ff8a93"/><path d="M970 410q70 34 140 0l4 24q-74 34-148 0z" fill="#ff5d73"/><circle cx="1040" cy="448" r="15" fill="#ffd9a0"/></g></svg>`;
};
