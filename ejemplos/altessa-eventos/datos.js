/* ============================================================
   DATOS DEL SALÓN: este es el único archivo que necesitas editar
   para cambiar el WhatsApp, teléfono, paquetes y horario de visitas.
   ============================================================ */

const NEGOCIO = {
  nombre: "Altessa Eventos",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del salón antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Altessa Eventos. Vi su página y quiero agendar una visita para conocer el salón.\n\nTipo de evento: \nFecha del evento: \nNúmero de invitados: \nDías en que puedo ir: \nMi nombre: ",

  // Teléfono publicado en Google Maps.
  telefono: "81 2910 1020",

  // Dirección publicada en Google Maps.
  direccion: "Paseo 727, Nivel 3",
  zona: "Av. Raúl Salinas Lozano 1101, Valle Nord, 66055 General Escobedo, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Altessa%20Eventos%2C%20Paseo%20727%2C%20Av.%20Ra%C3%BAl%20Salinas%20Lozano%201101%2C%20Valle%20Nord%2C%2066055%20General%20Escobedo%2C%20N.L.",

  // Horario de visitas, de ejemplo.
  horario: [
    ["Lunes a viernes", "11:00 a 19:00"],
    ["Sábado", "10:00 a 14:00"],
    ["Domingo", "Sin visitas"],
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.9", cantidad: 208, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Paquetes de ejemplo. Cada línea dice qué es y en qué paquetes viene:
   true = incluido, false = no incluido, en el mismo orden que "nombres". */
const PAQUETES = {
  nombres: ["Salón", "Banquete", "Completo"],
  incluye: [
    ["Montaje de mesas y sillas", true, true, true],
    ["Pista de baile", true, true, true],
    ["Coordinación el día del evento", true, true, true],
    ["Comida y servicio a la mesa", false, true, true],
    ["Centros de mesa", false, true, true],
    ["Música", false, false, true],
    ["Mesa de postres", false, false, true],
  ],
};
