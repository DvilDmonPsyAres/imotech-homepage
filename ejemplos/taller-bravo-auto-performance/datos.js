/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Taller Bravo Auto Performance",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Taller Bravo. Vi su página y quiero que revisen mi auto.\n\nMarca, modelo y año: \nLuz que se prendió: \nQué más noto: \nDía en que puedo llevarlo: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 3256 0442",
  direccion: "C. Manuel Doblado 907 Nte.",
  zona: "Centro, 64000 Monterrey, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Taller%20Mec%C3%A1nico%20Bravo%20Auto%20Performance%2C%20C.%20Manuel%20Doblado%20907%20Nte.%2C%20Centro%2C%2064000%20Monterrey%2C%20N.L.",
  horario: [
    { dias: "Lunes a viernes", horas: "8:00 a 17:30" },
    { dias: "Sábado", horas: "8:00 a 13:30" },
    { dias: "Domingo", horas: "Cerrado" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.7", cantidad: 202, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Afinación", descripcion: "Aceite, filtros, bujías y revisión general." },
  { nombre: "Frenos", descripcion: "Balatas, discos, líquido y ajuste." },
  { nombre: "Diagnóstico", descripcion: "Lectura de la computadora y pruebas para encontrar la causa." },
  { nombre: "Suspensión", descripcion: "Amortiguadores, rótulas y ruidos en baches." },
  { nombre: "Enfriamiento", descripcion: "Radiador, termostato y mangueras." },
  { nombre: "Sistema eléctrico", descripcion: "Batería, alternador y marcha." },
];

/* Luces del tablero. "dibujo" está en dibujos.js; "revoluciones" mueve la aguja, de 0 a 8. */
const LUCES = [
  { nombre: "Motor", dibujo: "motor", roja: false, revoluciones: 3, texto: "El auto detectó una falla en el motor o en las emisiones. Si parpadea, no sigas manejando." },
  { nombre: "Frenos", dibujo: "frenos", roja: true, revoluciones: 0, texto: "Puede ser el freno de mano, poco líquido o una falla. Si el pedal se siente distinto, no manejes." },
  { nombre: "Aceite", dibujo: "aceite", roja: true, revoluciones: 0, texto: "La presión del aceite está baja. Detente en un lugar seguro y apaga el motor." },
  { nombre: "Batería", dibujo: "bateria", roja: true, revoluciones: 1, texto: "La batería no se está cargando. El auto podría apagarse en el camino." },
  { nombre: "Temperatura", dibujo: "temperatura", roja: true, revoluciones: 0, texto: "El motor está muy caliente. Detente, déjalo enfriar y no abras el tapón del radiador." },
  { nombre: "ABS", dibujo: "abs", roja: false, revoluciones: 2, texto: "El sistema que evita que las llantas se bloqueen no está funcionando. Guarda más distancia y revísalo pronto." },
];
