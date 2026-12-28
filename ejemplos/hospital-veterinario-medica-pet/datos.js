/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Hospital Veterinario Médica Pet",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Médica Pet. Vi su página y quiero pedir una cita.\n\nMascota (nombre y tipo): \nServicio: \nDías y horas que me quedan bien: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 1968 2099",
  direccion: "Av. San Nicolás 903",
  zona: "Las Puentes 2do Sector, 66460 San Nicolás de los Garza, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Hospital%20Veterinario%20M%C3%A9dica%20Pet%2C%20Av.%20San%20Nicol%C3%A1s%20903%2C%20Las%20Puentes%202do%20Sector%2C%2066460%20San%20Nicol%C3%A1s%20de%20los%20Garza%2C%20N.L.",
  horario: [
    { dias: "Lunes a viernes", horas: "9:00 a 20:00" },
    { dias: "Sábado", horas: "9:00 a 18:00" },
    { dias: "Domingo", horas: "10:00 a 16:00" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.9", cantidad: 169, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Consulta general", descripcion: "Revisión completa y tiempo para tus preguntas." },
  { nombre: "Vacunas y desparasitación", descripcion: "Las que le tocan por edad, anotadas en su cartilla." },
  { nombre: "Cirugía", descripcion: "Valoración previa, fecha acordada e indicaciones para casa." },
  { nombre: "Hospitalización", descripcion: "Para cuando necesita quedarse en observación." },
  { nombre: "Diagnóstico", descripcion: "Estudios para saber qué tiene antes de decidir el tratamiento." },
];
