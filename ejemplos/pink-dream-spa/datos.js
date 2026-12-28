/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Pink & Dream Spa",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Pink & Dream Spa. Vi su página y quiero apartar una visita.\n\nVamos: \nMasaje, brunch o los dos: \nDías y horas que nos quedan bien: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 2327 5022",
  direccion: "Av. las Américas 230",
  zona: "Plaza Loreto, Contry, 67174 Guadalupe, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Pink%20%26%20Dream%20Spa%2C%20Av.%20las%20Am%C3%A9ricas%20230%2C%20Plaza%20Loreto%2C%20Contry%2C%2067174%20Guadalupe%2C%20N.L.",
  horario: [
    { dias: "Lunes a viernes", horas: "9:00 a 20:00" },
    { dias: "Sábado", horas: "9:00 a 18:00" },
    { dias: "Domingo", horas: "9:00 a 17:00" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.9", cantidad: 582, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Masaje relajante", descripcion: "Presión suave para bajar el ritmo." },
  { nombre: "Masaje descontracturante", descripcion: "Para espalda, cuello y hombros cargados." },
  { nombre: "Masaje en pareja", descripcion: "Dos personas, al mismo tiempo." },
  { nombre: "Masaje y brunch", descripcion: "Los dos en una sola visita." },
  { nombre: "Festejos", descripcion: "Cumpleaños o despedidas en grupo pequeño." },
];

/* Opciones de personas. "tazas" va de 1 a 4. */
const PERSONAS = [
  { nombre: "Solo yo", tazas: 1, mensaje: "1 persona" },
  { nombre: "Somos dos", tazas: 2, mensaje: "2 personas" },
  { nombre: "En grupo", tazas: 4, mensaje: "en grupo (cuántas personas): " },
];
