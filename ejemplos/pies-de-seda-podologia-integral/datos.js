/* ============================================================
   DATOS DEL CONSULTORIO: este es el único archivo que necesitas
   editar para cambiar WhatsApp, teléfono, tratamientos y horario.
   ============================================================ */

const NEGOCIO = {
  nombre: "Pies de Seda, Podología Integral",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del consultorio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el paciente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Pies de Seda. Vi su página y quiero pedir una cita.\n\nMi nombre: \nMotivo de la cita: \nDías y horas que me quedan bien: ",

  // Teléfono y dirección publicados en Google Maps.
  telefono: "81 1172 3569",
  direccion: "Jerónimo Treviño 220 Pte.",
  zona: "Centro, 64000 Monterrey, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Pies%20de%20Seda%2C%20Podolog%C3%ADa%20Integral%2C%20Jer%C3%B3nimo%20Trevi%C3%B1o%20220%20Pte.%2C%20Centro%2C%2064000%20Monterrey",

  // Horario de ejemplo.
  horario: [
    ["Lunes a viernes", "10:00 a 19:00"],
    ["Sábado", "10:00 a 14:00"],
    ["Domingo", "Cerrado"],
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.8", cantidad: 226, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Tratamientos de ejemplo. Agrega, cambia o quita líneas. */
const TRATAMIENTOS = [
  { nombre: "Revisión de tus pies", descripcion: "Piel, uñas y forma de pisar. Es el punto de partida de cualquier tratamiento." },
  { nombre: "Corte y cuidado de uñas", descripcion: "Corte recto, limado y limpieza de los bordes." },
  { nombre: "Callos y durezas", descripcion: "Se rebajan poco a poco y se revisa qué los está causando." },
  { nombre: "Uña encarnada", descripcion: "Valoración, limpieza del borde y seguimiento en las siguientes citas." },
  { nombre: "Hongos en las uñas", descripcion: "Valoración y seguimiento por citas. El tiempo cambia de una persona a otra." },
  { nombre: "Talones resecos", descripcion: "Exfoliación, hidratación e indicaciones para seguir en casa." },
];

/* Cómo avanzan las citas. El detalle de cada paso es de ejemplo. */
const CITAS = [
  { nombre: "Primera cita", descripcion: "Revisamos tus pies, nos cuentas qué te molesta y te explicamos el tratamiento antes de empezar." },
  { nombre: "Citas siguientes", descripcion: "Avanzamos por partes. En cada visita vemos cómo vas y acordamos la próxima." },
  { nombre: "Entre una cita y otra", descripcion: "Te llevas indicaciones sencillas para cuidar tus pies en casa." },
];
