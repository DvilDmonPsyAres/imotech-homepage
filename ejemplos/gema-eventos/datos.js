/* ============================================================
   DATOS DEL SALÓN: este es el único archivo que necesitas editar
   para cambiar WhatsApp, teléfono, lo que incluye y el horario.
   ============================================================ */

const NEGOCIO = {
  nombre: "Gema Eventos",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del salón antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Gema Eventos. Vi su página y quiero preguntar por una fecha.\n\nTipo de evento: \nFecha: \nNúmero de invitados: \nMi nombre: ",

  // Teléfono y dirección publicados en Google Maps.
  telefono: "81 2509 9791",
  direccion: "Mariano Jiménez 518 Ote., esq. Benito Juárez",
  zona: "Apodaca Centro, 66600 Apodaca, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Gema%20Eventos%2C%20Mariano%20Jim%C3%A9nez%20518%20Ote.%2C%20Apodaca%20Centro%2C%2066600%20Apodaca",

  // Horario de visitas, de ejemplo.
  horario: [
    ["Lunes a viernes", "11:00 a 19:00"],
    ["Sábado", "10:00 a 14:00"],
    ["Domingo", "Con cita"],
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.8", cantidad: 213, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Lo que puede incluir un evento, de ejemplo. Agrega, cambia o quita líneas. */
const INCLUYE = [
  { nombre: "Mesas y sillas", descripcion: "Acomodadas según tu número de invitados, con mantelería." },
  { nombre: "Comida", descripcion: "Eliges el menú con nosotros antes del evento." },
  { nombre: "Música y pista", descripcion: "Espacio para bailar y conexión para tu grupo o DJ." },
  { nombre: "Decoración", descripcion: "Centros de mesa y globos en los colores de tu fiesta." },
  { nombre: "Montaje y limpieza", descripcion: "Preparamos el salón antes y lo recogemos al terminar." },
];
