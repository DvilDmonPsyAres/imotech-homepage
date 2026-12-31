/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, el catálogo y los precios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Cocinas y Closets Monterrey",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",
  moneda: "MX$",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 1254 5451",
  direccion: "Francisco Fernández Treviño 247-6",
  zona: "Leones, 64600 Monterrey, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Cocinas%20y%20Closets%20Monterrey%2C%20Francisco%20Fern%C3%A1ndez%20Trevi%C3%B1o%20247-6%2C%20Leones%2C%2064600%20Monterrey%2C%20N.L.",
  horario: [
    { dias: "Lunes a viernes", horas: "10:00 a 18:00" },
    { dias: "Sábado", horas: "10:00 a 14:00" },
    { dias: "Domingo", horas: "Cerrado" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.9", cantidad: 51, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con catálogo y precios de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

// Mensaje de WhatsApp: saludo, lo elegido con su total y estas preguntas para completar.
const PEDIDO = {
  saludo: "Hola, Cocinas y Closets Monterrey. Armé esto en su página y quiero cotizarlo:",
  saludoVacio: "Hola, Cocinas y Closets Monterrey. Vi su página y quiero cotizar un proyecto.",
  preguntas: ["Colonia", "Medidas aproximadas de mi pared", "Día en que pueden venir a medir", "Mi nombre"],
};

/* Catálogo. Agrega, quita o cambia líneas. "max" es cuántos se pueden pedir (sin "max", uno).
   "grupo" es la sección donde aparece; no lo cambies si no cambias también la página. */
const PRODUCTOS = [
  { id: "alacena", nombre: "Alacena", detalle: "Dos puertas, para colgar arriba.", precio: 2300, grupo: "modulos", max: 5 },
  { id: "cajonera", nombre: "Cajonera", detalle: "Tres cajones con cierre suave.", precio: 3400, grupo: "modulos", max: 3 },
  { id: "gabinete", nombre: "Gabinete bajo", detalle: "Dos puertas y un entrepaño.", precio: 2900, grupo: "modulos", max: 4 },
  { id: "tarja", nombre: "Mueble de tarja", detalle: "Con hueco para la tubería.", precio: 3100, grupo: "modulos" },
  { id: "estufa", nombre: "Espacio para estufa", detalle: "Costados a la medida de tu estufa.", precio: 1500, grupo: "modulos" },
  { id: "torre", nombre: "Torre para horno", detalle: "De piso a techo, con hueco para microondas.", precio: 6200, grupo: "modulos" },
  { id: "granito", nombre: "Cubierta de granito", detalle: "Con orilla contra la pared y corte para la tarja.", precio: 3900, grupo: "extras", por: "por metro", max: 8 },
  { id: "closet", nombre: "Clóset a la medida", detalle: "Con puertas, cajones y tubo para colgar.", precio: 7800, grupo: "extras", por: "por metro", max: 8 },
  { id: "retiro", nombre: "Retiro de cocina vieja", detalle: "Desmontamos y nos la llevamos.", precio: 1800, grupo: "extras" },
];

// Lo que aparece elegido al abrir la página, y los botones rápidos de la portada.
const INICIAL = {"alacena": 3, "gabinete": 1, "cajonera": 1, "tarja": 1, "estufa": 1, "granito": 3};
const DESTACADOS = [];

// Acabados que se pueden probar en la portada: [nombre, color, color de la orilla]
const PUERTAS = [["Encino", "#d79a5f", "#a86c36"], ["Nogal", "#7a4a2c", "#4f2c17"], ["Blanco", "#fbfbf9", "#b9c2bd"], ["Verde", "#3f7264", "#24433b"]];
const CUBIERTAS = [["Granito negro", "#26292b", "#6d7376"], ["Granito gris", "#a9aeb0", "#5f6669"], ["Granito café", "#8b6a50", "#4d3625"]];
