/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "La Palapa Eventos",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, La Palapa Eventos. Vi su página y quiero preguntar por una fecha.\n\nTipo de evento: \nFecha que busco: \nHorario: \nInvitados: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 1255 6547",
  direccion: "Av. Benito Juárez 814",
  zona: "Cabecera Municipal, 66050 Gral. Escobedo, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=La%20Palapa%20Eventos%20%2F%20Jardin%20Hacienda%20Real%2C%20Av.%20Benito%20Ju%C3%A1rez%20814%2C%20Cabecera%20Municipal%2C%2066050%20Gral.%20Escobedo%2C%20N.L.",
  horario: [
    { dias: "Martes a sábado", horas: "11:00 a 17:00" },
    { dias: "Domingo", horas: "11:00 a 18:00" },
    { dias: "Lunes", horas: "Cerrado" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.8", cantidad: 114, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Jardín", descripcion: "Áreas verdes para la ceremonia, las fotos y los juegos." },
  { nombre: "Palapa", descripcion: "Sombra para la mesa principal, la comida o el baile." },
  { nombre: "Iluminación", descripcion: "Luces entre los árboles cuando cae la tarde." },
  { nombre: "Decoración", descripcion: "Dinos tu estilo y te decimos qué se puede montar." },
  { nombre: "Bodas y fiestas", descripcion: "Un mismo lugar para la ceremonia y la celebración." },
];
