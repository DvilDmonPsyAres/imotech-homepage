/* ============================================================
   DATOS DE LA ESCUELA: este es el único archivo que necesitas
   editar para cambiar WhatsApp, teléfono, horario y niveles.
   ============================================================ */

const NEGOCIO = {
  nombre: "Instituto Vista Hermosa de Saltillo",
  corto: "Instituto Vista Hermosa",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el de la escuela antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que la familia encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Instituto Vista Hermosa. Vi su página y quiero informes.\n\nNivel: \nGrado o edad: \nCiclo escolar: \nDía y hora para visitar la escuela: \nMi nombre: ",

  // Teléfono y dirección publicados por la escuela en Facebook; horario, en Google Maps.
  telefono: "844 430 3791",
  direccion: "Avenida Central 589, Vista Hermosa",
  zona: "25010 Saltillo, Coahuila",
  mapa: "https://www.google.com/maps/search/?api=1&query=Instituto%20Vistahermosa%20De%20Saltillo%2C%20A.C.%2C%20Av.%20Central%2C%20Vista%20Hermosa%2C%20Saltillo%2C%20Coah.",
  dias: "Lunes a viernes",
  horas: "7:00 a. m. a 2:00 p. m.",

  // Muestra los avisos de demostración. Cámbialo a false con los datos reales.
  datosDeEjemplo: true,
};

/* Niveles, del primero al último. "ofrece" es lo que publica la escuela; "pregunta" es de ejemplo. */
const NIVELES = [
  { nombre: "Maternal", ofrece: "El primer paso, antes de preescolar.", pregunta: "Edad mínima y horario de salida." },
  { nombre: "Preescolar", ofrece: "Sistema bilingüe, con materiales en español e inglés.", pregunta: "Grado que le toca y horario extendido." },
  { nombre: "Primaria", ofrece: "Sistema bilingüe, con materiales en español e inglés.", pregunta: "Lugares por grado y horario extendido." },
  { nombre: "Secundaria", ofrece: "Para seguir en la misma escuela después de primaria.", pregunta: "Papeles para inscribirse." },
  { nombre: "Preparatoria", ofrece: "También en modalidad sabática.", pregunta: "Días de clase y requisitos." },
];

/* Nivel con el que abre la página (0 es el primero). */
const NIVEL_INICIAL = 2;
