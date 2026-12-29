/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Elite Eventos Gold",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Elite Eventos Gold. Vi su página y quiero preguntar por una fecha.\n\nTipo de evento: \nFecha que busco: \nInvitados: \nDía y hora en que puedo visitarlos: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 3587 7698",
  direccion: "Av. Chapultepec 700",
  zona: "Central de Abastos, 67140 Guadalupe, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Elite%20Eventos%20Gold%2C%20Av.%20Chapultepec%20700%2C%20Central%20de%20Abastos%2C%2067140%20Guadalupe%2C%20N.L.",
  horario: [
    { dias: "Lunes a sábado", horas: "11:00 a 19:00" },
    { dias: "Domingo", horas: "13:00 a 17:00" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.7", cantidad: 293, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Eventos que se pueden elegir. "dibujo" es lo que aparece en la charola. */
const EVENTOS = [
  { nombre: "Boda", dibujo: "anillos" },
  { nombre: "XV años", dibujo: "corona" },
  { nombre: "Cumpleaños", dibujo: "pastel" },
  { nombre: "Empresa", dibujo: "copas" },
];

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Coordinadora", descripcion: "Lleva los tiempos de la entrada, las fotos, la cena y el baile." },
  { nombre: "Meseros", descripcion: "Atienden tus mesas durante todo el evento." },
  { nombre: "Comida", descripcion: "Eliges el menú y nos dices si alguien no come algo." },
  { nombre: "Pista y música", descripcion: "Pregunta por el DJ y por el acomodo de la pista." },
];
