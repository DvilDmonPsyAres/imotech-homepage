/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono y habitaciones.
   ============================================================ */

const NEGOCIO = {
  nombre: "Hotel Mario's Inn",
  desde: 1990,

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del hotel antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el huésped encuentra ya escrito. \n es un salto de línea.
  // {origen} y {habitacion} se llenan con lo que toca en la página.
  mensaje: "Hola, Hotel Mario's Inn. Vi su página y busco habitación.\n\nLlegada (día y hora): \nSalida: \nPersonas: \nHabitación: {habitacion}\nVengo de: {origen}\nMi nombre: ",

  // Teléfono y dirección de la página actual del hotel.
  telefono: "844 488 1530",
  direccion: "Carretera Saltillo-Monterrey km 11.5, número 512",
  zona: "Loma Linda, 25903 Ramos Arizpe, Coahuila",
  mapa: "https://www.google.com/maps/search/?api=1&query=Hotel%20Mario%27s%20Inn%2C%20Ramos%20Arizpe%2C%20Coahuila",
  horas: [
    { que: "Salida", hora: "12:00 p.m.", nota: "Según Google Maps." },
    { que: "Entrada", hora: "Pregúntala", nota: "Dinos tu hora de llegada en el mensaje." },
  ],

  // Muestra el aviso de que es una demostración.
  demostracion: true,
};

/* De dónde llega el huésped. "lado" es el lado del dibujo por el que entra el coche. */
const ORIGENES = [
  { nombre: "Monterrey", lado: "derecha" },
  { nombre: "Saltillo", lado: "izquierda" },
  { nombre: "El aeropuerto", lado: "derecha" },
];

/* Habitaciones publicadas en la página actual del hotel. */
const HABITACIONES = [
  { nombre: "Sencilla", camas: ["matrimonial"], detalle: "1 cama matrimonial" },
  { nombre: "Doble", camas: ["matrimonial", "matrimonial"], detalle: "2 camas matrimoniales" },
  { nombre: "Triple", camas: ["individual", "individual", "individual"], detalle: "3 camas individuales" },
];

const EN_TODAS = "Las tres tienen aire acondicionado, televisión con cable y wifi. El estacionamiento no tiene costo extra. Son datos de la página actual del hotel; los dibujos son ilustraciones.";
