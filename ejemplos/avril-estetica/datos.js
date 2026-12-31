/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, el catálogo y los precios.
   ============================================================ */

const NEGOCIO = {
  nombre: "AVRIL Estética",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",
  moneda: "MX$",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 1550 2533",
  direccion: "Av. Acueducto 243, Loc. 2",
  zona: "Balcones de Anáhuac, Escobedo, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=AVRIL%20EST%C3%89TICA%2C%20Av.%20Acueducto%20243%2C%20Loc.%202%2C%20Balcones%20de%20An%C3%A1huac%2C%20Escobedo%2C%20N.L.",
  horario: [
    { dias: "Lunes a sábado", horas: "10:00 a 20:00" },
    { dias: "Domingo", horas: "10:00 a 15:00" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.5", cantidad: 77, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con catálogo y precios de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

// Mensaje de WhatsApp: saludo, lo elegido con su total y estas preguntas para completar.
const PEDIDO = {
  saludo: "Hola, AVRIL Estética. Vi su catálogo y quiero una cita para:",
  saludoVacio: "Hola, AVRIL Estética. Vi su catálogo y quiero pedir una cita.",
  preguntas: ["Día y hora que me quedan bien", "Otra hora que también puedo", "Mi nombre"],
};

/* Catálogo. Agrega, quita o cambia líneas. "max" es cuántos se pueden pedir (sin "max", uno).
   "grupo" es la sección donde aparece; no lo cambies si no cambias también la página. */
const PRODUCTOS = [
  { id: "gelish", nombre: "Gelish liso", detalle: "Un color de la carta, en manos.", precio: 220, grupo: "unas", corto: "Liso" },
  { id: "frances", nombre: "Francés", detalle: "Punta blanca sobre tono natural.", precio: 260, grupo: "unas" },
  { id: "flores", nombre: "Flores a mano", detalle: "Diseño pintado en cada uña.", precio: 320, grupo: "unas", corto: "Flores" },
  { id: "brillo", nombre: "Brillo degradado", detalle: "De la punta hacia la base.", precio: 290, grupo: "unas", corto: "Brillo" },
  { id: "marmol", nombre: "Efecto mármol", detalle: "Vetas finas en el tono que elijas.", precio: 340, grupo: "unas", corto: "Mármol" },
  { id: "retiro", nombre: "Retiro de gelish", detalle: "Con limado y aceite de cutícula.", precio: 100, grupo: "unas" },
  { id: "corte", nombre: "Corte", detalle: "Con lavado incluido.", precio: 180, grupo: "cabello" },
  { id: "tinte", nombre: "Tinte", detalle: "Un tono, de raíz a puntas.", precio: 650, grupo: "cabello" },
  { id: "peinado", nombre: "Peinado", detalle: "Para fiesta o graduación.", precio: 380, grupo: "cabello" },
  { id: "alaciado", nombre: "Alaciado", detalle: "Baja volumen y frizz.", precio: 1100, grupo: "cabello" },
];

// Lo que aparece elegido al abrir la página, y los botones rápidos de la portada.
const INICIAL = {"flores": 1};
const DESTACADOS = ["gelish", "frances", "flores", "brillo", "marmol"];

// Colores de esmalte que se pueden probar en la portada.
const TONOS = [
  { nombre: "Rojo cereza", color: "#c8102e" },
  { nombre: "Jade", color: "#0f7c72" },
  { nombre: "Lila", color: "#8b6fd1" },
  { nombre: "Rosa", color: "#f0719b" },
  { nombre: "Azul noche", color: "#1f2f6b" },
];
