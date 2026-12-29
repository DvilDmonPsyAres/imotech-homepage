/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Podóloga Patricia Díaz",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Patricia. Vi tu página y quiero pedir una cita.\n\nQué me molesta: \nZapato que más uso: \nTengo diabetes: \nDías y horas que me quedan bien: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 1249 5644",
  direccion: "Quetzales 1104",
  zona: "Valle de Santo Domingo 3er Sector, 66438 San Nicolás de los Garza, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Podologa%20Patricia%20Diaz%2C%20Quetzales%201104%2C%20Valle%20de%20Santo%20Domingo%203er%20Sector%2C%2066438%20San%20Nicol%C3%A1s%20de%20los%20Garza%2C%20N.L.",
  horario: [
    { dias: "Lunes a viernes", horas: "9:00 a 19:00" },
    { dias: "Sábado", horas: "9:00 a 16:00" },
    { dias: "Domingo", horas: "9:00 a 14:00" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.7", cantidad: 31, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Zapatos que se pueden elegir, con un consejo general de ejemplo. */
const ZAPATOS = [
  { nombre: "Tenis", dibujo: "tenis", texto: "Deja espacio al frente. Si la uña topa con la punta, se lastima." },
  { nombre: "Tacón", dibujo: "tacon", texto: "El peso se va hacia los dedos. Ahí suelen salir los callos." },
  { nombre: "Bota", dibujo: "bota", texto: "El pie suda encerrado. Revisa la piel entre los dedos." },
  { nombre: "Sandalia", dibujo: "sandalia", texto: "El talón queda al aire y se reseca. Fíjate si tienes grietas." },
];

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Uñas enterradas", descripcion: "Revisión y cuidado para que deje de encajarse." },
  { nombre: "Callos y durezas", descripcion: "Se retiran y vemos qué los está causando." },
  { nombre: "Hongos en uñas", descripcion: "Valoración y pasos claros para tratarlos." },
  { nombre: "Talones agrietados", descripcion: "Limpieza de la piel y cuidado en casa." },
  { nombre: "Pie diabético", descripcion: "Revisión con cuidado especial. Avisa al pedir tu cita." },
  { nombre: "Corte de uñas", descripcion: "Para quien no alcanza o le cuesta hacerlo solo." },
];
