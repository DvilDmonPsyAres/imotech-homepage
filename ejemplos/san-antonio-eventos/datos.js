/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "San Antonio Eventos",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, San Antonio Eventos. Vi su página y quiero preguntar por una fecha.\n\nTipo de evento: \nFecha que busco: \nInvitados: \nAutos que esperamos: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 3406 2020",
  direccion: "Carretera a San Roque 107",
  zona: "Fracc. Montebello, 67280 Juárez, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=San%20Antonio%20Eventos%2C%20Carretera%20a%20San%20Roque%20107%2C%20Fracc.%20Montebello%2C%2067280%20Ju%C3%A1rez%2C%20N.L.",
  horario: [
    { dias: "Lunes a viernes", horas: "10:00 a 18:00" },
    { dias: "Sábado y domingo", horas: "10:00 a 15:00" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.3", cantidad: 115, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Eventos que se pueden elegir. "auto" es el dibujo que llega al estacionamiento. */
const EVENTOS = [
  { nombre: "Boda", auto: "boda" },
  { nombre: "XV años", auto: "quince" },
  { nombre: "Cumpleaños", auto: "globos" },
  { nombre: "Graduación", auto: "birrete" },
];

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Salón", descripcion: "Espacio ordenado para comer, bailar y sacarse fotos." },
  { nombre: "Estacionamiento", descripcion: "Lugar amplio para los autos de tus invitados." },
  { nombre: "Mesas y montaje", descripcion: "Acomodo según tu evento y tu número de invitados." },
  { nombre: "Atención en el evento", descripcion: "Personal al pendiente durante la fiesta." },
];
