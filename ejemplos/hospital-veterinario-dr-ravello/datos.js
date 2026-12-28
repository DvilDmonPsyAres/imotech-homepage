/* ============================================================
   DATOS DEL HOSPITAL: este es el único archivo que necesitas
   editar para cambiar WhatsApp, teléfono, servicios y horario.
   ============================================================ */

const NEGOCIO = {
  nombre: "Hospital Veterinario Dr. Ravello",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del hospital antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Hospital Veterinario Dr. Ravello. Vi su página y quiero pedir una cita.\n\nMascota (nombre y tipo): \nServicio: \nDías que me quedan bien: \nMi nombre: ",

  // Teléfono publicado en Google Maps. Lo usa el aviso de urgencias.
  telefono: "81 2475 8625",

  // Dirección publicada en Google Maps.
  direccion: "Av. Eloy Cavazos 2226",
  zona: "Granjitas de La Silla, 67170 Guadalupe, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Hospital%20Veterinario%20Dr.%20Ravello%2C%20Av.%20Eloy%20Cavazos%202226%2C%20Guadalupe%2C%20N.L.",

  // Horario de ejemplo: [días, horas].
  horario: [
    ["Lunes a viernes", "9:00 a 19:00"],
    ["Sábado", "9:00 a 14:00"],
    ["Domingo", "Cerrado"],
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.6", cantidad: 214, fecha: "diciembre de 2026" },

  // Muestra los avisos de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Servicios de ejemplo. "claro" es la explicación en palabras sencillas. */
const SERVICIOS = [
  { nombre: "Consulta general", claro: "Revisamos a tu mascota de la nariz a la cola y te decimos qué vimos." },
  { nombre: "Vacunas", claro: "Le aplicamos la que le toca por su edad y la anotamos en su cartilla." },
  { nombre: "Radiografía", claro: "Una imagen de sus huesos y órganos, como la de arriba. Te la explicamos parte por parte." },
  { nombre: "Análisis de sangre", claro: "Una muestra pequeña que ayuda a ver cómo trabajan sus órganos." },
  { nombre: "Cirugía programada", claro: "Antes de la fecha te decimos cómo se prepara y cómo se cuida en casa." },
  { nombre: "Limpieza dental", claro: "Quitamos el sarro, esa capa dura que el cepillo ya no puede quitar." },
];

/* Notas a mano sobre la radiografía. Son didácticas, no un diagnóstico. */
const NOTAS = [
  { texto: "aquí se pone el chip", x: 372, y: 82, giro: -3, flecha: "M470 100C482 134 478 166 466 206", punta: "M449 190L465 211L484 196" },
  { texto: "cadera", x: 700, y: 128, giro: -4, flecha: "M752 144C772 190 778 230 772 290", punta: "M755 274L771 296L790 278" },
  { texto: "aquí va la cena", x: 580, y: 634, giro: -3, ancla: "middle", clase: "principal", flecha: "M590 592C622 556 640 500 640 442", punta: "M620 460L641 436L659 462" },
  { texto: "es su muñeca", x: 56, y: 520, giro: -5, clase: "principal", flecha: "M190 542C240 592 310 606 374 598", punta: "M354 580L380 597L358 616" },
];
