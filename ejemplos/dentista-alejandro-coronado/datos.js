/* ============================================================
   DATOS DEL CONSULTORIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, tratamientos y horario.
   ============================================================ */

const NEGOCIO = {
  nombre: "Dentista Alejandro Coronado",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del consultorio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el paciente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Dentista Alejandro Coronado. Vi su página y quiero pedir una cita.\n\nMi nombre: \nMotivo de la consulta: \nDías que me quedan bien: ",

  // Teléfono y dirección publicados en Google Maps.
  telefono: "81 2871 1224",
  direccion: "Priv. 20 Sur 610, 1er Sector",
  zona: "Colonial Las Puentes, 66460 San Nicolás de los Garza, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Dentista%20Alejandro%20Coronado%2C%20Priv.%2020%20Sur%20610%2C%201er%20Sector%2C%20Colonial%20Las%20Puentes%2C%2066460%20San%20Nicol%C3%A1s%20de%20los%20Garza%2C%20N.L.",

  // Horario de ejemplo. Cámbialo por el real.
  horario: [
    ["Lunes a viernes", "10:00 a 19:00"],
    ["Sábado", "10:00 a 14:00"],
    ["Domingo", "Cerrado"],
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "5.0", cantidad: 274, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Tratamientos de ejemplo. Agrega, cambia o quita los que quieras.
   dibujo: limpieza, resina, corona, endodoncia, ortodoncia o extraccion. */
const TRATAMIENTOS = [
  { nombre: "Revisión y limpieza", descripcion: "Se revisan dientes y encías, y se retira el sarro.", dibujo: "limpieza" },
  { nombre: "Resinas", descripcion: "Se limpia la caries y se rellena con material del color del diente.", dibujo: "resina" },
  { nombre: "Coronas", descripcion: "Una cubierta a la medida para un diente desgastado o roto.", dibujo: "corona" },
  { nombre: "Endodoncia", descripcion: "Se limpia el interior del diente cuando el nervio está dañado.", dibujo: "endodoncia" },
  { nombre: "Ortodoncia", descripcion: "Brackets para acomodar los dientes poco a poco.", dibujo: "ortodoncia" },
  { nombre: "Extracciones", descripcion: "Cuando la revisión indica que un diente no se puede conservar.", dibujo: "extraccion" },
];
