/* ============================================================
   DATOS DEL SALÓN: este es el único archivo que necesitas
   editar para cambiar WhatsApp, paquetes, dirección y horario.
   ============================================================ */

const NEGOCIO = {
  nombre: "HK Eventos",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del salón antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, HK Eventos. Vi su página y quiero preguntar por mi evento.\n\nTipo de evento: \nFecha: \nNúmero de invitados: \nPaquete que me interesa: \n¿Quiero ir a una degustación? (sí o no): \nMi nombre: ",

  // Teléfono publicado en Google Maps.
  telefono: "81 2372 7484",

  // Dirección publicada en Google Maps.
  direccion: "Av. Miguel Alemán 5054",
  zona: "Multiplaza Lindavista, 67130 Guadalupe, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=HK%20Eventos%2C%20Av.%20Miguel%20Alem%C3%A1n%205054%2C%20Multiplaza%20Lindavista%2C%20Guadalupe%2C%20N.L.",

  // Horario de ejemplo para conocer el salón: [días, horas].
  horario: [
    ["Lunes a viernes", "11:00 a 19:00"],
    ["Sábado", "10:00 a 14:00"],
    ["Domingo", "Cerrado"],
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.5", cantidad: 191, fecha: "diciembre de 2026" },

  // Muestra los avisos de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Paquetes de ejemplo. En "incluye", cada true o false corresponde a un paquete, en el mismo orden. */
const PAQUETES = {
  nombres: ["Salón", "Banquete", "Completo"],
  incluye: [
    ["Salón, mesas y sillas", true, true, true],
    ["Mantelería", true, true, true],
    ["Comida y bebidas", false, true, true],
    ["Degustación antes del evento", false, true, true],
    ["Decoración con globos", false, false, true],
    ["Mesa de dulces", false, false, true],
    ["Música", false, false, true],
  ],
};
