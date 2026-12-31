/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, el catálogo y los precios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Spa Es Vital",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",
  moneda: "MX$",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 1301 9273",
  direccion: "Mariano Matamoros 400",
  zona: "Apodaca Centro, 66600 Apodaca, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Spa%20Es%20Vital%201%2C%20Mariano%20Matamoros%20400%2C%20Apodaca%20Centro%2C%2066600%20Apodaca%2C%20N.L.",
  horario: [
    { dias: "Lunes a viernes", horas: "9:00 a 19:00" },
    { dias: "Sábado", horas: "9:00 a 14:00" },
    { dias: "Domingo", horas: "Cerrado" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.7", cantidad: 58, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con catálogo y precios de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

// Mensaje de WhatsApp: saludo, lo elegido con su total y estas preguntas para completar.
const PEDIDO = {
  saludo: "Hola, Spa Es Vital. Vi su catálogo y armé este paquete:",
  saludoVacio: "Hola, Spa Es Vital. Vi su catálogo y quiero pedir una cita.",
  preguntas: ["Día y hora que me quedan bien", "Alguna lesión o embarazo", "Mi nombre"],
};

/* Catálogo. Agrega, quita o cambia líneas. "max" es cuántos se pueden pedir (sin "max", uno).
   "grupo" es la sección donde aparece; no lo cambies si no cambias también la página. */
const PRODUCTOS = [
  { id: "antiestres", nombre: "Masaje antiestrés", detalle: "De 45 minutos, en espalda y cuello.", precio: 800, grupo: "masajes" },
  { id: "completo", nombre: "Masaje de cuerpo completo", detalle: "De 60 minutos, con aceite tibio.", precio: 1000, grupo: "masajes" },
  { id: "piedras", nombre: "Masaje con piedras calientes", detalle: "El calor afloja antes de presionar.", precio: 1100, grupo: "masajes" },
  { id: "piernas", nombre: "Piernas cansadas", detalle: "Masaje suave, hacia arriba.", precio: 600, grupo: "masajes" },
  { id: "facial", nombre: "Facial de limpieza", detalle: "Vapor, extracción y mascarilla.", precio: 650, grupo: "rostro" },
  { id: "hidratante", nombre: "Facial hidratante", detalle: "Para piel reseca o sensible.", precio: 700, grupo: "rostro" },
  { id: "nutricion", nombre: "Consulta de nutrición", detalle: "Medidas y plan de comida.", precio: 500, grupo: "nutricion" },
  { id: "seguimiento", nombre: "Cita de seguimiento", detalle: "Se ajusta el plan cada mes.", precio: 350, grupo: "nutricion", max: 6 },
  { id: "reductivo", nombre: "Sesión reductiva", detalle: "Junto con tu plan de nutrición.", precio: 550, grupo: "nutricion", por: "por sesión", max: 10 },
];

// Lo que aparece elegido al abrir la página, y los botones rápidos de la portada.
const INICIAL = {"antiestres": 1, "facial": 1, "nutricion": 1};
const DESTACADOS = [];
