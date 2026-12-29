/* ============================================================
   DATOS DEL NEGOCIO: este es el único archivo que necesitas
   editar para cambiar el WhatsApp, teléfono, horario y servicios.
   ============================================================ */

const NEGOCIO = {
  nombre: "Rehabilitación Física TFO",

  // Número con código de país, solo dígitos, sin "+" ni espacios.
  // DEMOSTRACIÓN: es el de imotechnologics. Cámbialo por el del negocio antes de publicar.
  whatsapp: "528180867859",

  // Mensaje que el cliente encuentra ya escrito. \n es un salto de línea.
  mensaje: "Hola, Rehabilitación TFO. Vi su página y quiero pedir una cita.\n\nQué me lesioné: \nHasta dónde llego: \nDías y horas que me quedan bien: \nMi nombre: ",

  // Teléfono, dirección y horario publicados en Google Maps.
  telefono: "81 1772 1916",
  direccion: "Ignacio Aldama 220 Nte.",
  zona: "Centro, 66400 San Nicolás de los Garza, N.L.",
  mapa: "https://www.google.com/maps/search/?api=1&query=Unidad%20de%20Rehabilitacion%20fisica%20TFO%2C%20Ignacio%20Aldama%20220%20Nte.%2C%20Centro%2C%2066400%20San%20Nicol%C3%A1s%20de%20los%20Garza%2C%20N.L.",
  horario: [
    { dias: "Lunes, miércoles y viernes", horas: "7:30 a 13:00 y 14:00 a 17:00" },
    { dias: "Martes y jueves", horas: "7:30 a 13:00 y 14:00 a 19:00" },
    { dias: "Sábado y domingo", horas: "Cerrado" },
  ],

  // Dato público de Google Maps. Actualízalo junto con la fecha.
  resenas: { calificacion: "5.0", cantidad: 30, fecha: "diciembre de 2026" },

  // Muestra el aviso de que es una demostración con datos de ejemplo.
  // Cámbialo a false cuando hayas puesto los datos reales.
  catalogoDeEjemplo: true,
};

/* Partes del cuerpo del medidor. "maximo" son los grados que alcanza el dibujo y "encuadre" la parte que se ve. */
const PARTES = [
  { nombre: "Rodilla", dibujo: "rodilla", encuadre: "0 0 620 600", maximo: 140, frase: "doblo la rodilla" },
  { nombre: "Codo", dibujo: "codo", encuadre: "0 -10 700 677", maximo: 140, frase: "doblo el codo" },
  { nombre: "Hombro", dibujo: "hombro", encuadre: "0 -70 700 677", maximo: 180, frase: "subo el brazo" },
];

/* Servicios. Agrega, quita o cambia líneas. */
const SERVICIOS = [
  { nombre: "Rodilla", descripcion: "Después de una torcedura, una operación o por desgaste." },
  { nombre: "Hombro", descripcion: "Para volver a subir el brazo, cargar y vestirte sin dolor." },
  { nombre: "Tobillo y pie", descripcion: "Rigidez, esguinces y pie que cuesta apoyar." },
  { nombre: "Espalda", descripcion: "Dolor por postura, esfuerzo o muchas horas de pie." },
  { nombre: "Codo y muñeca", descripcion: "Molestias por trabajo repetido o por deporte." },
  { nombre: "Ejercicios en casa", descripcion: "Instrucciones claras para avanzar entre sesiones." },
];
