/* ============================================================
   DATOS DE LA ESCUELA: este es el único archivo que necesitas
   editar para cambiar WhatsApp, teléfono, horario y textos.
   ============================================================ */

const NEGOCIO = {
  nombre: "Jardín de Niños Toddlers",
  corto: "Toddlers",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el de la escuela antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que la familia encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Toddlers. Vi su página y quiero informes.\n\nEtapa: \nEdad en años y meses: \nCiclo escolar o mes de ingreso: \nDía y hora para visitar la escuela: \nMi nombre: ",

  // Publicados en Google Maps y en el Facebook de la escuela.
  telefono: "844 416 4554",
  direccion: "Mariano Matamoros 2297, República Oriente",
  zona: "25280 Saltillo, Coahuila",
  mapa: "https://www.google.com/maps/search/?api=1&query=TODDLERS%20Jard%C3%ADn%20de%20ni%C3%B1os%2C%20Mariano%20Matamoros%202297%2C%20Saltillo%2C%20Coah.",
  dias: "Lunes a viernes",
  horas: "7:00 a. m. a 7:00 p. m.",

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.8", cantidad: 16, fecha: "diciembre de 2026" },

  // Muestra los avisos de demostración. Cámbialo a false con los datos reales.
  datosDeEjemplo: true,
};

/* Etapas que la escuela publica. "figura" es el dibujo que arman los bloques. */
const ETAPAS = [
  { nombre: "Bebitos", figura: "movil", frase: "Un móvil para mirar. Dinos cuántos meses tiene y platicamos." },
  { nombre: "Maternal", figura: "tren", frase: "Un tren que ya camina. Cuéntanos su edad y su rutina." },
  { nombre: "Preescolar", figura: "castillo", frase: "Un castillo completo. Dinos a qué grado de preescolar entra." },
];

/* Un día de ejemplo. "horas" es cuánto dura cada momento; juntos suman 12. */
const DIA = [
  { nombre: "Llegada", desde: "7:00", horas: 2, color: "#ffd93d" },
  { nombre: "Clase y juego", desde: "9:00", horas: 3, color: "#0b7a57", letra: "#ffffff" },
  { nombre: "Comida", desde: "12:00", horas: 2, color: "#ffb8d2" },
  { nombre: "Descanso", desde: "2:00", horas: 2, color: "#dfe5ff" },
  { nombre: "Tarde y salida", desde: "4:00", horas: 3, color: "#ff9a3d" },
];
