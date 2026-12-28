/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Clínica Veterinaria Mundo Mascota",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Mundo Mascota. Vi su página y quiero pedir una cita.\n\nMi mascota es: \nNombre y edad: \nServicio o qué le pasa: \nDías y horas que me quedan bien: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 2401 3556",
  direccion: "Eloy Cavazos 2401-L1",
  zona: "Las Villas, 67170 Guadalupe, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Cl%C3%ADnica%20Veterinaria%20Mundo%20Mascota%2C%20Eloy%20Cavazos%202401-L1%2C%20Las%20Villas%2C%2067170%20Guadalupe%2C%20N.L.",
  horario: [
    { dias: "Lunes a viernes", horas: "24 horas" },
    { dias: "Sábado y domingo", horas: "Hasta las 23:50" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.9", cantidad: 57, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Consulta", descripcion: "Revisión completa y explicación de lo que tiene." },
  { nombre: "Vacunas", descripcion: "Las que le tocan por edad, con su cartilla al día." },
  { nombre: "Diagnóstico", descripcion: "Estudios para saber qué pasa antes de tratar." },
  { nombre: "Urgencias", descripcion: "Llama antes para que te esperen." },
  { nombre: "Cirugía", descripcion: "Valoración previa y cuidados para casa." },
  { nombre: "Desparasitación", descripcion: "Interna y externa, según su peso." },
];

/* Habitantes del planeta, en este orden: perro, gato, conejo y ave. */
const MASCOTAS = [
  { nombre: "Perro" },
  { nombre: "Gato" },
  { nombre: "Conejo" },
  { nombre: "Ave" },
];
