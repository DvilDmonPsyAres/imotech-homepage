/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y piezas.
   ============================================================ */

const NEGOCIO = {
  nombre: "Hules del Norte",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",
  saludo: "Hola, Hules del Norte. Vi su página y quiero cotizar una pieza de hule.",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "844 417 9190",
  direccion: "C. 15 2169",
  zona: "Bellavista, 25060 Saltillo, Coah.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Hules%20del%20Norte%2C%20C.%2015%202169%2C%20Bellavista%2C%2025060%20Saltillo%2C%20Coah.",
  horario: [
    { dias: "Lunes a sábado", horas: "8:30 a 18:30" },
    { dias: "Domingo", horas: "Cerrado" },
  ],

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Piezas (de su ficha en un directorio industrial, por confirmar).
   "medidas" son los números que aparecen sobre el dibujo. */
const PIEZAS = [
  { dibujo: "reten", nombre: "Retén", medidas: ["Diámetro de la flecha", "Diámetro de afuera", "Grosor"] },
  { dibujo: "empaque", nombre: "Empaque", medidas: ["Largo y ancho", "Distancia entre barrenos", "Grosor"] },
  { dibujo: "sellador", nombre: "Sellador", medidas: ["Diámetro de adentro", "Grueso del cordón"] },
  { dibujo: "tapon", nombre: "Tapón", medidas: ["Diámetro de arriba", "Diámetro de abajo", "Altura"] },
  { dibujo: "manguera", nombre: "Manguera", medidas: ["Diámetro de adentro", "Diámetro de afuera", "Largo"] },
  { dibujo: "rodillo", nombre: "Rodillo", medidas: ["Diámetro con hule", "Largo del hule", "Diámetro de la flecha"] },
  { dibujo: "impelente", nombre: "Impelente", medidas: ["Diámetro de afuera", "Diámetro del centro", "Número de aspas"] },
  { dibujo: "laina", nombre: "Laina", medidas: ["Largo y ancho", "Ancho de la ranura", "Grosor"] },
];

/* Renglones que el cliente completa en el chat. */
const RENGLONES = ["Medidas", "Material", "Cantidad", "Tengo plano o muestra", "La necesito para el", "Empresa", "Mi nombre"];
