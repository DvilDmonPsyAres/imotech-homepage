/* ============================================================
   DATOS DE LA ESCUELA: este es el único archivo que necesitas
   editar para cambiar WhatsApp, teléfono, horario y textos.
   ============================================================ */

const NEGOCIO = {
  nombre: "Instituto Bilingüe Capellanía",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el de la escuela antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que la familia encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Instituto Capellanía. Vi su página y quiero informes.\n\nGrado o edad: \nCiclo escolar: \nIdioma que más nos interesa: \nDía y hora para visitar la escuela: \nMi nombre: ",

  // Publicados por la escuela en su página de Facebook (diciembre de 2026).
  telefono: "844 488 2292",
  direccion: "Morelos 900, Zona Centro",
  zona: "25900 Ramos Arizpe, Coahuila",
  mapa: "https://www.google.com/maps/search/?api=1&query=Instituto%20Capellan%C3%ADa%20de%20Ramos%20Arizpe%2C%20Jos%C3%A9%20Mar%C3%ADa%20Morelos%20900%2C%20Ramos%20Arizpe%2C%20Coah.",
  dias: "Lunes a viernes",
  horas: "7:30 a. m. a 2:30 p. m.",
  notaHorario: "Publicado en Google Maps.",

  // Dato público de Facebook. Actualízalo junto con la fecha.
  opinion: "En Facebook, 96% de quienes opinan nos recomienda (18 opiniones, diciembre de 2026).",

  // Muestra los avisos de demostración. Cámbialo a false con los datos reales.
  datosDeEjemplo: true,
};

/* Un gis por idioma. "palabras" sigue el orden: sol, pájaro, árbol, flor, casa, gato. */
const IDIOMAS = [
  { nombre: "Español", codigo: "es", gis: "#ffffff", palabras: ["el sol", "el pájaro", "el árbol", "la flor", "la casa", "el gato"] },
  { nombre: "Inglés", codigo: "en", gis: "#ffe27a", palabras: ["the sun", "the bird", "the tree", "the flower", "the house", "the cat"] },
  { nombre: "Alemán", codigo: "de", gis: "#ffb0c0", palabras: ["die Sonne", "der Vogel", "der Baum", "die Blume", "das Haus", "die Katze"] },
  { nombre: "Francés", codigo: "fr", gis: "#a9dcff", palabras: ["le soleil", "l’oiseau", "l’arbre", "la fleur", "la maison", "le chat"] },
];

/* Niveles que la escuela publica en su Instagram. Las frases son de ejemplo. */
const NIVELES = [
  { nombre: "PreK", texto: "Cuéntanos la edad y te decimos qué grupo le toca.", color: "#d9455f" },
  { nombre: "Kínder", texto: "Pregunta por la rutina del día y los idiomas del grado.", color: "#e0a21b" },
  { nombre: "Primaria", texto: "Dinos a qué grado entra y si viene de otra escuela.", color: "#2c8a68" },
  { nombre: "Secundaria", texto: "Pregunta por horarios, idiomas y lugares disponibles.", color: "#2f73b8" },
];
