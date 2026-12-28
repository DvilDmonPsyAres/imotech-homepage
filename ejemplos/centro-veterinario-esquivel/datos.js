/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Centro Veterinario Esquivel",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Centro Veterinario Esquivel. Vi su página y necesito atención.\n\nQué le pasa: \nMi mascota (tipo, nombre y edad): \nDesde cuándo: \nDía y hora en que puedo llevarla: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 8244 0749",
  direccion: "Av. Santo Domingo 1469, 2.º Sector",
  zona: "Valle de Santo Domingo, 66438 San Nicolás de los Garza, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Centro%20Veterinario%20Esquivel%2C%20Av.%20Santo%20Domingo%201469%2C%202.%C2%BA%20Sector%2C%20Valle%20de%20Santo%20Domingo%2C%2066438%20San%20Nicol%C3%A1s%20de%20los%20Garza%2C%20N.L.",
  horario: [
    { dias: "Lunes a domingo", horas: "24 horas" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.5", cantidad: 510, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Urgencias", descripcion: "A cualquier hora. Llama antes de salir." },
  { nombre: "Consulta", descripcion: "Revisión y explicación de lo que tiene." },
  { nombre: "Vacunas", descripcion: "Las que le tocan por edad, con su cartilla." },
  { nombre: "Estudios", descripcion: "Para saber qué pasa antes de tratar." },
  { nombre: "Cirugía", descripcion: "Valoración previa y cuidados para casa." },
  { nombre: "Hospitalización", descripcion: "Cuidado y avisos sobre cómo sigue." },
];

/* Señales comunes. "ahora" indica si conviene llevarla de inmediato. */
const SIGNOS = [
  { nombre: "Le cuesta respirar", ahora: true, texto: "No esperes. Mantenla tranquila, sin apretarle el cuello ni el pecho." },
  { nombre: "Comió algo tóxico", ahora: true, texto: "Trae el empaque. No la hagas vomitar sin que te lo indiquen." },
  { nombre: "La golpeó un auto", ahora: true, texto: "Aunque camine, puede tener daño por dentro. Muévela sobre algo firme." },
  { nombre: "No puede orinar", ahora: true, texto: "Sobre todo en gatos machos, esto se agrava en pocas horas." },
  { nombre: "Tiene comezón", ahora: false, texto: "Toma una foto de la piel y cuéntanos si cambió de alimento o de champú." },
  { nombre: "Le toca vacuna", ahora: false, texto: "Trae su cartilla. Conviene que venga sana y sin fiebre." },
];
