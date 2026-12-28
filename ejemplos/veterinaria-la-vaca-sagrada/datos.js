/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Veterinaria La Vaca Sagrada",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, La Vaca Sagrada. Vi su página y quiero pedir una cita.\n\nServicio: \nMascota (nombre y tipo): \nQué le pasa o qué busco: \nDías y horas que me quedan bien: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 8307 0692",
  direccion: "Av. Raúl Salinas Lozano 245",
  zona: "Hacienda de Anáhuac, 66055 Gral. Escobedo, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Veterinaria%20La%20Vaca%20Sagrada%2C%20Av.%20Ra%C3%BAl%20Salinas%20Lozano%20245%2C%20Hacienda%20de%20An%C3%A1huac%2C%2066055%20Gral.%20Escobedo%2C%20N.L.",
  horario: [
    { dias: "Lunes a sábado", horas: "8:00 a 20:00" },
    { dias: "Domingo", horas: "10:00 a 14:00" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.3", cantidad: 286, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Servicios, en el orden de las manchas. "mancha" es el texto corto que se lee en la vaca. */
const SERVICIOS = [
  { nombre: "Consulta", mancha: "Consulta", descripcion: "Revisión completa y explicación de lo que tiene." },
  { nombre: "Radiografías", mancha: "Rayos X", descripcion: "Con horario: pregunta antes de venir." },
  { nombre: "Vacunas", mancha: "Vacunas", descripcion: "Las que le tocan por edad, con su cartilla." },
  { nombre: "Baño con transporte", mancha: "Baño", descripcion: "Dinos tu colonia y te decimos si pasamos por tu mascota." },
];
