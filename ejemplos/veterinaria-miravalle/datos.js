/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, el catálogo y los precios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Veterinaria Miravalle",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",
  moneda: "MX$",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 3276 4905",
  direccion: "Av. Simón Bolívar 1554",
  zona: "Mitras Centro, 64460 Monterrey, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Veterinaria%20Miravalle%2C%20Av.%20Sim%C3%B3n%20Bol%C3%ADvar%201554%2C%20Mitras%20Centro%2C%2064460%20Monterrey%2C%20N.L.",
  horario: [
    { dias: "Lunes a viernes", horas: "9:00 a 19:00" },
    { dias: "Sábado", horas: "9:00 a 17:00" },
    { dias: "Domingo", horas: "Cerrado" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.6", cantidad: 84, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con catálogo y precios de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

// Mensaje de WhatsApp: saludo, lo elegido con su total y estas preguntas para completar.
const PEDIDO = {
  saludo: "Hola, Veterinaria Miravalle. Vi su página y quiero una cita para:",
  saludoVacio: "Hola, Veterinaria Miravalle. Vi su página y quiero pedir una cita.",
  preguntas: ["Mi mascota (nombre, especie y edad)", "Día y hora que me quedan bien", "Mi nombre"],
};

/* Catálogo. Agrega, quita o cambia líneas. "max" es cuántos se pueden pedir (sin "max", uno).
   "grupo" es la sección donde aparece; no lo cambies si no cambias también la página. */
const PRODUCTOS = [
  { id: "consulta", nombre: "Consulta", detalle: "Revisión completa y explicación de lo que tiene.", precio: 300, grupo: "izquierda" },
  { id: "multiple", nombre: "Vacuna múltiple", detalle: "Según su edad y su cartilla.", precio: 280, grupo: "izquierda" },
  { id: "rabia", nombre: "Vacuna antirrábica", detalle: "Se aplica cada año.", precio: 180, grupo: "izquierda" },
  { id: "desparasitar", nombre: "Desparasitación", detalle: "La dosis va según su peso.", precio: 140, grupo: "izquierda" },
  { id: "gato", nombre: "Esterilización de gato", detalle: "Con revisión antes de la cirugía.", precio: 950, grupo: "derecha" },
  { id: "perro", nombre: "Esterilización de perro", detalle: "El precio cambia con el tamaño.", precio: 1500, grupo: "derecha" },
  { id: "sangre", nombre: "Análisis de sangre", detalle: "Para saber cómo está por dentro.", precio: 480, grupo: "derecha" },
  { id: "curacion", nombre: "Curación", detalle: "Limpieza de heridas y vendaje.", precio: 260, grupo: "derecha" },
];

// Lo que aparece elegido al abrir la página, y los botones rápidos de la portada.
const INICIAL = {"consulta": 1};
const DESTACADOS = [];
