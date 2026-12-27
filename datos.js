// Lo único que necesitas editar para cambiar el número, los precios
// o los ejemplos de la página.
const DATOS = {
  // Código de país + número, solo dígitos.
  whatsapp: "528180867859",

  // Precios de los planes, en pesos mexicanos.
  precios: {
    presencia: 1500,
    catalogo: 2500,
    pedidos: 4000,
    mantenimiento: 250,
  },

  // Ejemplos de "¿Qué negocio tienes?".
  // de: "cliente" o "agente".
  negocios: [
    {
      id: "restaurante",
      nombre: "Restaurante",
      frase: "mi restaurante",
      sitio: "Olla y Brasa",
      imagen: "img/ejemplos/restaurante-a-domicilio.webp",
      alt: "Página de un restaurante con un plato servido y el botón Ver el menú",
      hora: "10:48 p.m.",
      recibes: "el pedido completo, con total y dirección",
      chat: [
        { de: "cliente", texto: "Hola, ¿todavía hacen entregas?" },
        { de: "agente", texto: "¡Hola! Sí, hasta las 11:30 p.m. ¿Qué te preparamos?" },
        { de: "cliente", texto: "Dos carnes asadas con arroz" },
        { de: "agente", texto: "Van 2 carnes asadas con arroz: MX$ 360. ¿A qué dirección las llevamos?" },
      ],
    },
    {
      id: "pasteleria",
      nombre: "Pastelería",
      frase: "mi pastelería",
      sitio: "Pastelería Tres Pisos",
      imagen: "img/ejemplos/pasteleria-por-encargo.webp",
      alt: "Página de una pastelería donde el cliente arma su pastel eligiendo tamaño, pan y relleno",
      hora: "9:15 p.m.",
      recibes: "el encargo con sabores, fecha y total",
      chat: [
        { de: "cliente", texto: "Necesito un pastel para el sábado" },
        { de: "agente", texto: "¡Claro! ¿Para cuántas personas es?" },
        { de: "cliente", texto: "Unas 20, de chocolate" },
        { de: "agente", texto: "El de 20 porciones cuesta MX$ 780. ¿Qué mensaje le ponemos encima?" },
      ],
    },
    {
      id: "dental",
      nombre: "Clínica dental",
      frase: "mi clínica dental",
      sitio: "Clínica Dental Molar",
      imagen: "img/ejemplos/clinica-dental.webp",
      alt: "Página de una clínica dental con una boca interactiva y la pregunta ¿Qué diente te molesta?",
      hora: "11:20 p.m.",
      recibes: "el motivo de consulta y el horario preferido",
      chat: [
        { de: "cliente", texto: "Me duele una muela desde ayer" },
        { de: "agente", texto: "Lamento la molestia. Podemos revisarte mañana. ¿Prefieres 9:00 o 12:30?" },
        { de: "cliente", texto: "A las 9 está bien" },
        { de: "agente", texto: "Perfecto, mañana a las 9:00. ¿A nombre de quién dejo la cita?" },
      ],
    },
    {
      id: "spa",
      nombre: "Estética y spa",
      frase: "mi centro de estética",
      sitio: "Sala Lavanda",
      imagen: "img/ejemplos/centro-de-estetica-y-spa.webp",
      alt: "Página de un spa donde se toca la zona del cuerpo que se quiere cuidar",
      hora: "8:52 p.m.",
      recibes: "la cita con servicio, día y hora",
      chat: [
        { de: "cliente", texto: "¿Cuánto cuesta el masaje de espalda?" },
        { de: "agente", texto: "El de 60 minutos cuesta MX$ 650. ¿Te gustaría reservar esta semana?" },
        { de: "cliente", texto: "El viernes por la tarde" },
        { de: "agente", texto: "El viernes tengo 4:00 y 6:00 p.m. ¿Cuál te queda mejor?" },
      ],
    },
    {
      id: "inmobiliaria",
      nombre: "Inmobiliaria",
      frase: "mi inmobiliaria",
      sitio: "Inmobiliaria Luz de Casa",
      imagen: "img/ejemplos/inmobiliaria.webp",
      alt: "Página de una inmobiliaria con una calle ilustrada y casas que se encienden según el presupuesto",
      hora: "7:30 a.m.",
      recibes: "la propiedad, el presupuesto y el día de visita",
      chat: [
        { de: "cliente", texto: "Busco casa de 3 recámaras" },
        { de: "agente", texto: "Con gusto te ayudo. ¿Qué presupuesto tienes en mente?" },
        { de: "cliente", texto: "Hasta 3.5 millones" },
        { de: "agente", texto: "Tengo una casa con jardín en MX$ 3,200,000. ¿Quieres visitarla el sábado?" },
      ],
    },
    {
      id: "ropa",
      nombre: "Tienda de ropa",
      frase: "mi tienda de ropa",
      sitio: "Tienda Percha",
      imagen: "img/ejemplos/tienda-de-ropa.webp",
      alt: "Página de una tienda de ropa con un vestido rojo, colores, tallas y precio",
      hora: "11:05 p.m.",
      recibes: "la prenda, la talla y los datos de envío",
      chat: [
        { de: "cliente", texto: "¿Tienen el vestido midi en talla M?" },
        { de: "agente", texto: "Sí, en rojo, verde y negro. Cuesta MX$ 890." },
        { de: "cliente", texto: "Quiero el rojo" },
        { de: "agente", texto: "Apartado: vestido midi rojo, talla M. ¿A qué ciudad lo enviamos?" },
      ],
    },
    {
      id: "barberia",
      nombre: "Barbería",
      frase: "mi barbería",
      sitio: "Barbería El Poste",
      imagen: "img/ejemplos/barberia-y-peluqueria.webp",
      alt: "Página de una barbería donde se elige la hora en un poste de barbero",
      hora: "10:10 p.m.",
      recibes: "la cita con servicio, día y hora",
      chat: [
        { de: "cliente", texto: "¿Tienen lugar mañana?" },
        { de: "agente", texto: "Sí, a las 11:00, 13:00 y 17:00. ¿Cuál te aparto?" },
        { de: "cliente", texto: "17:00, corte y barba" },
        { de: "agente", texto: "Corte y barba, mañana a las 17:00. ¿Me das tu nombre?" },
      ],
    },
  ],
};
