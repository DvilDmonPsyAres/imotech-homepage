/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, el catálogo y los precios.
   ============================================================ */

const NEGOCIO = {
  nombre: "VetPro Veterinaria",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",
  moneda: "MX$",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 1493 0564",
  direccion: "Av. Benito Juárez 1618, Loc. 7",
  zona: "Plaza Juárez 1618, Exposición, 67155 Guadalupe, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=VetPro%20Veterinaria%2C%20Av.%20Benito%20Ju%C3%A1rez%201618%2C%20Loc.%207%2C%20Plaza%20Ju%C3%A1rez%201618%2C%20Exposici%C3%B3n%2C%2067155%20Guadalupe%2C%20N.L.",
  horario: [
    { dias: "Lunes a viernes", horas: "9:00 a 19:00" },
    { dias: "Sábado", horas: "9:00 a 16:00" },
    { dias: "Domingo", horas: "10:00 a 16:00" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.7", cantidad: 76, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con catálogo y precios de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

// Mensaje de WhatsApp: saludo, lo elegido con su total y estas preguntas para completar.
const PEDIDO = {
  saludo: "Hola, VetPro. Vi su catálogo y quiero apartar:",
  saludoVacio: "Hola, VetPro. Vi su catálogo y quiero preguntar por la pensión.",
  preguntas: ["Mi mascota (nombre, raza y edad)", "Día de llegada", "Día de salida", "Mi nombre"],
};

/* Catálogo. Agrega, quita o cambia líneas. "max" es cuántos se pueden pedir (sin "max", uno).
   "grupo" es la sección donde aparece; no lo cambies si no cambias también la página. */
const PRODUCTOS = [
  { id: "chica", nombre: "Noche para mascota chica", detalle: "Hasta 10 kilos, con dos paseos al día.", precio: 250, grupo: "estancia", por: "por noche", max: 30 },
  { id: "grande", nombre: "Noche para mascota grande", detalle: "Más de 10 kilos, con dos paseos al día.", precio: 350, grupo: "estancia", por: "por noche", max: 30 },
  { id: "croquetas", nombre: "Croquetas", detalle: "Por si no traes las suyas.", precio: 60, grupo: "maleta", por: "por día", max: 30 },
  { id: "cobija", nombre: "Cama y cobija", detalle: "Limpia y solo para ella o él.", precio: 80, grupo: "maleta" },
  { id: "juguete", nombre: "Hora de juego", detalle: "Con pelota, aparte de sus paseos.", precio: 70, grupo: "maleta", max: 10 },
  { id: "fotos", nombre: "Fotos por WhatsApp", detalle: "Te contamos cómo va cada día.", precio: 50, grupo: "maleta" },
  { id: "bano", nombre: "Baño de salida", detalle: "Para que vuelva a casa limpio.", precio: 260, grupo: "maleta" },
  { id: "mono", nombre: "Corte y moño", detalle: "El corte que pidas antes de irse.", precio: 390, grupo: "maleta" },
  { id: "consulta", nombre: "Consulta", detalle: "Revisión antes o después de la estancia.", precio: 350, grupo: "salud" },
  { id: "dental", nombre: "Limpieza dental", detalle: "Con valoración previa.", precio: 1200, grupo: "salud" },
  { id: "vacuna", nombre: "Vacuna que le falte", detalle: "Pídela si su cartilla está atrasada.", precio: 300, grupo: "salud" },
];

// Lo que aparece elegido al abrir la página, y los botones rápidos de la portada.
const INICIAL = {"chica": 3, "cobija": 1, "juguete": 1, "croquetas": 3};
const DESTACADOS = [];
