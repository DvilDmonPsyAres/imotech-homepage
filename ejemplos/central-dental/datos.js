/* ============================================================
   DATOS DEL CONSULTORIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, tratamientos, equipo y horario.
   ============================================================ */

const NEGOCIO = {
  nombre: "Central Dental",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del consultorio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el paciente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Central Dental. Vi su página y quiero pedir una cita.\n\nPaciente: \nMotivo de la consulta: \nDías y horas que me quedan bien: ",

  // Dirección publicada en Google Maps.
  direccion: "Av. Cuauhtémoc 720, entre Carlos Salazar y Treviño",
  zona: "Centro, 64000 Monterrey, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Central%20Dental%2C%20Av.%20Cuauht%C3%A9moc%20720%2C%20Centro%2C%20Monterrey",

  // Horario de ejemplo.
  horario: [
    ["Lunes a viernes", "10:00 a 19:00"],
    ["Sábado", "10:00 a 14:00"],
    ["Domingo", "Cerrado"],
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.9", cantidad: 286, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

const TRATAMIENTOS = [
  { nombre: "Revisión", descripcion: "Para saber qué pasa y qué opciones tienes." },
  { nombre: "Limpieza", descripcion: "Retiro de sarro y pulido." },
  { nombre: "Resinas", descripcion: "Reparación de dientes con caries o desgaste." },
  { nombre: "Ortodoncia", descripcion: "Valoración y brackets para alinear tus dientes." },
  { nombre: "Cirugía y extracciones", descripcion: "Incluye las muelas del juicio." },
  { nombre: "Atención a niños", descripcion: "Con calma y paso a paso, desde la primera visita." },
];

/* Equipo: "foto" es opcional, por ejemplo "img/ortodoncia.jpg".
   Sin foto se muestra un dibujo. */
const EQUIPO = [
  { nombre: "Nombre del dentista", area: "Odontología general" },
  { nombre: "Nombre del especialista", area: "Ortodoncia" },
  { nombre: "Nombre del especialista", area: "Cirugía" },
];
