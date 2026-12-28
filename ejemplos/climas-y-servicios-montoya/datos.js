/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Climas y Servicios Montoya",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Climas y Servicios Montoya. Vi su página y quiero pedir una visita.\n\nEquipo (minisplit, refrigerador, lavadora u otro): \nMarca, si la sé: \nQué le pasa: \nColonia y municipio: \nDía que me queda bien: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 1380 1889",
  direccion: "La Paloma 210A",
  zona: "Roble San Nicolás, 66414 San Nicolás de los Garza, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Climas%20y%20Servicios%20MONTOYA%2C%20La%20Paloma%20210A%2C%20Roble%20San%20Nicol%C3%A1s%2C%2066414%20San%20Nicol%C3%A1s%20de%20los%20Garza%2C%20N.L.",
  horario: [
    { dias: "Lunes a viernes", horas: "9:00 a 18:00" },
    { dias: "Sábado y domingo", horas: "Cerrado" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.3", cantidad: 77, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Minisplits", descripcion: "No enfría, gotea, hace ruido o no enciende." },
  { nombre: "Mantenimiento", descripcion: "Limpieza del equipo antes de la temporada de calor." },
  { nombre: "Instalación", descripcion: "Colocación y prueba de tu equipo nuevo." },
  { nombre: "Refrigeradores", descripcion: "No enfría, hace escarcha o no deja de trabajar." },
  { nombre: "Lavadoras y secadoras", descripcion: "No giran, no desaguan o no calientan." },
  { nombre: "Otros equipos", descripcion: "Mándanos una foto y te decimos si lo reparamos." },
];
