/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, el catálogo y los precios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Herrería y Soldadura General M&M",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",
  moneda: "MX$",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 2063 9374",
  direccion: "C. 1 de Junio 242-A",
  zona: "Col. 21 de Enero, 67164 Guadalupe, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Herrer%C3%ADa%20y%20Soldadura%20General%20M%26M%2C%20C.%201%20de%20Junio%20242-A%2C%20Col.%2021%20de%20Enero%2C%2067164%20Guadalupe%2C%20N.L.",
  horario: [
    { dias: "Lunes a viernes", horas: "9:00 a 18:00" },
    { dias: "Sábado", horas: "9:00 a 14:00" },
    { dias: "Domingo", horas: "Cerrado" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.9", cantidad: 69, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con catálogo y precios de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

// Mensaje de WhatsApp: saludo, lo elegido con su total y estas preguntas para completar.
const PEDIDO = {
  saludo: "Hola, Herrería M&M. Vi su catálogo y quiero cotizar:",
  saludoVacio: "Hola, Herrería M&M. Vi su catálogo y quiero cotizar un trabajo.",
  preguntas: ["Colonia", "Color", "Día en que pueden venir a medir", "Mi nombre"],
};

/* Catálogo. Agrega, quita o cambia líneas. "max" es cuántos se pueden pedir (sin "max", uno).
   "grupo" es la sección donde aparece; no lo cambies si no cambias también la página. */
const PRODUCTOS = [
  { id: "barrotes", nombre: "Barrotes rectos", detalle: "Deja pasar el aire y se ve la calle.", precio: 2100, grupo: "portones", m2: true },
  { id: "lanzas", nombre: "Con lanzas", detalle: "Puntas arriba, el clásico de la colonia.", precio: 2400, grupo: "portones", m2: true },
  { id: "tablero", nombre: "Tablero cerrado", detalle: "Lámina completa para más privacidad.", precio: 2800, grupo: "portones", m2: true },
  { id: "persiana", nombre: "Persiana", detalle: "Tiras horizontales; entra luz, no miradas.", precio: 3100, grupo: "portones", m2: true },
  { id: "rombos", nombre: "Rombos", detalle: "Trama cruzada sobre marco reforzado.", precio: 2600, grupo: "portones", m2: true },
  { id: "arcos", nombre: "Arcos", detalle: "Curvas repetidas a todo lo ancho.", precio: 2900, grupo: "portones", m2: true },
  { id: "protector", nombre: "Protector de ventana", detalle: "De 1.20 por 1.20 metros.", precio: 1300, grupo: "trabajos", por: "por pieza", max: 12 },
  { id: "barandal", nombre: "Barandal", detalle: "Para escalera o balcón.", precio: 1500, grupo: "trabajos", por: "por metro", max: 20 },
  { id: "puerta", nombre: "Puerta de herrería", detalle: "Con marco y chapa.", precio: 4800, grupo: "trabajos", max: 4 },
  { id: "soldar", nombre: "Soldadura a domicilio", detalle: "Bisagras, chapas y piezas sueltas.", precio: 600, grupo: "trabajos", por: "por visita" },
];

// Lo que aparece elegido al abrir la página, y los botones rápidos de la portada.
const INICIAL = {"persiana": 1};
const DESTACADOS = [];
