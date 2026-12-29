/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Proyecto Dental",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Proyecto Dental. Vi su página y quiero pedir una cita.\n\nMi proyecto: \nEs mi primera visita: \nDías y horas que me quedan bien: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 2136 3008",
  direccion: "Pedro Garza Ochoa 107",
  zona: "Centro, 67250 Juárez, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Proyecto%20Dental%2C%20Pedro%20Garza%20Ochoa%20107%2C%20Centro%2C%2067250%20Ju%C3%A1rez%2C%20N.L.",
  horario: [
    { dias: "Lunes a sábado", horas: "9:00 a 18:00" },
    { dias: "Domingo", horas: "Cerrado" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.4", cantidad: 34, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Proyectos que se pueden elegir. "dibujo" es el detalle que se traza en el plano. */
const PROYECTOS = [
  { nombre: "Brackets", dibujo: "brackets", texto: "Medimos cómo están tus dientes hoy y te mostramos hacia dónde se van a mover." },
  { nombre: "Corona", dibujo: "corona", texto: "Cubre un diente débil para que recupere su forma. Tomamos la medida del tuyo." },
  { nombre: "Endodoncia", dibujo: "raiz", texto: "Se limpia el nervio dañado por dentro para conservar el diente." },
  { nombre: "Limpieza", dibujo: "limpieza", texto: "Quitamos el sarro de la línea de la encía, donde el cepillo casi no llega." },
];

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Ortodoncia", descripcion: "Brackets, ajustes y cómo cepillarte mientras los usas." },
  { nombre: "Limpieza dental", descripcion: "Retiro de sarro y revisión de encías." },
  { nombre: "Resinas", descripcion: "Reparación de caries con material del color del diente." },
  { nombre: "Endodoncia", descripcion: "Tratamiento del nervio para conservar la pieza." },
  { nombre: "Coronas", descripcion: "Hechas a la medida del diente que hay que proteger." },
];
