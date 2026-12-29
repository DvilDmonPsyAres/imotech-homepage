/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "MAKAR Automotriz",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, MAKAR Automotriz. Vi su página y quiero una cotización. Les mando fotos del golpe en este chat.\n\nMarca, modelo y año: \nColor: \nDónde es el golpe: \nDía en que puedo llevarlo: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 1113 9548",
  direccion: "José María Arteaga 1642 Ote.",
  zona: "Centro, 64000 Monterrey, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=MAKAR%20Automotriz%20Enderezado%20y%20Pintura%2C%20Jos%C3%A9%20Mar%C3%ADa%20Arteaga%201642%20Ote.%2C%20Centro%2C%2064000%20Monterrey%2C%20N.L.",
  horario: [
    { dias: "Lunes a viernes", horas: "9:00 a 18:00" },
    { dias: "Sábado", horas: "9:00 a 13:00" },
    { dias: "Domingo", horas: "Cerrado" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.9", cantidad: 138, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Etapas que se ven en el visor. "dibujo" es el estado del auto. */
const FOTOS = [
  { nombre: "Llegada", dibujo: "golpe", texto: "Revisamos el golpe y acordamos el trabajo." },
  { nombre: "Enderezado", dibujo: "lamina", texto: "La lámina vuelve a su forma." },
  { nombre: "Preparación", dibujo: "fondo", texto: "Se cubre lo que no se pinta y se aplica el fondo." },
  { nombre: "Pintura", dibujo: "pintura", texto: "El color se iguala y se pule." },
];

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Enderezado", descripcion: "Puertas, salpicaderas, cofre y cajuela." },
  { nombre: "Pintura", descripcion: "Por pieza o auto completo, igualando tu color." },
  { nombre: "Defensas", descripcion: "Reparamos grietas y raspones, o te decimos si conviene cambiarla." },
];
