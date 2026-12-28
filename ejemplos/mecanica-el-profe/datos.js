/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Mecánica El Profe",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Profe. Vi su página y quiero que revise mi auto.\n\nMarca, modelo y año: \nQué le pasa: \nDesde cuándo: \nDía en que puedo llevarlo: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 1611 9494",
  direccion: "Copérnico 100",
  zona: "Col. Los Robles, 66636 Apodaca, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Mec%C3%A1nica%20El%20Profe%2C%20Cop%C3%A9rnico%20100%2C%20Col.%20Los%20Robles%2C%2066636%20Apodaca%2C%20N.L.",
  horario: [
    { dias: "Lunes a viernes", horas: "10:00 a 18:00" },
    { dias: "Sábado y domingo", horas: "Cerrado" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "5.0", cantidad: 216, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Diagnóstico", descripcion: "Buscamos la causa antes de cambiar piezas." },
  { nombre: "Frenos", descripcion: "Balatas, discos y líquido." },
  { nombre: "Afinación", descripcion: "Aceite, filtros y bujías." },
  { nombre: "Suspensión", descripcion: "Ruidos, vibraciones y golpes en baches." },
  { nombre: "Enfriamiento", descripcion: "Radiador, mangueras y bomba de agua." },
  { nombre: "Sistema eléctrico", descripcion: "Batería, alternador y marcha." },
];

/* Fallas del pizarrón. "dibujo" es el nombre del dibujo en dibujos.js. */
const FALLAS = [
  { nombre: "Rechina al frenar", dibujo: "freno", titulo: "Los frenos", texto: "La balata aprieta el disco para detener la llanta. Cuando se gasta, roza el metal y rechina.", nota: "Si lo dejas, también se daña el disco." },
  { nombre: "Se calienta", dibujo: "radiador", titulo: "El enfriamiento", texto: "El líquido saca el calor del motor y se enfría en el radiador. Si falta o no circula, la aguja sube.", nota: "No abras el tapón en caliente." },
  { nombre: "No arranca", dibujo: "bateria", titulo: "El arranque", texto: "La batería mueve la marcha y el alternador la recarga. Hay que medir los tres para saber cuál falla.", nota: "Si solo hace clic, dínoslo: es buena pista." },
  { nombre: "Vibra o jala", dibujo: "llanta", titulo: "La rodada", texto: "Puede ser balanceo, alineación o una pieza floja de la suspensión. Dinos a qué velocidad pasa.", nota: "Revisa que no haya una llanta baja." },
];
