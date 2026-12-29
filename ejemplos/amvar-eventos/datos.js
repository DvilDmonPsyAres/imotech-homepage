/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Amvar Eventos",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Amvar Eventos. Vi su página y quiero conocer el salón.\n\nTipo de evento: \nFecha que busco: \nInvitados: \nMomento que más me importa: \nDía y hora en que puedo visitarlos: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 1725 7413",
  direccion: "Av. Eloy Cavazos 994",
  zona: "Sol Residencial, 67277 Juárez, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Amvar%20Eventos%2C%20Av.%20Eloy%20Cavazos%20994%2C%20Sol%20Residencial%2C%2067277%20Ju%C3%A1rez%2C%20N.L.",
  horario: [
    { dias: "Lunes a viernes", horas: "9:00 a 20:00" },
    { dias: "Sábado y domingo", horas: "9:00 a 18:00" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.7", cantidad: 412, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Programa de ejemplo. Horas en formato de 24 horas. */
const MOMENTOS = [
  { nombre: "Recepción", hora: "19:00", texto: "Tus invitados llegan y encuentran su mesa." },
  { nombre: "Vals", hora: "20:30", texto: "La música y la pista están listas a tiempo." },
  { nombre: "Cena", hora: "21:30", texto: "Los meseros sirven la cena por mesas." },
  { nombre: "Baile", hora: "23:00", texto: "Ya no miras el reloj. Para eso estamos." },
];

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Coordinadora", descripcion: "Una persona al pendiente del programa, de principio a fin." },
  { nombre: "Meseros", descripcion: "Atienden las mesas durante el evento." },
  { nombre: "Cena", descripcion: "Elige el menú y dinos si alguien no come algo." },
  { nombre: "Salón arreglado", descripcion: "Mesas, colores y detalles según tu evento." },
];
