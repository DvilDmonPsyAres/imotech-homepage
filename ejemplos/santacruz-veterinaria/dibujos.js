/* Portada: gato, perro y conejo juntos. El perro lleva la placa de la veterinaria. */
const dibujarMascotas = (() => {
  const ojo = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="18" ry="21" fill="#2a1a14"/><circle cx="${x - 5}" cy="${y - 8}" r="6" fill="#fff"/><circle cx="${x + 6}" cy="${y + 7}" r="3" fill="#fff" opacity=".6"/>`;
  const cuerpo = (color, sombra, pecho) =>
    `<path d="M196 350C152 420 92 490 78 700H522C508 490 448 420 404 350z" fill="${color}"/><path d="M404 350C448 420 508 490 522 700H440C446 560 420 450 372 390z" fill="${sombra}"/>` +
    `<path d="M236 400C206 490 214 600 236 700H364C386 600 394 490 364 400z" fill="${pecho}"/><path d="M196 352C226 442 374 442 404 352L416 384C374 462 226 462 184 384z" fill="${sombra}"/>`;

  const RETRATOS = {
    perro:
      cuerpo("#cf8a49", "#a8652d", "#f8e8d2") +
      '<path d="M300 66C402 66 458 138 454 230 452 296 414 326 394 358 372 398 336 414 300 414 264 414 228 398 206 358 186 326 148 296 146 230 142 138 198 66 300 66z" fill="#dc9a58"/>' +
      '<path d="M424 134C452 172 458 214 453 246 446 300 412 328 394 358 372 398 336 414 300 414 352 392 374 366 390 326 422 270 436 204 424 134z" fill="#b87436"/>' +
      '<path d="M300 84C326 84 326 196 352 256 386 270 398 306 388 338 374 384 338 404 300 404 262 404 226 384 212 338 202 306 214 270 248 256 274 196 274 84 300 84z" fill="#fbeedb"/>' +
      '<path d="M190 104C122 84 62 150 66 252 68 322 112 352 142 316 172 278 170 196 214 128z" fill="#8a4f22"/><path d="M410 104C478 84 538 150 534 252 532 322 488 352 458 316 428 278 430 196 386 128z" fill="#744019"/>' +
      '<path d="M96 180C84 220 86 268 104 292" stroke="#a9673a" stroke-width="9" fill="none" stroke-linecap="round"/>' +
      '<path d="M210 176q18-16 38-6M390 176q-18-16-38-6" stroke="#8a4f22" stroke-width="9" fill="none" stroke-linecap="round"/>' + ojo(226, 222) + ojo(374, 222) +
      '<path d="M272 338C270 392 282 408 300 408 318 408 330 392 328 338z" fill="#ee6c8b"/><path d="M300 346v36" stroke="#c94a6b" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M300 306v24M300 330c-12 20-44 22-58 2M300 330c12 20 44 22 58 2" stroke="#4a2a18" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<path d="M262 276C262 258 280 254 300 254 320 254 338 258 338 276 338 296 316 312 300 312 284 312 262 296 262 276z" fill="#2a1a14"/><path d="M276 268q10-6 22-6" stroke="#8b7a74" stroke-width="6" stroke-linecap="round" fill="none"/>',
    gato:
      cuerpo("#75848c", "#566369", "#eef1f0") +
      '<path d="M152 214 146 52Q150 38 164 48L276 118z" fill="#75848c"/><path d="M448 214 454 52Q450 38 436 48L324 118z" fill="#566369"/><path d="M172 170 168 82 232 126z" fill="#f59ab0"/><path d="M428 170 432 82 368 126z" fill="#e17f98"/>' +
      '<path d="M300 98C408 98 466 168 460 252 454 348 382 404 300 404 218 404 146 348 140 252 134 168 192 98 300 98z" fill="#84949c"/><path d="M430 156C458 190 464 222 460 252 454 348 382 404 300 404 384 380 432 318 438 250 442 216 440 186 430 156z" fill="#66757d"/>' +
      '<path d="M300 104V166M260 110 268 158M340 110 332 158" stroke="#4c585e" stroke-width="13" stroke-linecap="round"/><path d="M146 268h44M152 304l40-8M454 268h-44M448 304l-40-8" stroke="#4c585e" stroke-width="11" stroke-linecap="round"/>' +
      '<path d="M300 282C350 282 372 312 364 344 356 378 326 392 300 392 274 392 244 378 236 344 228 312 250 282 300 282z" fill="#f4f6f5"/>' +
      '<g><ellipse cx="222" cy="236" rx="32" ry="29" fill="#dff08a"/><ellipse cx="222" cy="236" rx="11" ry="26" fill="#1e2a22"/><circle cx="214" cy="224" r="6" fill="#fff"/><ellipse cx="378" cy="236" rx="32" ry="29" fill="#dff08a"/><ellipse cx="378" cy="236" rx="11" ry="26" fill="#1e2a22"/><circle cx="370" cy="224" r="6" fill="#fff"/></g>' +
      '<path d="M280 296Q300 286 320 296 316 316 300 320 284 316 280 296z" fill="#ee6c8b"/><path d="M300 320v14M300 334c-10 16-34 16-42 2M300 334c10 16 34 16 42 2" stroke="#39444a" stroke-width="6" fill="none" stroke-linecap="round"/>' +
      '<path d="M226 326 112 306M226 342 110 350M374 326l114-20M374 342l116 8" stroke="#fff" stroke-width="4" stroke-linecap="round"/>',
    otro:
      cuerpo("#f3e8d8", "#d6c3aa", "#fffaf2") +
      '<path d="M250 176C190 150 172 20 206 8 246-2 288 90 290 168z" fill="#f3e8d8"/><path d="M350 176C410 150 428 20 394 8 354-2 312 90 310 168z" fill="#d6c3aa"/><path d="M250 150C212 120 198 44 212 34 236 34 264 100 268 152z" fill="#f59ab0"/><path d="M350 150C388 120 402 44 388 34 364 34 336 100 332 152z" fill="#e17f98"/>' +
      '<path d="M300 142C392 142 444 204 440 280 436 360 372 408 300 408 228 408 164 360 160 280 156 204 208 142 300 142z" fill="#fbf3e7"/><path d="M416 200C438 228 442 254 440 280 436 360 372 408 300 408 376 386 414 334 418 278 420 250 420 224 416 200z" fill="#dfcdb5"/>' +
      '<circle cx="204" cy="322" r="24" fill="#f9bccb"/><circle cx="396" cy="322" r="24" fill="#efa7b9"/>' + ojo(228, 262) + ojo(372, 262) +
      '<path d="M284 344h32v26q0 6-6 6h-20q-6 0-6-6z" fill="#fff" stroke="#c9b496" stroke-width="3"/><path d="M300 346v28" stroke="#c9b496" stroke-width="3"/>' +
      '<path d="M280 300Q300 290 320 300 316 318 300 322 284 318 280 300z" fill="#ee6c8b"/><path d="M300 322v10M300 332c-12 16-38 14-46 0M300 332c12 16 38 14 46 0" stroke="#6b5136" stroke-width="6" fill="none" stroke-linecap="round"/>',
  };

  const COLLAR =
    '<path d="M180 392C230 462 370 462 420 392L434 424C376 502 224 502 166 424z" fill="#0b4a33"/><path d="M180 392C230 462 370 462 420 392L423 400C372 472 228 472 177 400z" fill="#1c7a52"/>';
  const placa = (texto) =>
    '<g id="placa"><circle cx="300" cy="484" r="15" fill="none" stroke="#7fa895" stroke-width="7"/>' +
    '<path d="M196 502C176 486 144 498 146 524 126 536 132 570 156 572 160 596 192 600 204 582H396C408 600 440 596 444 572 468 570 474 536 454 524 456 498 424 486 404 502z" fill="#7fa895"/>' +
    '<path d="M196 496C176 480 144 492 146 518 126 530 132 564 156 566 160 590 192 594 204 576H396C408 594 440 590 444 566 468 564 474 530 454 518 456 492 424 480 404 496z" fill="#fff"/>' +
    `<text id="grabado" x="300" y="537" text-anchor="middle" dominant-baseline="central" fill="#0b4a33" font-weight="700" font-size="${Math.min(50, 400 / texto.length)}">${texto}</text></g>`;

  return (texto) => '<svg viewBox="0 0 1000 640" aria-hidden="true">' +
    `<g transform="translate(-70 96) scale(.85)">${RETRATOS.gato}${COLLAR}</g>` +
    `<g transform="translate(548 96) scale(.85)">${RETRATOS.otro}${COLLAR}</g>` +
    `<g transform="translate(200 0)">${RETRATOS.perro}${COLLAR}${placa(texto)}</g></svg>`;
})();
