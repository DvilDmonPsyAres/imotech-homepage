/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "K Dent Consultorio Dental",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, K Dent. Vi su página y quiero pedir una cita.\n\nVengo por: \nÚltima limpieza: \nDías y horas que me quedan bien: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 3095 9698",
  direccion: "Cerro del Cubilete 1400",
  zona: "Las Malvinas, 66058 Gral. Escobedo, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=K%20DENT%20Consultorio%20Dental%2C%20Cerro%20del%20Cubilete%201400%2C%20Las%20Malvinas%2C%2066058%20Gral.%20Escobedo%2C%20N.L.",
  horario: [
    { dias: "Lunes a sábado", horas: "8:00 a 21:30" },
    { dias: "Domingo", horas: "8:00 a 15:30" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "5.0", cantidad: 21, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Tiempo desde la última limpieza. "manchas" son las que junta el dibujo. */
const TIEMPOS = [
  { nombre: "Hace poco", manchas: 0, texto: "Vas muy bien. Ven a tu revisión de rutina." },
  { nombre: "Hace un año", manchas: 5, texto: "Ya toca. El sarro se junta aunque te cepilles diario." },
  { nombre: "No me acuerdo", manchas: 11, texto: "No te preocupes, aquí nadie te regaña. Empezamos por revisarte." },
];

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Limpieza dental", descripcion: "Quitamos sarro y manchas de la superficie." },
  { nombre: "Revisión", descripcion: "Vemos dientes y encías, y te decimos si algo necesita atención." },
  { nombre: "Resinas", descripcion: "Para tapar caries y arreglar puntas quebradas." },
  { nombre: "Extracciones", descripcion: "Con indicaciones claras para cuidarte en casa." },
  { nombre: "Coronas", descripcion: "Protegen un diente débil y le devuelven su forma." },
  { nombre: "Blanqueamiento", descripcion: "Pregunta si es para ti después de tu revisión." },
];
