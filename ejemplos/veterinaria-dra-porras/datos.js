/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Veterinaria Dra. Porras",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Dra. Porras. Vi su página y quiero pedir una cita.\n\nMi mascota es (especie y nombre): \nEdad aproximada: \nQué le pasa o qué necesita: \nDías y horas que me quedan bien: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 3675 1251",
  direccion: "Av. Concordia 150",
  zona: "Metroplex I, 66632 Apodaca, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Veterinaria%20Dra%20Porras%2C%20Av.%20Concordia%20150%2C%20Metroplex%20I%2C%2066632%20Apodaca%2C%20N.L.",
  horario: [
    { dias: "Lunes a miércoles", horas: "10:30 a 21:30" },
    { dias: "Jueves", horas: "11:00 a 15:00" },
    { dias: "Viernes", horas: "Pregunta por mensaje" },
    { dias: "Sábado", horas: "11:00 a 19:00" },
    { dias: "Domingo", horas: "12:00 a 18:30" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.8", cantidad: 162, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Consulta de exóticos", descripcion: "Revisión según la especie: peso, piel, pico, dientes o caparazón." },
  { nombre: "Alimentación y hábitat", descripcion: "Qué debe comer, cuánta luz necesita y cómo acomodar su espacio." },
  { nombre: "Dientes y uñas", descripcion: "Revisión y recorte para conejos, cuyos y otros roedores." },
  { nombre: "Primer chequeo", descripcion: "Para cuando acaba de llegar a casa y quieres empezar bien." },
];

/* Pacientes del caparazón, siete en total. "dibujo" es el nombre del dibujo en dibujos.js. */
const PACIENTES = [
  { nombre: "Conejos", dibujo: "conejo", consejo: "Tráelo en transportadora, con heno para el camino. No lo dejes en ayunas." },
  { nombre: "Tortugas", dibujo: "tortuga", consejo: "Tráela en una caja con ventilación y una toalla. Fuera del agua viaja mejor." },
  { nombre: "Aves", dibujo: "ave", consejo: "Cubre la jaula con una tela ligera y no limpies el fondo: ayuda a la revisión." },
  { nombre: "Iguanas y geckos", dibujo: "gecko", consejo: "Usa una caja con orificios y evita que pase frío en el trayecto." },
  { nombre: "Hurones", dibujo: "huron", consejo: "Trae su cartilla de vacunas y anota qué come." },
  { nombre: "Erizos", dibujo: "erizo", consejo: "Ponle una tela donde esconderse: llegará más tranquilo." },
  { nombre: "Cuyos y hámsters", dibujo: "cuyo", consejo: "Si vive con otro, trae a los dos. Juntos viajan más tranquilos." },
];
