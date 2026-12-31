/* Gata negra de ojos grandes. Las pupilas se mueven dentro de cada ojo. */
const ojo = (x) => `<ellipse cx="${x}" cy="214" rx="62" ry="58" fill="#b9f04a"/><g class="pupila"><ellipse cx="${x}" cy="214" rx="25" ry="37" fill="#16130f"/><circle cx="${x + 9}" cy="198" r="9" fill="#fff"/></g>`;
const GATA = `<path d="M70 470q-16-96 40-140h220q56 44 40 140z" fill="#16130f"/><path d="M46 56q-6-34 24-22l84 62h132l84-62q30-12 24 22l8 150q4 142-182 142T38 206z" fill="#16130f"/>
  <path d="M74 66l52 38-46 40zM366 66l-52 38 46 40z" fill="#e88a9a"/>${ojo(146)}${ojo(294)}
  <path d="M206 276h28l-14 16z" fill="#e88a9a"/><path d="M220 292v12q-6 16-26 12M220 304q6 16 26 12" fill="none" stroke="#6d6358" stroke-width="5" stroke-linecap="round"/>
  <path d="M96 288L14 274M96 304l-78 16M344 288l82-14M344 304l78 16" stroke="#6d6358" stroke-width="4" stroke-linecap="round"/>
  <path d="M148 352q72 34 144 0l4 20q-76 34-152 0z" fill="#e5392f"/><circle cx="220" cy="392" r="17" fill="#ffd21f" stroke="#16130f" stroke-width="4"/>`;
