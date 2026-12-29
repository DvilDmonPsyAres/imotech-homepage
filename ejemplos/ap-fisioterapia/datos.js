/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "AP Fisioterapia",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, AP Fisioterapia. Vi su página y quiero pedir una valoración.\n\nDónde me duele: \nCuánto aprieta (1 a 5): \nDesde cuándo: \nDías y horas que me quedan bien: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 1630 5973",
  direccion: "Manuel María del Llano 311",
  zona: "San Rafael, 67110 Guadalupe, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=AP%20Fisioterapia%2C%20Manuel%20Mar%C3%ADa%20del%20Llano%20311%2C%20San%20Rafael%2C%2067110%20Guadalupe%2C%20N.L.",
  horario: [
    { dias: "Lunes, miércoles y viernes", horas: "10:00 a 18:00" },
    { dias: "Martes y jueves", horas: "10:00 a 19:00" },
    { dias: "Sábado", horas: "10:00 a 14:00" },
    { dias: "Domingo", horas: "Cerrado" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "5.0", cantidad: 30, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Espalda baja", descripcion: "Dolor al levantarte, al cargar o al pasar mucho tiempo sentado." },
  { nombre: "Hombro", descripcion: "Cuando cuesta subir el brazo o dormir de ese lado." },
  { nombre: "Ciática", descripcion: "Dolor que baja de la cadera a la pierna." },
  { nombre: "Cuello y estrés", descripcion: "Contracturas por tensión, pantalla o mala postura." },
  { nombre: "Lesiones", descripcion: "Recuperación después de un golpe o de hacer ejercicio." },
];
