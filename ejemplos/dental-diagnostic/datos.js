/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Dental Diagnostic",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Dental Diagnostic. Vi su página y quiero pedir una cita.\n\nMotivo (dolor, revisión, limpieza u otro): \nDías y horas que me quedan bien: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 2894 4540",
  direccion: "Av. Simón Bolívar 1985",
  zona: "Segundo piso, Mitras Centro, 64460 Monterrey, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Dental%20Diagnostic%2C%20Av.%20Sim%C3%B3n%20Bol%C3%ADvar%201985%2C%20Segundo%20piso%2C%20Mitras%20Centro%2C%2064460%20Monterrey%2C%20N.L.",
  horario: [
    { dias: "Lunes a sábado", horas: "9:00 a 20:00" },
    { dias: "Domingo", horas: "9:00 a 17:00" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "5.0", cantidad: 55, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Revisión y diagnóstico", descripcion: "Qué tienes, qué es urgente y qué puede esperar." },
  { nombre: "Limpieza dental", descripcion: "Sarro y manchas, con recomendaciones para casa." },
  { nombre: "Resinas", descripcion: "Para reparar caries o dientes despostillados." },
  { nombre: "Endodoncia", descripcion: "Cuando la caries o el golpe llegó al nervio." },
  { nombre: "Extracciones", descripcion: "Incluidas las muelas del juicio, según valoración." },
  { nombre: "Coronas e implantes", descripcion: "Para recuperar un diente perdido o muy dañado." },
];

/* Marcas de la radiografía. "x" e "y" son su posición en el dibujo, de 1100 de ancho. */
const MARCAS = [
  { nombre: "Endodoncia", x: 435, y: 138, texto: "La línea blanca es el relleno de los conductos. Se ve así cuando la raíz ya fue tratada." },
  { nombre: "Implante", x: 713, y: 296, texto: "El tornillo sustituye a la raíz y sostiene una corona. Por ser metal, se ve más claro que el hueso." },
  { nombre: "Muela del juicio", x: 168, y: 244, texto: "Está acostada y empuja a la de al lado. No siempre hay que sacarla: depende de cómo venga y de si molesta." },
  { nombre: "Caries entre dientes", x: 642, y: 190, texto: "La sombra oscura es esmalte perdido. En esa zona no se nota en el espejo, por eso se busca aquí." },
];
