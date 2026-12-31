/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y piezas.
   ============================================================ */

const NEGOCIO = {
  nombre: "Aluminios de Precisión",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",
  saludo: "Hola, Aluminios de Precisión. Vi su página y quiero cotizar una pieza.",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "844 488 4800",
  direccion: "Industria Siderúrgica 2027",
  zona: "Parque Industrial, 25900 Ramos Arizpe, Coah.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Aluminios%20de%20Precisi%C3%B3n%2C%20Industria%20Sider%C3%BArgica%202027%2C%20Ramos%20Arizpe%2C%20Coah.",
  horario: [
    { dias: "Lunes a viernes", horas: "8:00 a 18:00" },
    { dias: "Sábado", horas: "8:00 a 12:00" },
    { dias: "Domingo", horas: "Cerrado" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "5.0", cantidad: 3, fecha: "diciembre de 2026" },
  fuente: "https://playersoflife.com/saltillo/empresas-destacadas-de-saltillo-en-2024-aluminios-de-precision/",

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Opciones de la portada. Sin "dibujo", se conserva el que ya se ve. */
const PIEZAS = [
  { dibujo: "colector", nombre: "Colector de admisión", mensaje: "Colector de admisión" },
  { dibujo: "bomba", nombre: "Cuerpo de bomba", mensaje: "Cuerpo de bomba" },
  { nombre: "Otra pieza", mensaje: "" },
];

const SECTORES = ["Automotriz", "Equipo médico", "Energía", "Ferroviario"];

/* Renglones que el cliente completa en el chat. */
const RENGLONES = ["Material", "Cantidad", "Tengo plano o muestra", "La necesito para el", "Empresa", "Mi nombre"];
