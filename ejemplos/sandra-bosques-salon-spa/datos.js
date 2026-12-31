/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, el catálogo y los precios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Sandra Bosques Salón & Spa",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",
  moneda: "MX$",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 8386 0877",
  direccion: "Gral. Ignacio Zaragoza 428, Int. A",
  zona: "Apodaca Centro, 66600 Apodaca, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Sandra%20Bosques%20Sal%C3%B3n%20%26%20Spa%2C%20Gral.%20Ignacio%20Zaragoza%20428%2C%20Int.%20A%2C%20Apodaca%20Centro%2C%2066600%20Apodaca%2C%20N.L.",
  horario: [
    { dias: "Lunes a sábado", horas: "9:30 a 19:30" },
    { dias: "Domingo", horas: "Cerrado" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.2", cantidad: 118, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con catálogo y precios de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

// Mensaje de WhatsApp: saludo, lo elegido con su total y estas preguntas para completar.
const PEDIDO = {
  saludo: "Hola, Sandra Bosques. Vi su carta y quiero una cita para:",
  saludoVacio: "Hola, Sandra Bosques. Vi su carta y quiero pedir una cita.",
  preguntas: ["Largo de mi cabello", "Día y hora que me quedan bien", "Mi nombre"],
};

/* Catálogo. Agrega, quita o cambia líneas. "max" es cuántos se pueden pedir (sin "max", uno).
   "grupo" es la sección donde aparece; no lo cambies si no cambias también la página. */
const PRODUCTOS = [
  { id: "corte", nombre: "Corte", detalle: "Con lavado y secado.", precio: 280, grupo: "cabello" },
  { id: "tinte", nombre: "Tinte", detalle: "Un solo tono, de raíz a puntas.", precio: 850, grupo: "cabello" },
  { id: "mechas", nombre: "Mechas", detalle: "Luces finas repartidas.", precio: 1400, grupo: "cabello" },
  { id: "balayage", nombre: "Balayage", detalle: "Raíz natural y puntas claras.", precio: 1900, grupo: "cabello" },
  { id: "keratina", nombre: "Keratina", detalle: "Alisa y baja el volumen.", precio: 1600, grupo: "cabello" },
  { id: "ondas", nombre: "Peinado con ondas", detalle: "Para fiesta o sesión de fotos.", precio: 480, grupo: "cabello" },
  { id: "trenza", nombre: "Trenza", detalle: "Sencilla o de lado.", precio: 350, grupo: "cabello" },
  { id: "hidratar", nombre: "Hidratación", detalle: "Devuelve brillo y suavidad.", precio: 420, grupo: "cabello" },
  { id: "masaje", nombre: "Masaje relajante", detalle: "Espalda, cuello y piernas.", precio: 650, grupo: "spa" },
  { id: "facial", nombre: "Limpieza facial", detalle: "Con vapor y mascarilla.", precio: 550, grupo: "spa" },
  { id: "cejas", nombre: "Microblading", detalle: "Cejas pelo a pelo.", precio: 1900, grupo: "spa" },
  { id: "delineado", nombre: "Delineado", detalle: "Párpado superior.", precio: 1500, grupo: "spa" },
];

// Lo que aparece elegido al abrir la página, y los botones rápidos de la portada.
const INICIAL = {"corte": 1, "balayage": 1};
const DESTACADOS = [];
