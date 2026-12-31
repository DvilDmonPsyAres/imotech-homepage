/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y equipos.
   ============================================================ */

const NEGOCIO = {
  nombre: "Electrónica ECG",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",
  saludo: "Hola, Electrónica ECG. Vi su página y tengo un equipo con una falla.",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "844 869 0741",
  direccion: "Av. Primera 867",
  zona: "Nazario S. Ortiz Garza, 25100 Saltillo, Coah.",
  mapa: "https://www.google.com/maps/search/?api=1&query=ECG%20Electr%C3%B3nica%2C%20Av.%20Primera%20867%2C%2025100%20Saltillo%2C%20Coah.",
  horario: [
    { dias: "Lunes a viernes", horas: "8:00 a 17:30" },
    { dias: "Sábado", horas: "8:00 a 12:00" },
    { dias: "Domingo", horas: "Cerrado" },
  ],

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Fallas (de ejemplo). "senal" elige el trazo de la pantalla. */
const FALLAS = [
  { senal: "codigo", nombre: "Marca un código", lectura: "Hay picos en la señal. Anota el código que aparece." },
  { senal: "muerto", nombre: "No enciende", lectura: "No llega señal. Dinos si antes hubo un apagón." },
  { senal: "corta", nombre: "Se apaga solo", lectura: "La señal se corta. Dinos cuánto tarda en apagarse." },
  { senal: "ruido", nombre: "Trabaja mal", lectura: "La señal no es pareja. Cuéntanos qué hace diferente." },
];

/* Equipos (de directorios industriales, por confirmar con el negocio). */
const EQUIPOS = [
  { dibujo: "variador", nombre: "Variador" },
  { dibujo: "motor", nombre: "Motor" },
  { dibujo: "servo", nombre: "Servo" },
  { dibujo: "hmi", nombre: "Pantalla de control" },
  { dibujo: "fuente", nombre: "Fuente de poder" },
];

/* Renglones que el cliente completa en el chat. */
const RENGLONES = ["Marca y modelo", "Código que marca", "Cantidad", "Lo necesito para el", "Empresa", "Mi nombre"];
