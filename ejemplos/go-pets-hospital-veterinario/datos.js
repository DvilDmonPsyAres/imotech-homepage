/* ============================================================
   DATOS DEL HOSPITAL: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, servicios y horario.
   ============================================================ */

const NEGOCIO = {
  nombre: "Go Pets Hospital Veterinario",
  marca: "Go Pets",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del hospital antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Go Pets. Vi su página y quiero pedir una cita.\n\nMascota (nombre y tipo): \nServicio: \nDías y horas que me quedan bien: \nMi nombre: ",

  // Teléfono publicado en Google Maps. Lo usan los botones de urgencias.
  telefono: "81 3907 4220",

  // Dirección publicada en Google Maps.
  direccion: "Oaxaca 396",
  zona: "Nuevo Apodaca, 66600 Apodaca, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Go%20Pets%20Hospital%20Veterinario%2C%20Oaxaca%20396%2C%20Nuevo%20Apodaca%2C%2066600%20Apodaca%2C%20N.L.",

  // Horario publicado en Google Maps. La nota aparece debajo.
  horario: "Abierto las 24 horas",
  notaHorario: "Si vienes de madrugada o en día festivo, llama antes para avisar que vas en camino.",

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.6", cantidad: 222, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Servicios. "conCita" sale en la mitad de día; "siempre", en la mitad de noche.
   Agrega o quita líneas dentro de cada lista. */
const SERVICIOS = {
  conCita: [
    { nombre: "Consulta general", descripcion: "Revisión, peso y tiempo para tus preguntas." },
    { nombre: "Vacunas", descripcion: "Las que le tocan por edad, anotadas en su cartilla." },
    { nombre: "Desparasitación", descripcion: "Interna y externa, según su tamaño." },
    { nombre: "Cirugía", descripcion: "Primero una valoración; después se acuerda la fecha." },
  ],
  siempre: [
    { nombre: "Urgencias", descripcion: "Llama antes de salir para que sepamos que vienes." },
    { nombre: "Hospitalización", descripcion: "Para cuando tu mascota necesita quedarse." },
  ],
};
