/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Gran Veranda Salón-Jardín",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Gran Veranda. Vi su página y quiero preguntar por una fecha.\n\nTipo de evento: \nInvitados: \nFecha que busco: \nQuiero visitar el lugar (día y hora): \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 8161 0501",
  direccion: "Av. Manuel L. Barragán 200",
  zona: "Joyas de Anáhuac, 66065 Gral. Escobedo, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Gran%20Veranda%20Sal%C3%B3n-Jard%C3%ADn%2C%20Av.%20Manuel%20L.%20Barrag%C3%A1n%20200%2C%20Joyas%20de%20An%C3%A1huac%2C%2066065%20Gral.%20Escobedo%2C%20N.L.",
  horario: [
    { dias: "Lunes a sábado", horas: "10:00 a 19:30" },
    { dias: "Domingo", horas: "12:00 a 5:00" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.6", cantidad: 676, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Jardín", descripcion: "Para la ceremonia, la recepción o toda la fiesta." },
  { nombre: "Salón", descripcion: "Espacio bajo techo para comer y bailar." },
  { nombre: "Banquete", descripcion: "Menú y servicio de meseros para tus invitados." },
  { nombre: "Decoración", descripcion: "Mesas, flores y luces según tu estilo." },
  { nombre: "Estacionamiento", descripcion: "Dinos cuántos autos esperas y te orientamos." },
];

/* Personas por mesa en el plano de ejemplo. */
const POR_MESA = 10;
