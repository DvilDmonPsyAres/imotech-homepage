/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Veterinaria San Carlos",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Veterinaria San Carlos. Vi su página y quiero pedir una cita.\n\nMascota (nombre y tipo): \nServicio: \nDías y horas que me quedan bien: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 3554 7420",
  direccion: "Hda. San Andrés 541",
  zona: "Hacienda Santa Lucía 1er. Sector, 67267 Juárez, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Veterinaria%20San%20Carlos%2C%20Hda.%20San%20Andr%C3%A9s%20541%2C%20Hacienda%20Santa%20Luc%C3%ADa%201er.%20Sector%2C%2067267%20Ju%C3%A1rez%2C%20N.L.",
  horario: [
    { dias: "Lunes a viernes", horas: "9:00 a 21:00" },
    { dias: "Sábado", horas: "9:00 a 19:00" },
    { dias: "Domingo", horas: "10:00 a 14:00" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.5", cantidad: 154, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Consulta", descripcion: "Revisamos a tu mascota y te explicamos qué encontramos." },
  { nombre: "Vacunas", descripcion: "Las que le tocan por edad, con su cartilla al día." },
  { nombre: "Desparasitación", descripcion: "Interna y externa, según su peso." },
  { nombre: "Curaciones", descripcion: "Heridas, vendajes y seguimiento." },
  { nombre: "Cirugía", descripcion: "Con valoración previa y fecha acordada." },
  { nombre: "Urgencias", descripcion: "Llama antes de salir para que te esperemos." },
];
