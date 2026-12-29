/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Ciudadela Eventos",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Ciudadela Eventos. Vi su página y quiero preguntar por una fecha.\n\nTipo de evento: \nFecha que busco: \nAdultos: \nNiños: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 1940 8547",
  direccion: "Teófilo Salinas Garza",
  zona: "Real de San José, 67259 Juárez, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Ciudadela%20Eventos%2C%20Te%C3%B3filo%20Salinas%20Garza%2C%20Real%20de%20San%20Jos%C3%A9%2C%2067259%20Ju%C3%A1rez%2C%20N.L.",
  horario: [
    { dias: "Lunes, martes, jueves y viernes", horas: "11:00 a 19:00" },
    { dias: "Sábado y domingo", horas: "11:00 a 16:00" },
    { dias: "Miércoles", horas: "Cerrado" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.5", cantidad: 256, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Opciones de niños. "cuantos" son los que brincan en el dibujo. */
const NINOS = [
  { nombre: "Unos pocos", cuantos: 3 },
  { nombre: "Un montón", cuantos: 7 },
  { nombre: "Toda la escuela", cuantos: 12 },
];

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Salón amplio", descripcion: "Mesas, pista y lugar para que todos se muevan." },
  { nombre: "Comida", descripcion: "Pregunta por los menús para adultos y para niños." },
  { nombre: "Graduaciones", descripcion: "Acomodo para el grupo, las familias y las fotos." },
  { nombre: "Personal", descripcion: "Gente al pendiente de tus invitados durante la fiesta." },
];
