/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, el catálogo y los precios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Clínica Veterinaria Dr. Luna",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",
  moneda: "MX$",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 8123 9569",
  direccion: "Av. Simón Bolívar 1990",
  zona: "Mitras Centro, 64460 Monterrey, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Cl%C3%ADnica%20Veterinaria%20Dr.%20Luna%2C%20Av.%20Sim%C3%B3n%20Bol%C3%ADvar%201990%2C%20Mitras%20Centro%2C%2064460%20Monterrey%2C%20N.L.",
  horario: [
    { dias: "Lunes a viernes", horas: "9:00 a 19:00" },
    { dias: "Sábado", horas: "9:00 a 15:30" },
    { dias: "Domingo", horas: "Cerrado" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.5", cantidad: 152, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con catálogo y precios de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

// Mensaje de WhatsApp: saludo, lo elegido con su total y estas preguntas para completar.
const PEDIDO = {
  saludo: "Hola, Dr. Luna. Vi su página y quiero una cita para:",
  saludoVacio: "Hola, Dr. Luna. Vi su página y quiero pedir una cita.",
  preguntas: ["Mi mascota (nombre, especie y edad)", "Día y hora que me quedan bien", "Colonia, si es a domicilio", "Mi nombre"],
};

/* Catálogo. Agrega, quita o cambia líneas. "max" es cuántos se pueden pedir (sin "max", uno).
   "grupo" es la sección donde aparece; no lo cambies si no cambias también la página. */
const PRODUCTOS = [
  { id: "consulta", nombre: "Consulta general", detalle: "Revisión completa y plan de cuidado.", precio: 350, grupo: "cuidados" },
  { id: "domicilio", nombre: "Visita a domicilio", detalle: "Vamos a tu casa. Se suma a la consulta.", precio: 200, grupo: "cuidados" },
  { id: "multiple", nombre: "Vacuna múltiple", detalle: "Para perro o gato, según su edad.", precio: 320, grupo: "cuidados" },
  { id: "rabia", nombre: "Vacuna antirrábica", detalle: "Una vez al año.", precio: 200, grupo: "cuidados" },
  { id: "desparasitar", nombre: "Desparasitación", detalle: "La dosis depende de su peso.", precio: 150, grupo: "cuidados" },
  { id: "bano", nombre: "Baño", detalle: "Con secado y corte de uñas.", precio: 250, grupo: "cuidados" },
  { id: "estetica", nombre: "Baño y corte", detalle: "El corte que pidas, de orejas a cola.", precio: 380, grupo: "cuidados" },
  { id: "esterilizar", nombre: "Esterilización", detalle: "Incluye la revisión antes de operar.", precio: 1400, grupo: "cuidados" },
];

// Lo que aparece elegido al abrir la página, y los botones rápidos de la portada.
const INICIAL = {"consulta": 1, "domicilio": 1, "multiple": 1};
const DESTACADOS = [];
