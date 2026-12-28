/* ============================================================
   DATOS DEL HOSPITAL: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, servicios y horario.
   ============================================================ */

const NEGOCIO = {
  nombre: "Hospital Veterinario Alfa",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del hospital antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Hospital Veterinario Alfa. Vi su página y quiero pedir una cita.\n\nMascota (nombre y tipo): \nServicio: \nDías que me quedan bien: \nMi nombre: ",

  // Teléfono publicado en Google Maps. Lo usa el aviso de urgencias.
  telefono: "81 3570 6055",

  // Dirección publicada en Google Maps.
  direccion: "José María Morelos y Pavón 208",
  zona: "Apodaca Centro, 66600 Apodaca, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Hospital%20Veterinario%20Alfa%2C%20Jos%C3%A9%20Mar%C3%ADa%20Morelos%20y%20Pav%C3%B3n%20208%2C%20Apodaca%20Centro%2C%20Apodaca",

  // Horario de ejemplo.
  horario: [
    ["Lunes a viernes", "9:00 a 19:00"],
    ["Sábado", "9:00 a 14:00"],
    ["Domingo", "Cerrado"],
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.2", cantidad: 456, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Servicios de ejemplo. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Consulta general", descripcion: "Revisión completa y plan de cuidados para casa." },
  { nombre: "Vacunas", descripcion: "Aplicación y registro en su cartilla." },
  { nombre: "Desparasitación", descripcion: "Según su peso y su edad." },
  { nombre: "Cirugía", descripcion: "Valoración previa e indicaciones para después." },
  { nombre: "Estudios", descripcion: "Análisis de sangre y otras pruebas cuando hacen falta." },
  { nombre: "Hospitalización", descripcion: "Para mascotas que necesitan quedarse en observación." },
];
