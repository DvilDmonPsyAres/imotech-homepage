/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "White Spa y Salón",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, White Spa y Salón. Vi su página y quiero pedir una cita.\n\nServicio: \nDías y horas que me quedan bien: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 1520 0156",
  direccion: "Lago Rodeo 100",
  zona: "Entre Lago Viesca y Av. Rómulo Garza, Col. del Lago, 66477 San Nicolás de los Garza, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=White%20Spa%20y%20Salon%2C%20Lago%20Rodeo%20100%2C%20Entre%20Lago%20Viesca%20y%20Av.%20R%C3%B3mulo%20Garza%2C%20Col.%20del%20Lago%2C%2066477%20San%20Nicol%C3%A1s%20de%20los%20Garza%2C%20N.L.",
  horario: [
    { dias: "Lunes a sábado", horas: "10:00 a 20:00" },
    { dias: "Domingo", horas: "Cerrado" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.6", cantidad: 154, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Uñas", descripcion: "Manicure, gelish y diseños. Manda la foto de lo que te gustó." },
  { nombre: "Pedicure", descripcion: "Cuidado de pies y esmaltado." },
  { nombre: "Cejas", descripcion: "Diseño y depilación según tu rostro." },
  { nombre: "Microblading", descripcion: "Primero una valoración para elegir forma y tono." },
  { nombre: "Pestañas", descripcion: "Rizado o extensiones, del largo que prefieras." },
];

/* Tonos del muestrario, de izquierda a derecha. Usa colores que contrasten con el blanco. */
const TONOS = [
  { nombre: "nude rosado", color: "#d39a8e" },
  { nombre: "coral", color: "#f0604d" },
  { nombre: "rojo clásico", color: "#b8173f" },
  { nombre: "vino", color: "#6a1230" },
  { nombre: "lila", color: "#a78bd0" },
  { nombre: "azul noche", color: "#263a75" },
  { nombre: "verde salvia", color: "#7d9a7e" },
];
