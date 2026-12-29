/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Dentarias i",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Dentarias i. Vi su página y quiero pedir una cita.\n\nMi duda: \nTratamiento que busco: \nDías y horas que me quedan bien: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 2029 8550",
  direccion: "Av. San Nicolás 100, esquina Topacio",
  zona: "Cuauhtémoc, 66450 San Nicolás de los Garza, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Dentarias%20i%2C%20Av.%20San%20Nicol%C3%A1s%20100%2C%20esquina%20Topacio%2C%20Cuauht%C3%A9moc%2C%2066450%20San%20Nicol%C3%A1s%20de%20los%20Garza%2C%20N.L.",
  horario: [
    { dias: "Lunes a viernes", horas: "9:30 a 19:00" },
    { dias: "Sábado", horas: "9:30 a 14:00" },
    { dias: "Domingo", horas: "Cerrado" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.9", cantidad: 96, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Dudas que se pueden elegir, con una respuesta corta de ejemplo. */
const PREGUNTAS = [
  { nombre: "¿Me va a doler?", texto: "Te explicamos qué vas a sentir y qué usamos para que estés tranquilo antes de empezar." },
  { nombre: "¿Cuánto cuesta?", texto: "Te damos el costo por tratamiento después de revisarte, antes de que decidas." },
  { nombre: "¿Cuánto tarda?", texto: "Depende de tu caso. En la primera cita sabes cuántas visitas necesitas." },
  { nombre: "¿Necesito brackets?", texto: "Revisamos tu mordida y te decimos si los necesitas y qué opciones tienes." },
];

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Ortodoncia", descripcion: "Brackets y seguimiento, con el plan explicado desde el inicio." },
  { nombre: "Limpieza", descripcion: "Quitamos el sarro y revisamos tus encías." },
  { nombre: "Resinas", descripcion: "Tapamos caries con material del color de tu diente." },
  { nombre: "Endodoncia", descripcion: "Para conservar un diente con el nervio dañado." },
  { nombre: "Coronas", descripcion: "Protegen y devuelven la forma a un diente débil." },
  { nombre: "Extracciones", descripcion: "Valoramos tu caso y te decimos cómo cuidarte después." },
];
