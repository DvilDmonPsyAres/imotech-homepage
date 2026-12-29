/* Cuerda hecha de tramos: cada uno tapa al anterior y así se ve el nudo. El nivel va de 1 (casi recta) a 5 (muy enredada). */
const dibujarCuerda = (nivel) => {
  const fuerza = (nivel - 1) / 4, puntos = [];
  for (let i = 0; i <= 360; i++) {
    const t = i / 360;
    const centro = Math.exp(-(((t - 0.5) / 0.19) ** 2)); // solo se enreda la parte de en medio
    const giro = (t - 0.5) * Math.PI * 15;
    const x = -40 + t * 1520 + Math.sin(giro * 1.02) * 190 * centro * fuerza;
    const y = 165 + Math.sin(t * Math.PI * 3) * 12 + Math.cos(giro * 1.31) * 122 * centro * fuerza * (0.75 + 0.25 * Math.sin(giro * 0.37 + 1));
    puntos.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  let dibujo = "";
  for (let i = 0; i < 360; i += 12) {
    const d = `M${puntos.slice(i, i + 13).join("L")}`;
    const borde = `M${puntos.slice(i + 4, i + 9).join("L")}`; // más corto, para no cortar el tramo vecino
    dibujo += `<path class="sombra" d="${borde}"/><path class="tramo" d="${d}"/><path class="hebras" d="${d}"/>`;
  }
  return dibujo;
};
