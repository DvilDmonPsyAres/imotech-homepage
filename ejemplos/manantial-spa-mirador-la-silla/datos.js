/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Manantial Spa Mirador La Silla",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Manantial Spa Mirador La Silla. Vi su página y quiero pedir una cita.\n\nServicio: \nPresión: \nZona a evitar o lesión: \nDías y horas que me quedan bien: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 4271 0203",
  direccion: "Av. Pablo Livas 2500, Plaza Mirador 2500",
  zona: "Mirador de La Silla, 67147 Guadalupe, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Manantial%20Spa%20Mirador%20La%20Silla%2C%20Av.%20Pablo%20Livas%202500%2C%20Plaza%20Mirador%202500%2C%20Mirador%20de%20La%20Silla%2C%2067147%20Guadalupe%2C%20N.L.",
  horario: [
    { dias: "Lunes a viernes", horas: "10:00 a 20:00" },
    { dias: "Sábado", horas: "10:00 a 18:00" },
    { dias: "Domingo", horas: "10:00 a 15:00" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.9", cantidad: 404, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Masaje relajante", descripcion: "Movimientos largos y suaves para bajar el ritmo." },
  { nombre: "Masaje descontracturante", descripcion: "Presión firme en espalda, cuello y hombros." },
  { nombre: "Piedras calientes", descripcion: "Calor que ayuda a soltar los músculos." },
  { nombre: "Aromaterapia", descripcion: "Aceites con el aroma que prefieras." },
  { nombre: "Masaje en pareja", descripcion: "Dos personas a la misma hora." },
  { nombre: "Facial", descripcion: "Limpieza e hidratación para tu piel." },
];

/* Presión del masaje. "ondas" es cuántas se ven en el agua y "grosor", qué tan marcadas. */
const PRESIONES = [
  { nombre: "Suave", ondas: 2, grosor: 3, texto: "Para descansar o si es tu primer masaje. Movimientos lentos, sin dolor." },
  { nombre: "Media", ondas: 4, grosor: 6, texto: "Relaja y trabaja la tensión del día a día sin llegar a molestar." },
  { nombre: "Firme", ondas: 6, grosor: 10, texto: "Para espalda y cuello cargados. Puede molestar un poco: tú dices hasta dónde." },
];
