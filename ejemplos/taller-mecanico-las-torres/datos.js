/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Taller Mecánico Las Torres",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Taller Las Torres. Vi su página y quiero pedir una revisión.\n\nMarca, modelo y año: \nQué necesita: \nDesde cuándo falla: \nDía en que puedo llevarlo: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 1493 9272",
  direccion: "Av. Las Torres 214, local B",
  zona: "Roble Nuevo, 66050 Gral. Escobedo, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Taller%20Mec%C3%A1nico%20Las%20Torres%2C%20Av.%20Las%20Torres%20214%2C%20local%20B%2C%20Roble%20Nuevo%2C%2066050%20Gral.%20Escobedo%2C%20N.L.",
  horario: [
    { dias: "Lunes a viernes", horas: "8:30 a 18:00" },
    { dias: "Sábado", horas: "8:30 a 15:00" },
    { dias: "Domingo", horas: "Cerrado" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.4", cantidad: 135, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Opciones del letrero. "dibujo" es la pieza que se muestra. */
const NECESITA = [
  { nombre: "Frenos", dibujo: "frenos" },
  { nombre: "Afinación", dibujo: "bujia" },
  { nombre: "Suspensión", dibujo: "resorte" },
  { nombre: "Eléctrico", dibujo: "bateria" },
  { nombre: "No sé qué tiene", dibujo: "duda" },
];

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Frenos", descripcion: "Balatas, discos y líquido." },
  { nombre: "Afinación", descripcion: "Bujías, filtros y revisión de la marcha." },
  { nombre: "Suspensión", descripcion: "Amortiguadores, rótulas y ruidos al pasar topes." },
  { nombre: "Sistema eléctrico", descripcion: "Batería, alternador y luces." },
  { nombre: "Diagnóstico", descripcion: "Buscamos la causa antes de cambiar piezas." },
];
