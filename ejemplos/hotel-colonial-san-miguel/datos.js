/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horas y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Hotel Colonial San Miguel",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del hotel antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el huésped encuentra ya escrito. \n es un salto de línea.
  // {interes} se llena con las ventanas que abre.
  mensaje: "Hola, Hotel Colonial San Miguel. Vi su página y quiero preguntar por una estancia.\n\nLlegada: \nSalida: \nPersonas: \nMe interesa: {interes}\nMi nombre: ",

  // Teléfono, dirección y horas publicados en Google Maps.
  telefono: "844 410 3082",
  direccion: "Gral. Victoriano Cepeda Sur 410",
  zona: "Zona Centro, 25000 Saltillo, Coahuila",
  mapa: "https://www.google.com/maps/search/?api=1&query=Hotel%20Colonial%20San%20Miguel%20Oficial%2C%20Gral.%20Victoriano%20Cepeda%20Sur%20410%2C%20Saltillo",
  horas: [
    { que: "Entrada", hora: "2:00 p.m." },
    { que: "Salida", hora: "12:00 p.m." },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "4.5", cantidad: "1,119", fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración.
  demostracion: true,
};

/* Ventanas de la fachada. "escena" elige el dibujo; "interes" se escribe en el mensaje. */
const VENTANAS = [
  { escena: "cama", nombre: "Habitación", interes: "habitación", abierta: true },
  { escena: "mesa", nombre: "Desayuno", interes: "desayuno" },
  { escena: "alberca", nombre: "Alberca", interes: "alberca" },
  { escena: "coche", nombre: "Estacionar", interes: "estacionamiento" },
];

/* Servicios publicados en Google Maps. Agrega, quita o cambia líneas. */
const SERVICIOS = ["Wifi gratis", "Desayuno con costo", "Alberca al aire libre", "Estacionamiento", "Aire acondicionado", "Acceso para silla de ruedas"];
