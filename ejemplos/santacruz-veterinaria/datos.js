/* ============================================================
   DATOS DE LA VETERINARIA: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, servicios y horario.
   ============================================================ */

const NEGOCIO = {
  nombre: "Santacruz Veterinaria",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el de la veterinaria antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Santacruz Veterinaria. Vi su página y quiero pedir una cita.\n\nMascota (nombre y tipo): \nServicio: \nDías y horas que me quedan bien: \nMi nombre: ",

  // Teléfono publicado en Google Maps. Lo usa el aviso de urgencias.
  telefono: "81 1972 6656",

  // Dirección publicada en Google Maps.
  direccion: "Av. Benito Juárez 824",
  zona: "Privadas de Anáhuac, 66059 General Escobedo, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Santacruz%20Veterinaria%2C%20Av.%20Benito%20Ju%C3%A1rez%20824%2C%20General%20Escobedo",

  // Horario de ejemplo.
  horario: [
    ["Lunes a viernes", "9:00 a 19:00"],
    ["Sábado", "9:00 a 15:00"],
    ["Domingo", "Cerrado"],
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.3", cantidad: 869, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Servicios, en dos grupos. Agrega o quita líneas dentro de cada uno. */
const SERVICIOS = [
  {
    grupo: "Consulta",
    lista: [
      { nombre: "Consulta general", descripcion: "Revisión de pies a cabeza y peso." },
      { nombre: "Vacunas", descripcion: "Aplicación y registro en su cartilla." },
      { nombre: "Desparasitación", descripcion: "Dosis según su peso." },
    ],
  },
  {
    grupo: "Baño y estética",
    lista: [
      { nombre: "Baño y secado", descripcion: "Con shampoo suave y cepillado." },
      { nombre: "Corte de pelo", descripcion: "Con máquina o tijera, según su raza." },
      { nombre: "Corte de uñas", descripcion: "También sin baño." },
    ],
  },
];
