/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Podóloga Silvia Mar GarSa",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Silvia. Vi su página y quiero pedir una cita.\n\nDónde me molesta: \nServicio que busco: \nTengo diabetes (sí o no): \nDías y horas que me quedan bien: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 1824 3147",
  direccion: "Antonio I. Villarreal 1416",
  zona: "Madero, 64560 Monterrey, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=POD%C3%93LOGA%20Silvia%20Mar%20GarSa%2C%20Antonio%20I.%20Villarreal%201416%2C%20Madero%2C%2064560%20Monterrey%2C%20N.L.",
  horario: [
    { dias: "Lunes a viernes", horas: "10:00 a 18:00" },
    { dias: "Sábado", horas: "8:00 a 15:00" },
    { dias: "Domingo", horas: "Cerrado" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.9", cantidad: 61, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Uñas encarnadas", descripcion: "Se libera el borde y se cuida la piel." },
  { nombre: "Hongos", descripcion: "Valoración y tratamiento de la uña." },
  { nombre: "Plantillas", descripcion: "Según cómo pisas y qué te molesta." },
  { nombre: "Callos y durezas", descripcion: "Retiro y recomendaciones de calzado." },
  { nombre: "Pedicure clínico", descripcion: "Corte, limpieza e hidratación." },
  { nombre: "Gelish", descripcion: "Para uñas sanas, al terminar tu cuidado." },
];

/* Zonas de la huella, en este orden: dedos, planta, arco y talón. */
const ZONAS = [
  { nombre: "Dedos y uñas", texto: "Uña encarnada, hongos o roce del zapato. Si está caliente o supura, no la cortes en casa." },
  { nombre: "Planta", texto: "Callos y ardor al estar de pie. Muchas veces el peso cae de más en ese punto." },
  { nombre: "Arco", texto: "Cansancio o tensión al caminar. Se revisa cómo pisas y si te ayudaría una plantilla." },
  { nombre: "Talón", texto: "Grietas, resequedad o dolor en los primeros pasos del día." },
];
