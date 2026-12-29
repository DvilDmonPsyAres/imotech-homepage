/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Centro de Rehabilitación Rodríguez",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Centro de Rehabilitación Rodríguez. Vi su página y quiero pedir una cita.\n\nQué me lesioné: \nEn qué punto voy: \nDías y horas que me quedan bien: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 1899 2988",
  direccion: "Los Pinos 107",
  zona: "Los Pinos II, 66636 Apodaca, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Centro%20de%20rehabilitaci%C3%B3n%20f%C3%ADsica%20Rodr%C3%ADguez%2C%20Los%20Pinos%20107%2C%20Los%20Pinos%20II%2C%2066636%20Apodaca%2C%20N.L.",
  horario: [
    { dias: "Lunes, martes, miércoles y viernes", horas: "9:30 a 17:00" },
    { dias: "Jueves", horas: "9:30 a 19:00" },
    { dias: "Sábado", horas: "9:30 a 15:00" },
    { dias: "Domingo", horas: "Cerrado" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.8", cantidad: 33, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Puntos del proceso. "avance" es cuánto de la pista se pinta, de 0 a 100. */
const PUNTOS = [
  { nombre: "Me acabo de lesionar", avance: 8 },
  { nombre: "Ya puedo apoyar", avance: 36 },
  { nombre: "Me falta fuerza", avance: 63 },
  { nombre: "Quiero volver a jugar", avance: 88 },
];

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Esguinces", descripcion: "Tobillo, rodilla y muñeca, desde que baja la inflamación." },
  { nombre: "Lesiones deportivas", descripcion: "Molestias por correr, por el futbol o por sobrecarga." },
  { nombre: "Hombro y codo", descripcion: "Movimiento y fuerza después de una lesión o de una cirugía." },
  { nombre: "Cuello", descripcion: "Dolor en cervicales que sube a la cabeza o baja al brazo." },
  { nombre: "Parálisis facial", descripcion: "Ejercicios para recuperar el movimiento de la cara." },
  { nombre: "Seguimiento", descripcion: "Revisamos tu avance en cada sesión y ajustamos los ejercicios." },
];
