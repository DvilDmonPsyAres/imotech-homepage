/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Veterinaria Vista Hermosa",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Veterinaria Vista Hermosa. Vi su página y quiero pedir una cita.\n\nMascota (nombre, raza y tamaño): \nServicio: estética\nCómo lo quiero: \nDías y horas que me quedan bien: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 8346 2115",
  direccion: "Av. Simón Bolívar 2103",
  zona: "Mitras Centro, 64460 Monterrey, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Veterinaria%20Vista%20Hermosa%2C%20Av.%20Sim%C3%B3n%20Bol%C3%ADvar%202103%2C%20Mitras%20Centro%2C%2064460%20Monterrey%2C%20N.L.",
  horario: [
    { dias: "Lunes a viernes", horas: "7:00 a 21:00" },
    { dias: "Sábado", horas: "8:00 a 16:00" },
    { dias: "Domingo", horas: "Cerrado" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.5", cantidad: 191, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Cortes que se pueden elegir. "dibujo" es el estilo del perro. */
const CORTES = [
  { nombre: "Esponjado", dibujo: "esponjado" },
  { nombre: "Cortito", dibujo: "corto" },
  { nombre: "Con copete", dibujo: "copete" },
  { nombre: "Con moño", dibujo: "mono" },
];

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Estética", descripcion: "Baño, corte, uñas y oídos. Si vemos algo raro en su piel, te avisamos." },
  { nombre: "Vacunas", descripcion: "Revisamos su cartilla y te decimos cuál le toca." },
  { nombre: "Consulta", descripcion: "Cuando no come, cojea o algo no te parece normal." },
  { nombre: "Desparasitación", descripcion: "Según su peso y su edad." },
  { nombre: "Seguimiento", descripcion: "Te decimos cómo cuidarlo en casa después de la consulta." },
];
