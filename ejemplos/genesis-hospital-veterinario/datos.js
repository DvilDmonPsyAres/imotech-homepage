/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Génesis Hospital Veterinario",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Génesis. Vi su página y quiero pedir una cita.\n\nMascota (nombre y tipo): \nEdad: \nServicio: \nDías y horas que me quedan bien: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 1073 8720",
  direccion: "Av. Diego Díaz de Berlanga 102 Sur",
  zona: "Jardines de Anáhuac, 66463 San Nicolás de los Garza, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Genesis%20Hospital%20Veterinario%2C%20Av.%20Diego%20D%C3%ADaz%20de%20Berlanga%20102%20Sur%2C%20Jardines%20de%20An%C3%A1huac%2C%2066463%20San%20Nicol%C3%A1s%20de%20los%20Garza%2C%20N.L.",
  horario: [
    { dias: "Lunes a viernes", horas: "9:00 a 22:00" },
    { dias: "Sábado", horas: "9:00 a 17:00" },
    { dias: "Domingo", horas: "10:00 a 19:00" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.7", cantidad: 314, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Edades que se pueden elegir, con un consejo de ejemplo. */
const EDADES = [
  { nombre: "Cachorro", dibujo: "cachorro", titulo: "Empieza por sus vacunas", texto: "Trae su cartilla o la abrimos contigo." },
  { nombre: "Adulto", dibujo: "adulto", titulo: "Una revisión al año", texto: "Peso, dientes, vacunas y desparasitación." },
  { nombre: "Con canas", dibujo: "canas", titulo: "Revisiones más seguidas", texto: "Cuéntanos si duerme más, cojea o cambió su apetito." },
];

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Consulta", descripcion: "Revisión completa y tiempo para tus preguntas." },
  { nombre: "Vacunación", descripcion: "Esquema según su edad, con su cartilla al día." },
  { nombre: "Hospitalización", descripcion: "Cuidado y vigilancia cuando no puede irse a casa." },
  { nombre: "Estética", descripcion: "Baño y corte. Dinos cómo lo quieres antes de empezar." },
  { nombre: "Cirugía", descripcion: "Te explicamos el procedimiento y los cuidados en casa." },
  { nombre: "Desparasitación", descripcion: "Interna y externa, según su peso." },
];
