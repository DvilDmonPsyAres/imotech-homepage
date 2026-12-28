/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Podólogos 88",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Podólogos 88. Vi su página y quiero pedir una cita.\n\nMotivo: \nTengo diabetes o tomo anticoagulantes (sí o no): \nDías y horas que me quedan bien: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 3038 2187",
  direccion: "Av. Lerdo de Tejada 767-C",
  zona: "Tabachines, 66425 San Nicolás de los Garza, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Pod%C3%B3logos%2088%2C%20Av.%20Lerdo%20de%20Tejada%20767-C%2C%20Tabachines%2C%2066425%20San%20Nicol%C3%A1s%20de%20los%20Garza%2C%20N.L.",
  horario: [
    { dias: "Lunes a miércoles", horas: "9:00 a 19:00" },
    { dias: "Jueves", horas: "9:00 a 14:00" },
    { dias: "Viernes", horas: "Pregunta por mensaje" },
    { dias: "Sábado", horas: "9:00 a 16:00" },
    { dias: "Domingo", horas: "Cerrado" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.9", cantidad: 65, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Uñas encarnadas", descripcion: "Cuando el borde se entierra y duele al calzarte." },
  { nombre: "Callos y durezas", descripcion: "Se retiran y se busca qué los provoca." },
  { nombre: "Hongos en las uñas", descripcion: "Valoración, tratamiento y seguimiento." },
  { nombre: "Uñas gruesas", descripcion: "Corte y desbaste sin lastimar." },
  { nombre: "Pie diabético", descripcion: "Revisión y cuidado preventivo." },
  { nombre: "Quiropodia", descripcion: "Limpieza completa de uñas y piel." },
];
