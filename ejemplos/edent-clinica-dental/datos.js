/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Edent Clínica Dental",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Edent. Vi su página y quiero pedir una cita.\n\nMotivo (ortodoncia, limpieza, dolor u otro): \nColor de ligas que me gusta: \nEs mi primera vez con ustedes: \nDías y horas que me quedan bien: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 2320 8729",
  direccion: "Sendero Divisorio 101, local 07",
  zona: "Balcones de Anáhuac, 66056 Gral. Escobedo, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Edent%20Clinica%20Dental%2C%20Sendero%20Divisorio%20101%2C%20local%2007%2C%20Balcones%20de%20An%C3%A1huac%2C%2066056%20Gral.%20Escobedo%2C%20N.L.",
  horario: [
    { dias: "Lunes a viernes", horas: "10:00 a 19:00" },
    { dias: "Sábado", horas: "10:00 a 15:00" },
    { dias: "Domingo", horas: "Cerrado" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "5.0", cantidad: 104, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Colores de liga. "alterno" se usa en uno de cada dos brackets. */
const LIGAS = [
  { nombre: "Rosa", color: "#ff4f8b", alterno: "#ff4f8b" },
  { nombre: "Azul", color: "#1f7bff", alterno: "#1f7bff" },
  { nombre: "Verde", color: "#12a866", alterno: "#12a866" },
  { nombre: "Negro", color: "#1d1d26", alterno: "#1d1d26" },
  { nombre: "Azul y amarillo", color: "#1f7bff", alterno: "#ffc400" },
];

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Ortodoncia", descripcion: "Revisamos tu mordida y te explicamos el plan antes de empezar." },
  { nombre: "Limpieza", descripcion: "Retiramos el sarro y te enseñamos a cuidar tus encías." },
  { nombre: "Resinas", descripcion: "Reparamos dientes con caries del color de tu diente." },
  { nombre: "Extracciones", descripcion: "Valoramos tu caso y te decimos qué cuidados seguir." },
  { nombre: "Endodoncia", descripcion: "Tratamos el nervio para conservar el diente." },
  { nombre: "Revisión general", descripcion: "Te decimos cómo están tus dientes y qué va primero." },
];
