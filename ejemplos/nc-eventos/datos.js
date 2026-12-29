/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "NC Eventos",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, NC Eventos. Vi su página y quiero preguntar por una fecha.\n\nQué festejamos: \nFecha que busco: \nInvitados: \nQuiero comida (sí o no): \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 3655 5555",
  direccion: "Piel Roja 301",
  zona: "Azteca, 67118 Guadalupe, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=NC%20eventos%2C%20Piel%20Roja%20301%2C%20Azteca%2C%2067118%20Guadalupe%2C%20N.L.",
  horario: [
    { dias: "Todos los días", horas: "Las 24 horas" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.5", cantidad: 106, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Edad con la que empieza el pastel de ejemplo. */
const EDAD = 8;

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Precio", descripcion: "Pregunta por el paquete para tu número de invitados." },
  { nombre: "Comida", descripcion: "Elige menú o dinos qué se le antoja a tu familia." },
  { nombre: "Horario", descripcion: "Cuéntanos a qué hora quieres empezar y lo vemos." },
];
