/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Altum Eventos",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Altum Eventos. Vi su página y quiero preguntar por una fecha.\n\nTipo de evento: \nFecha: \nNúmero de invitados: \nQuiero visitar el salón el día: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 1957 5777",
  direccion: "Carr. a Colombia 1004",
  zona: "Los Altos, 66052 Gral. Escobedo, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Altum%20Eventos%2C%20Carr.%20a%20Colombia%201004%2C%20Los%20Altos%2C%2066052%20Gral.%20Escobedo%2C%20N.L.",
  horario: [
    { dias: "Lunes a sábado", horas: "10:30 a 19:30" },
    { dias: "Domingo", horas: "10:30 a 18:00" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.5", cantidad: 750, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "El salón", descripcion: "Cuántas personas caben sentadas y cómo quedan las mesas y la pista." },
  { nombre: "La comida", descripcion: "Menús para adultos y niños, y si puedes probarlos antes." },
  { nombre: "Estacionamiento", descripcion: "Cuántos lugares hay y por dónde entran tus invitados." },
  { nombre: "Coordinación", descripcion: "Quién te acompaña desde el contrato hasta la última canción." },
];

/* Tipos de evento y color de la luz del salón. Usa colores claros. */
const EVENTOS = [
  { nombre: "XV años", luz: "#ff9ec4" },
  { nombre: "Boda", luz: "#ffe2a6" },
  { nombre: "Cumpleaños", luz: "#8fe0ff" },
  { nombre: "Empresa", luz: "#b9f0c4" },
];
