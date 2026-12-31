/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, el catálogo y los precios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Jomasa Climas",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",
  moneda: "MX$",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 4444 6821",
  direccion: "Av. Las Torres 27",
  zona: "Nuestra Señora de Fátima, 66057 Escobedo, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Jomasa%20Climas%20Distribuidor%20Autorizado%20Mirage%2C%20Av.%20Las%20Torres%2027%2C%20Nuestra%20Se%C3%B1ora%20de%20F%C3%A1tima%2C%2066057%20Escobedo%2C%20N.L.",
  horario: [
    { dias: "Lunes a viernes", horas: "9:00 a 19:00" },
    { dias: "Sábado", horas: "9:00 a 17:00" },
    { dias: "Domingo", horas: "Cerrado" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.7", cantidad: 118, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con catálogo y precios de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

// Mensaje de WhatsApp: saludo, lo elegido con su total y estas preguntas para completar.
const PEDIDO = {
  saludo: "Hola, Jomasa Climas. Vi su catálogo y quiero cotizar:",
  saludoVacio: "Hola, Jomasa Climas. Vi su catálogo y quiero que me recomienden un equipo.",
  preguntas: ["Colonia", "Voltaje de mi casa (110 o 220)", "Día que me queda bien", "Mi nombre"],
};

/* Catálogo. Agrega, quita o cambia líneas. "max" es cuántos se pueden pedir (sin "max", uno).
   "grupo" es la sección donde aparece; no lo cambies si no cambias también la página. */
const PRODUCTOS = [
  { id: "fijo1", nombre: "Minisplit de 1 tonelada", detalle: "Enfría a velocidad fija. El más económico para empezar.", precio: 6900, grupo: "equipos", hasta: 20, max: 4 },
  { id: "inv1", nombre: "Minisplit inverter de 1 tonelada", detalle: "Baja la marcha cuando el cuarto ya está fresco.", precio: 8900, grupo: "equipos", hasta: 20, max: 4 },
  { id: "inv15", nombre: "Minisplit inverter de 1.5 toneladas", detalle: "Para sala o recámara grande.", precio: 11900, grupo: "equipos", hasta: 30, max: 4 },
  { id: "inv2", nombre: "Minisplit inverter de 2 toneladas", detalle: "Para sala y comedor juntos o un local.", precio: 15500, grupo: "equipos", hasta: 42, max: 4 },
  { id: "instalar", nombre: "Instalación", detalle: "Hasta 4 metros de tubería, con prueba de enfriado.", precio: 1500, grupo: "servicios", por: "por equipo", max: 4 },
  { id: "tuberia", nombre: "Metro extra de tubería", detalle: "Si la parte de adentro queda lejos de la de afuera.", precio: 350, grupo: "servicios", por: "por metro", max: 10 },
  { id: "limpieza", nombre: "Mantenimiento", detalle: "Lavado por dentro, con los filtros limpios.", precio: 650, grupo: "servicios", por: "por equipo", max: 6 },
  { id: "mover", nombre: "Cambio de lugar", detalle: "Quitamos el equipo y lo instalamos en otra pared.", precio: 1900, grupo: "servicios" },
];

// Lo que aparece elegido al abrir la página, y los botones rápidos de la portada.
const INICIAL = {"inv15": 1, "instalar": 1};
const DESTACADOS = [];
