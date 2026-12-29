/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Zavala Barber Shop",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Zavala Barber Shop. Vi su página y quiero saber cuándo hay lugar.\n\nQué me quiero hacer: \nDía y hora que me quedan bien: \nCuántos vamos: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 2264 0885",
  direccion: "Cruz de Malta 551",
  zona: "Hacienda Los Pinos, 66636 Apodaca, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Zavala%20Barber%20Shop%2C%20Cruz%20de%20Malta%20551%2C%20Hacienda%20Los%20Pinos%2C%2066636%20Apodaca%2C%20N.L.",
  horario: [
    { dias: "Lunes a sábado", horas: "10:00 a 21:00" },
    { dias: "Domingo", horas: "11:00 a 17:00" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.4", cantidad: 181, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Opciones del espejo. "dibujo" es el corte que se muestra. */
const CORTES = [
  { nombre: "Fade", dibujo: "fade" },
  { nombre: "Clásico", dibujo: "clasico" },
  { nombre: "Rizos", dibujo: "rizos" },
  { nombre: "Corte y barba", dibujo: "barba" },
];

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Corte", descripcion: "Dinos cómo lo usas o trae una foto." },
  { nombre: "Fade", descripcion: "Bajo, medio o alto, con el contorno marcado." },
  { nombre: "Barba", descripcion: "Perfilado y arreglo a tu medida." },
  { nombre: "Corte de niño", descripcion: "Con paciencia para los que no se quedan quietos." },
];
