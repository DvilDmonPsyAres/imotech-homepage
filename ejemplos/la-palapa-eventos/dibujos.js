/* Jardín con palapa, árboles y series de luces. Las clases "dia" y "luz" se alternan. */
const dibujarJardin = () => {
  const arbol = (x, y, e) => `<g transform="translate(${x} ${y}) scale(${e})"><path d="M-10 0C-6-60-8-90-34-128l12-6 18 34 6-60h12l2 66 22-36 10 6C22-84 12-60 14 0z" fill="#6a4427"/><g fill="#2f8f5b"><circle cx="-62" cy="-150" r="58"/><circle cx="62" cy="-154" r="62"/><circle cx="0" cy="-206" r="74"/></g><g fill="#48ab70"><circle cx="-26" cy="-222" r="34"/><circle cx="52" cy="-176" r="26"/><circle cx="-74" cy="-164" r="22"/></g></g>`;
  const serie = (x1, y1, x2, y2, c, n) => {
    const p = (t) => [(1 - t) ** 2 * x1 + 2 * t * (1 - t) * ((x1 + x2) / 2) + t * t * x2, (1 - t) ** 2 * y1 + 2 * t * (1 - t) * c + t * t * y2];
    const focos = Array.from({ length: n }, (_, i) => p((i + 0.5) / n));
    return { hilo: `<path d="M${x1} ${y1}Q${(x1 + x2) / 2} ${c} ${x2} ${y2}" stroke="#17383a" stroke-width="3" fill="none"/>${focos.map(([x, y]) => `<circle cx="${x}" cy="${y + 7}" r="6" fill="#fff8de"/>`).join("")}`, luz: focos.map(([x, y]) => `<circle cx="${x}" cy="${y + 7}" r="24" fill="#ffd257" opacity=".26"/><circle cx="${x}" cy="${y + 7}" r="8" fill="#ffeeb0"/>`).join("") };
  };
  const s = [serie(110, 170, 560, 120, 270, 11), serie(880, 120, 1330, 170, 270, 11), serie(-60, 250, 420, 262, 350, 9), serie(1020, 262, 1500, 250, 350, 9)];
  const fleco = (y, a, h, n) => Array.from({ length: n }, (_, i) => { const x = 720 - a + (i * 2 * a) / n, w = (2 * a) / n; return `<path d="M${x} ${y}h${w}l-${w * 0.3} ${h + (i % 3) * 7}h-${w * 0.4}z"/>`; }).join("");
  const mesa = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-62 0h124l10 62H-72z" fill="#fff"/><ellipse rx="62" ry="13" fill="#f4f7f2"/><path d="M-5-4h10v-16H-5z" fill="#c98a35"/><g fill="#ff7c93"><circle cx="-11" cy="-26" r="11"/><circle cx="11" cy="-26" r="11"/><circle cy="-37" r="12"/></g></g>`;
  return `<svg viewBox="0 0 1440 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<g class="dia"><circle cx="1090" cy="84" r="46" fill="#ffd257"/><g fill="#fff"><path d="M190 96a30 30 0 0 1 56-12 24 24 0 0 1 36 24H172a16 16 0 0 1 18-12z"/><path d="M1190 150a24 24 0 0 1 46-8 20 20 0 0 1 28 20h-88a13 13 0 0 1 14-12z"/></g></g>
<g class="luz"><path d="M1112 60a40 40 0 1 0 22 60 34 34 0 0 1-22-60z" fill="#fff3c4"/><g fill="#fff"><circle cx="230" cy="70" r="3"/><circle cx="380" cy="40" r="2.500"/><circle cx="520" cy="70" r="2"/><circle cx="960" cy="42" r="3"/><circle cx="1260" cy="60" r="2.500"/><circle cx="60" cy="110" r="2.500"/></g></g>
<path d="M0 390Q360 350 720 372T1440 384V520H0z" fill="#7cc07a"/>${arbol(110, 420, 1.2)}${arbol(1330, 420, 1.2)}${arbol(350, 396, 0.8)}${arbol(1092, 396, 0.8)}
<path d="M0 440Q400 400 720 420T1440 436V520H0z" fill="#5fae66"/><path d="M640 520Q690 450 676 416h88q-14 34 36 104z" fill="#ead9b0"/>
<g class="palapa"><path d="M548 236h18v204h-18zM874 236h18v204h-18zM712 220h16v206h-16z" fill="#7b4d27"/><path d="M566 262l40-34M874 262l-40-34" stroke="#7b4d27" stroke-width="10"/><ellipse class="luz" cx="720" cy="380" rx="230" ry="90" fill="#ffd257" opacity=".3"/>${mesa(636, 392)}${mesa(804, 392)}
<path d="M720 56L950 236H490z" fill="#d79a42"/><g fill="#b97c2d">${fleco(232, 230, 22, 34)}</g><path d="M720 56L874 176H566z" fill="#e4ad58"/><g fill="#c98a35">${fleco(174, 154, 18, 24)}</g><path d="M720 56L798 118H642z" fill="#efc078"/><g fill="#d79a42">${fleco(116, 78, 14, 13)}</g><path d="M700 62q20-34 40 0z" fill="#b97c2d"/></g>
<path class="velo" d="M0 0H1440V520H0z" fill="#132a3f"/>${s.map((k) => k.hilo).join("")}<g class="luz">${s.map((k) => k.luz).join("")}<circle cx="720" cy="270" r="70" fill="#ffd257" opacity=".22"/><circle cx="720" cy="270" r="17" fill="#ffeeb0"/></g></svg>`;
};
