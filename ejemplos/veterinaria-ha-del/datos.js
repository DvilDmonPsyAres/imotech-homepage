/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Veterinaria Ha-Del",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Veterinaria Ha-Del. Vi su página y quiero pedir una cita.\n\nMascota (nombre, raza y tamaño): \nConsulta, baño o corte: \nDías y horas que me quedan bien: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 2674 8845",
  direccion: "Av. del Río 1102",
  zona: "Col. Villa Anzures, 67258 Juárez, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Veterinaria%20Ha-Del%2C%20Av.%20del%20R%C3%ADo%201102%2C%20Col.%20Villa%20Anzures%2C%2067258%20Ju%C3%A1rez%2C%20N.L.",
  horario: [
    { dias: "Lunes a sábado", horas: "9:00 a 19:00" },
    { dias: "Domingo", horas: "9:00 a 12:00" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.8", cantidad: 126, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Servicios. Agrega, quita o cambia líneas dentro de cada lista. */
const SERVICIOS = {
  consulta: [
    { nombre: "Consulta general", descripcion: "Revisión y explicación de lo que tiene, sin prisas." },
    { nombre: "Vacunas", descripcion: "Las que le tocan por edad, anotadas en su cartilla." },
    { nombre: "Desparasitación", descripcion: "Interna y externa, según su peso." },
  ],
  estetica: [
    { nombre: "Baño", descripcion: "Con secado y cepillado." },
    { nombre: "Corte de pelo", descripcion: "Según su raza o la foto que nos mandes." },
    { nombre: "Uñas y oídos", descripcion: "Recorte y limpieza." },
  ],
};
