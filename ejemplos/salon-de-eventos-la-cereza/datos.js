/* ============================================================
   DATOS DEL SALÓN: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, paquetes y horario.
   ============================================================ */

const NEGOCIO = {
  nombre: "Salón de Eventos La Cereza",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del salón antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Salón de Eventos La Cereza. Vi su página y quiero preguntar por una fecha.\n\nTipo de evento: \nFecha: \nNúmero de invitados: \nMi nombre: ",

  // Teléfono publicado en Google Maps.
  telefono: "81 1212 7554",

  // Dirección publicada en Google Maps.
  direccion: "Av. Cristina Larralde 6000",
  zona: "66460 San Nicolás de los Garza, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Sal%C3%B3n%20de%20Eventos%20La%20Cereza%2C%20Av.%20Cristina%20Larralde%206000%2C%20San%20Nicol%C3%A1s%20de%20los%20Garza",

  // Horario de ejemplo para visitar el salón.
  horario: [
    ["Lunes a viernes", "10:00 a 18:00"],
    ["Sábado", "10:00 a 14:00"],
    ["Domingo", "Cerrado"],
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.4", cantidad: 262, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Paquetes de ejemplo, del más sencillo al más completo.
   "suma" es la línea que explica qué trae del paquete anterior; déjala vacía si no aplica. */
const PAQUETES = [
  {
    nombre: "Solo el salón",
    suma: "",
    incluye: ["Mesas y sillas montadas", "Manteles", "Espacio para bailar"],
  },
  {
    nombre: "Salón y comida",
    suma: "Lo del salón, y además:",
    incluye: ["Menú que eliges antes del evento", "Platos, vasos y cubiertos"],
  },
  {
    nombre: "Salón, comida y meseros",
    suma: "Lo del salón y la comida, y además:",
    incluye: ["Meseros durante el evento", "Servicio de comida y bebida a las mesas"],
  },
];

/* Tipos de evento de ejemplo. */
const EVENTOS = ["Bodas", "XV años", "bautizos", "cumpleaños", "graduaciones", "posadas"];
