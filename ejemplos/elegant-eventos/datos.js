/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, el catálogo y los precios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Elegant Eventos",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",
  moneda: "MX$",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 8233 0507",
  direccion: "Av. Lic. Arturo B. de la Garza 612",
  zona: "Centro, 67250 Juárez, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Elegant%20Eventos%2C%20Av.%20Lic.%20Arturo%20B.%20de%20la%20Garza%20612%2C%20Centro%2C%2067250%20Ju%C3%A1rez%2C%20N.L.",
  horario: [
    { dias: "Lunes a sábado", horas: "10:00 a 18:00" },
    { dias: "Domingo", horas: "10:00 a 15:00" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.3", cantidad: 167, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con catálogo y precios de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

// Mensaje de WhatsApp: saludo, lo elegido con su total y estas preguntas para completar.
const PEDIDO = {
  saludo: "Hola, Elegant Eventos. Vi su catálogo y armé esta lista para mi evento:",
  saludoVacio: "Hola, Elegant Eventos. Vi su catálogo y quiero preguntar por una fecha.",
  preguntas: ["Tipo de evento", "Fecha", "Invitados", "Mi nombre"],
};

/* Catálogo. Agrega, quita o cambia líneas. "max" es cuántos se pueden pedir (sin "max", uno).
   "grupo" es la sección donde aparece; no lo cambies si no cambias también la página. */
const PRODUCTOS = [
  { id: "salon", nombre: "Salón por 5 horas", detalle: "Con sillas, meseros y limpieza al terminar.", precio: 9500, grupo: "evento" },
  { id: "mantel", nombre: "Mesa vestida", detalle: "Para 10 personas, con mantel largo y servilletas.", precio: 450, grupo: "evento", por: "por mesa", max: 20, corto: "Mantel" },
  { id: "flores", nombre: "Centro de mesa", detalle: "Flores de temporada en jarrón bajo.", precio: 220, grupo: "evento", por: "por mesa", max: 20, corto: "Flores" },
  { id: "velas", nombre: "Candelabro", detalle: "Tres velas para la mesa principal o la entrada.", precio: 180, grupo: "evento", max: 10, corto: "Velas" },
  { id: "platillos", nombre: "Comida para 10", detalle: "Dos platillos calientes, guarnición y refresco.", precio: 1600, grupo: "evento", por: "por mesa", max: 20, corto: "Comida" },
  { id: "pastel", nombre: "Pastel de tres pisos", detalle: "Para 80 personas, con el sabor que elijas.", precio: 2400, grupo: "evento", corto: "Pastel" },
  { id: "globos", nombre: "Arco de globos", detalle: "En los colores de tu fiesta, para las fotos.", precio: 1500, grupo: "evento", corto: "Globos" },
  { id: "dulces", nombre: "Mesa de dulces", detalle: "Seis frascos y charolas para 50 personas.", precio: 1700, grupo: "evento", corto: "Dulces" },
  { id: "musica", nombre: "DJ y sonido", detalle: "Música durante todo el evento.", precio: 3200, grupo: "evento" },
];

// Lo que aparece elegido al abrir la página, y los botones rápidos de la portada.
const INICIAL = {"mantel": 1, "flores": 1, "velas": 2};
const DESTACADOS = ["mantel", "flores", "velas", "platillos", "pastel", "globos", "dulces"];
