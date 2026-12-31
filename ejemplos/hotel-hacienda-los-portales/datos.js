/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horas y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Hotel Hacienda Los Portales",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del hotel antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el huésped encuentra ya escrito. \n es un salto de línea.
  // {interes} se llena con el arco donde se detiene.
  mensaje: "Hola, Hotel Hacienda Los Portales. Vi su página y quiero visitar Parras.\n\nLlegada: \nSalida: \nPersonas: \nMe interesa: {interes}\nMi nombre: ",

  // Teléfono, dirección y hora de salida publicados en Google Maps.
  telefono: "842 422 6304",
  direccion: "Bernardo Reyes 137",
  zona: "Carlos G. Madero, 27980 Parras de la Fuente, Coahuila",
  mapa: "https://www.google.com/maps/search/?api=1&query=Hacienda%20Los%20Portales%2C%20Bernardo%20Reyes%20137%2C%20Parras%20de%20la%20Fuente%2C%20Coahuila",
  horas: [
    { que: "Hora de salida", hora: "12:00 p.m." },
    { que: "Hora de entrada", hora: "Confírmala al escribir" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.3", cantidad: 441, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración.
  demostracion: true,
};

/* Paradas del corredor. "vista" elige el dibujo; "interes" se escribe en el mensaje. */
const PARADAS = [
  { vista: "vinedo", nombre: "Los viñedos de Parras", interes: "conocer los viñedos de Parras" },
  { vista: "alberca", nombre: "La alberca", interes: "la alberca" },
  { vista: "comedor", nombre: "El restaurante", interes: "el restaurante" },
  { vista: "cuarto", nombre: "Tu habitación", interes: "la habitación" },
];

/* Servicios de ejemplo, según un directorio de viajes. */
const SERVICIOS = ["Alberca", "Restaurante", "Estacionamiento", "Internet", "Aire acondicionado"];
