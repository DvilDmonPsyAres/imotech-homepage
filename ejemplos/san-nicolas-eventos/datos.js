/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "San Nicolás Eventos",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, San Nicolás Eventos. Vi su página y quiero preguntar por una fecha.\n\nTipo de evento: \nFecha: \nInvitados: \nQuiero banquete (sí o no): \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 8111 5425",
  direccion: "Ignacio Aldama 508",
  zona: "Centro, 66400 San Nicolás de los Garza, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=San%20Nicolas%20Eventos%2C%20Ignacio%20Aldama%20508%2C%20Centro%2C%2066400%20San%20Nicol%C3%A1s%20de%20los%20Garza%2C%20N.L.",
  horario: [
    { dias: "Visitas al salón", horas: "Con cita" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.5", cantidad: 340, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Salón", descripcion: "Mesas, sillas y espacio para bailar." },
  { nombre: "Banquete", descripcion: "Platillos servidos a la mesa." },
  { nombre: "Meseros", descripcion: "Atienden a tus invitados durante el evento." },
  { nombre: "Decoración", descripcion: "Colores y centros de mesa a tu gusto." },
  { nombre: "Estacionamiento", descripcion: "Pregunta cuántos lugares hay para tu fecha." },
];

/* Eventos. "papel" es la palabra que se escribe en el papel picado, de hasta 7 letras. */
const EVENTOS = [
  { nombre: "XV años", papel: "XV AÑOS" },
  { nombre: "Boda", papel: "BODA" },
  { nombre: "Bautizo", papel: "BAUTIZO" },
  { nombre: "Cumpleaños", papel: "FIESTA" },
  { nombre: "Posada", papel: "POSADA" },
];
