/* ============================================================
   DATOS DEL SALÓN: este es el único archivo que necesitas editar
   para cambiar el WhatsApp, teléfono, lo que ofreces y el horario.
   ============================================================ */

const NEGOCIO = {
  nombre: "Nueva Imagen Eventos",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del salón antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Nueva Imagen Eventos. Vi su página y quiero preguntar por una fecha.\n\nTipo de evento: \nFecha: \nNúmero de invitados: \nMi nombre: ",

  // Teléfono y dirección publicados en Google Maps.
  telefono: "81 2676 9851",
  direccion: "2a. Avenida 405",
  zona: "Hacienda de Santo Domingo, 66449 San Nicolás de los Garza, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Nueva%20Imagen%20Eventos%2C%202a.%20Avenida%20405%2C%20Hacienda%20de%20Santo%20Domingo%2C%2066449%20San%20Nicol%C3%A1s%20de%20los%20Garza%2C%20N.L.",

  // Horario de visitas de ejemplo. Cámbialo por el real.
  horario: [
    ["Lunes a viernes", "11:00 a 19:00"],
    ["Sábado", "10:00 a 14:00"],
    ["Domingo", "Cerrado"],
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.5", cantidad: 232, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Lo que puede incluir la fiesta, en el orden en que ocurre. De ejemplo: pon lo que ofreces. */
const MOMENTOS = [
  { nombre: "La recepción", incluye: "Mesas montadas, mantelería y centros de mesa para recibir a tus invitados." },
  { nombre: "El vals", incluye: "Pista, sonido e iluminación para la entrada y el primer baile." },
  { nombre: "La cena", incluye: "Banquete, refrescos, hielo y meseros." },
  { nombre: "La fiesta", incluye: "DJ, mesa para el pastel y mesa de dulces." },
];

/* Otras celebraciones, de ejemplo. */
const CELEBRACIONES = "Bodas, bautizos, graduaciones, cumpleaños y aniversarios.";
