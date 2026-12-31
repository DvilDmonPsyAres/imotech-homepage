/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, horario, correo y trabajos.
   ============================================================ */

const NEGOCIO = {
  nombre: "Fabricaciones Mecánicas ARO",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",
  saludo: "Hola, Fabricaciones Mecánicas ARO. Vi su página y quiero cotizar una pieza.",

  // Dirección publicada en Google Maps y correo publicado en su página.
  direccion: "C. Martín de Mayorga 386",
  zona: "Virreyes Obrera, 25220 Saltillo, Coah.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Fabricaciones%20Mecanicas%20Aro%2C%20Martin%20de%20Mayorga%20386%2C%20Saltillo",
  correo: "aro.sa@hotmail.com",

  // DE EJEMPLO: su ficha de Google Maps no tiene horario.
  horario: [
    { dias: "Lunes a viernes", horas: "8:00 a 18:00" },
    { dias: "Sábado y domingo", horas: "Cerrado" },
  ],

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Tipos de trabajo (de ejemplo). "dibujo" elige la versión del plano. */
const TRABAJOS = [
  { dibujo: "nueva", nombre: "Pieza nueva", nota: "Con tu plano. Las cotas A, B y C son las medidas que nos envías." },
  { dibujo: "muestra", nombre: "Copiar una muestra", nota: "Sin plano. Se mide la pieza que ya tienes." },
  { dibujo: "danada", nombre: "Reponer una pieza dañada", nota: "Señala en una foto la parte gastada o rota." },
  { dibujo: "cambio", nombre: "Modificar una pieza", nota: "Di qué se agrega o se quita. Aquí, una ranura y un barreno." },
];

/* Renglones del cuadro y del mensaje. */
const RENGLONES = ["Pieza", "Material", "Cantidad", "Tengo plano o muestra", "La necesito para el", "Empresa", "Mi nombre"];
