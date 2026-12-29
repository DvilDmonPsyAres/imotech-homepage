/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Dental IGRA",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Dental IGRA. Vi su página y les escribo por una cita.\n\nQué necesito: \nTratamiento: \nDías y horas que me quedan bien: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 2573 6609",
  direccion: "Oaxaca 396",
  zona: "Nuevo Apodaca, 66600 Apodaca, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Dental%20IGRA%2C%20Oaxaca%20396%2C%20Nuevo%20Apodaca%2C%2066600%20Apodaca%2C%20N.L.",
  horario: [
    { dias: "Martes a viernes", horas: "11:00 a 19:00" },
    { dias: "Sábado", horas: "9:00 a 17:00" },
    { dias: "Domingo", horas: "9:00 a 14:00" },
    { dias: "Lunes", horas: "Cerrado" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.8", cantidad: 30, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Motivos para escribir. "dibujo" es lo que traza el hilo. */
const MOTIVOS = [
  { nombre: "Agendar una cita", dibujo: "agendar", texto: "Dinos qué días puedes y te proponemos una hora." },
  { nombre: "Mover mi cita", dibujo: "mover", texto: "Pasa seguido. Escríbenos cuál era y buscamos otro día." },
  { nombre: "Una duda del tratamiento", dibujo: "duda", texto: "Cuéntanos qué sientes o qué te preocupa. Te contestamos en el mismo chat." },
];

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Limpieza", descripcion: "Retiro de sarro y pulido, con revisión incluida." },
  { nombre: "Resinas", descripcion: "Para caries y dientes despostillados." },
  { nombre: "Ortodoncia", descripcion: "Revisión de tu mordida y opciones para ti." },
  { nombre: "Extracciones", descripcion: "Con indicaciones por escrito para cuidarte en casa." },
  { nombre: "Coronas", descripcion: "Para proteger un diente débil o muy reparado." },
  { nombre: "Seguimiento", descripcion: "Te escribimos después para saber cómo vas." },
];
