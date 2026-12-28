/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Autoclimas Reyes",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Autoclimas Reyes. Vi su página y quiero agendar una revisión del clima.\n\nMarca, modelo y año: \nQué hace el clima: \nDesde cuándo: \nDía en que puedo llevarlo: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 1184 0625",
  direccion: "Calle 5 2306",
  zona: "Tolteca, 67175 Guadalupe, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Autoclimas%20Reyes%2C%20Calle%205%202306%2C%20Tolteca%2C%2067175%20Guadalupe%2C%20N.L.",
  horario: [
    { dias: "Lunes a sábado", horas: "8:00 a 19:00" },
    { dias: "Domingo", horas: "Cerrado" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "5.0", cantidad: 66, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Diagnóstico", descripcion: "Medimos presión y temperatura para saber qué falla." },
  { nombre: "Carga de gas", descripcion: "Con revisión de fugas, para que no se vuelva a ir." },
  { nombre: "Compresor", descripcion: "Ruidos, fugas o que no entra." },
  { nombre: "Limpieza y filtro", descripcion: "Para quitar el mal olor y mejorar el flujo." },
  { nombre: "Ventilador y controles", descripcion: "Cuando no sopla, sopla poco o no cambia de velocidad." },
];

/* Lo que puede hacer el clima. "giro" mueve la perilla; "color" pinta el aire. */
const FALLAS = [
  { nombre: "Sale caliente", giro: 70, color: "#ff5468", causa: "Puede faltar gas por una fuga, o el compresor no está entrando. Hay que medir antes de recargar." },
  { nombre: "Enfría poco", giro: 20, color: "#ffd36b", causa: "Suele ser poca carga, un filtro tapado o el condensador sucio. Dinos si mejora al ir en carretera." },
  { nombre: "Huele mal", giro: -30, color: "#b7d36a", causa: "La humedad se queda en el evaporador y se ensucia. Se revisa junto con el filtro de cabina." },
  { nombre: "Hace ruido", giro: -80, color: "#c9b3ff", causa: "Puede venir del compresor, la banda o el ventilador. Un video con sonido nos ayuda mucho." },
];
