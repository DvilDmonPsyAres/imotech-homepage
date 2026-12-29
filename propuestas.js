// Páginas creadas con el skill propuesta-web. La escribe publicar.py: no la edites a mano.
const PROPUESTAS = [
  {
    "id": "centro-de-rehabilitacion-rodriguez",
    "cliente": "Centro de Rehabilitación Rodríguez",
    "giro": "Rehabilitación física en Apodaca",
    "imagen": "img/propuestas/centro-de-rehabilitacion-rodriguez.webp"
  },
  {
    "id": "elite-eventos-gold",
    "cliente": "Elite Eventos Gold",
    "giro": "Salón de eventos en Guadalupe",
    "imagen": "img/propuestas/elite-eventos-gold.webp"
  },
  {
    "id": "ciudadela-eventos",
    "cliente": "Ciudadela Eventos",
    "giro": "Salón para fiestas en Juárez",
    "imagen": "img/propuestas/ciudadela-eventos.webp"
  },
  {
    "id": "proyecto-dental",
    "cliente": "Proyecto Dental",
    "giro": "Dentista y ortodoncia en Juárez",
    "imagen": "img/propuestas/proyecto-dental.webp"
  },
  {
    "id": "podologa-patricia-diaz",
    "cliente": "Podóloga Patricia Díaz",
    "giro": "Podología en San Nicolás",
    "imagen": "img/propuestas/podologa-patricia-diaz.webp"
  },
  {
    "id": "dental-igra",
    "cliente": "Dental IGRA",
    "giro": "Dentista en Apodaca",
    "imagen": "img/propuestas/dental-igra.webp"
  },
  {
    "id": "ap-fisioterapia",
    "cliente": "AP Fisioterapia",
    "giro": "Fisioterapia en Guadalupe",
    "imagen": "img/propuestas/ap-fisioterapia.webp"
  },
  {
    "id": "rehabilitacion-fisica-tfo",
    "cliente": "Rehabilitación Física TFO",
    "giro": "Rehabilitación física en San Nicolás",
    "imagen": "img/propuestas/rehabilitacion-fisica-tfo.webp"
  },
  {
    "id": "k-dent-consultorio-dental",
    "cliente": "K Dent Consultorio Dental",
    "giro": "Dentista en Escobedo",
    "imagen": "img/propuestas/k-dent-consultorio-dental.webp"
  },
  {
    "id": "veterinaria-vista-hermosa",
    "cliente": "Veterinaria Vista Hermosa",
    "giro": "Veterinaria y estética en Monterrey",
    "imagen": "img/propuestas/veterinaria-vista-hermosa.webp"
  },
  {
    "id": "san-antonio-eventos",
    "cliente": "San Antonio Eventos",
    "giro": "Salón de eventos en Juárez",
    "imagen": "img/propuestas/san-antonio-eventos.webp"
  },
  {
    "id": "la-palapa-eventos",
    "cliente": "La Palapa Eventos",
    "giro": "Jardín de eventos en Escobedo",
    "imagen": "img/propuestas/la-palapa-eventos.webp"
  },
  {
    "id": "nc-eventos",
    "cliente": "NC Eventos",
    "giro": "Salón para fiestas en Guadalupe",
    "imagen": "img/propuestas/nc-eventos.webp"
  },
  {
    "id": "edent-clinica-dental",
    "cliente": "Edent Clínica Dental",
    "giro": "Dentista y ortodoncia en Escobedo",
    "imagen": "img/propuestas/edent-clinica-dental.webp"
  },
  {
    "id": "zavala-barber-shop",
    "cliente": "Zavala Barber Shop",
    "giro": "Barbería en Apodaca",
    "imagen": "img/propuestas/zavala-barber-shop.webp"
  },
  {
    "id": "makar-automotriz",
    "cliente": "MAKAR Automotriz",
    "giro": "Enderezado y pintura en Monterrey",
    "imagen": "img/propuestas/makar-automotriz.webp"
  },
  {
    "id": "taller-mecanico-las-torres",
    "cliente": "Taller Mecánico Las Torres",
    "giro": "Taller mecánico en Escobedo",
    "imagen": "img/propuestas/taller-mecanico-las-torres.webp"
  },
  {
    "id": "dentarias-i",
    "cliente": "Dentarias i",
    "giro": "Dentista y ortodoncia en San Nicolás",
    "imagen": "img/propuestas/dentarias-i.webp"
  },
  {
    "id": "amvar-eventos",
    "cliente": "Amvar Eventos",
    "giro": "Salón de eventos en Juárez",
    "imagen": "img/propuestas/amvar-eventos.webp"
  },
  {
    "id": "genesis-hospital-veterinario",
    "cliente": "Génesis Hospital Veterinario",
    "giro": "Hospital veterinario en San Nicolás",
    "imagen": "img/propuestas/genesis-hospital-veterinario.webp"
  },
  {
    "id": "climas-y-servicios-montoya",
    "cliente": "Climas y Servicios Montoya",
    "giro": "Reparación de climas en San Nicolás",
    "imagen": "img/propuestas/climas-y-servicios-montoya.webp"
  },
  {
    "id": "autoclimas-reyes",
    "cliente": "Autoclimas Reyes",
    "giro": "Clima automotriz en Guadalupe",
    "imagen": "img/propuestas/autoclimas-reyes.webp"
  },
  {
    "id": "podologos-88",
    "cliente": "Podólogos 88",
    "giro": "Podología en San Nicolás",
    "imagen": "img/propuestas/podologos-88.webp"
  },
  {
    "id": "podologa-silvia-mar-garsa",
    "cliente": "Podóloga Silvia Mar GarSa",
    "giro": "Podología en Monterrey",
    "imagen": "img/propuestas/podologa-silvia-mar-garsa.webp"
  },
  {
    "id": "clinica-veterinaria-mundo-mascota",
    "cliente": "Clínica Veterinaria Mundo Mascota",
    "giro": "Clínica veterinaria en Guadalupe",
    "imagen": "img/propuestas/clinica-veterinaria-mundo-mascota.webp"
  },
  {
    "id": "gran-veranda-salon-jardin",
    "cliente": "Gran Veranda Salón-Jardín",
    "giro": "Salón y jardín de eventos en Escobedo",
    "imagen": "img/propuestas/gran-veranda-salon-jardin.webp"
  },
  {
    "id": "centro-veterinario-esquivel",
    "cliente": "Centro Veterinario Esquivel",
    "giro": "Veterinaria 24 horas en San Nicolás",
    "imagen": "img/propuestas/centro-veterinario-esquivel.webp"
  },
  {
    "id": "manantial-spa-mirador-la-silla",
    "cliente": "Manantial Spa Mirador La Silla",
    "giro": "Spa en Guadalupe",
    "imagen": "img/propuestas/manantial-spa-mirador-la-silla.webp"
  },
  {
    "id": "san-nicolas-eventos",
    "cliente": "San Nicolás Eventos",
    "giro": "Salón de eventos en San Nicolás",
    "imagen": "img/propuestas/san-nicolas-eventos.webp"
  },
  {
    "id": "veterinaria-la-vaca-sagrada",
    "cliente": "Veterinaria La Vaca Sagrada",
    "giro": "Veterinaria en Escobedo",
    "imagen": "img/propuestas/veterinaria-la-vaca-sagrada.webp"
  },
  {
    "id": "hospital-veterinario-medica-pet",
    "cliente": "Hospital Veterinario Médica Pet",
    "giro": "Hospital veterinario en San Nicolás",
    "imagen": "img/propuestas/hospital-veterinario-medica-pet.webp"
  },
  {
    "id": "veterinaria-dra-porras",
    "cliente": "Veterinaria Dra. Porras",
    "giro": "Veterinaria de animales exóticos en Apodaca",
    "imagen": "img/propuestas/veterinaria-dra-porras.webp"
  },
  {
    "id": "veterinaria-san-carlos",
    "cliente": "Veterinaria San Carlos",
    "giro": "Veterinaria en Juárez",
    "imagen": "img/propuestas/veterinaria-san-carlos.webp"
  },
  {
    "id": "white-spa-y-salon",
    "cliente": "White Spa y Salón",
    "giro": "Spa y salón en San Nicolás",
    "imagen": "img/propuestas/white-spa-y-salon.webp"
  },
  {
    "id": "veterinaria-ha-del",
    "cliente": "Veterinaria Ha-Del",
    "giro": "Veterinaria y estética en Juárez",
    "imagen": "img/propuestas/veterinaria-ha-del.webp"
  },
  {
    "id": "dental-diagnostic",
    "cliente": "Dental Diagnostic",
    "giro": "Dentista en Monterrey",
    "imagen": "img/propuestas/dental-diagnostic.webp"
  },
  {
    "id": "altum-eventos",
    "cliente": "Altum Eventos",
    "giro": "Salón de eventos en Escobedo",
    "imagen": "img/propuestas/altum-eventos.webp"
  },
  {
    "id": "pink-dream-spa",
    "cliente": "Pink & Dream Spa",
    "giro": "Spa y brunch en Guadalupe",
    "imagen": "img/propuestas/pink-dream-spa.webp"
  },
  {
    "id": "mecanica-el-profe",
    "cliente": "Mecánica El Profe",
    "giro": "Taller mecánico en Apodaca",
    "imagen": "img/propuestas/mecanica-el-profe.webp"
  },
  {
    "id": "taller-bravo-auto-performance",
    "cliente": "Taller Bravo Auto Performance",
    "giro": "Taller mecánico en Monterrey",
    "imagen": "img/propuestas/taller-bravo-auto-performance.webp"
  },
  {
    "id": "gema-eventos",
    "cliente": "Gema Eventos",
    "giro": "Salón de eventos en Apodaca",
    "imagen": "img/propuestas/gema-eventos.webp"
  },
  {
    "id": "pies-de-seda-podologia-integral",
    "cliente": "Pies de Seda, Podología Integral",
    "giro": "Podología en Monterrey Centro",
    "imagen": "img/propuestas/pies-de-seda-podologia-integral.webp"
  },
  {
    "id": "salon-de-eventos-la-cereza",
    "cliente": "Salón de Eventos La Cereza",
    "giro": "Salón de eventos en San Nicolás",
    "imagen": "img/propuestas/salon-de-eventos-la-cereza.webp"
  },
  {
    "id": "go-pets-hospital-veterinario",
    "cliente": "Go Pets Hospital Veterinario",
    "giro": "Veterinaria 24 horas en Apodaca",
    "imagen": "img/propuestas/go-pets-hospital-veterinario.webp"
  },
  {
    "id": "hk-eventos",
    "cliente": "HK Eventos",
    "giro": "Salón de eventos en Guadalupe",
    "imagen": "img/propuestas/hk-eventos.webp"
  },
  {
    "id": "dentista-alejandro-coronado",
    "cliente": "Dentista Alejandro Coronado",
    "giro": "Dentista en San Nicolás",
    "imagen": "img/propuestas/dentista-alejandro-coronado.webp"
  },
  {
    "id": "hospital-veterinario-alfa",
    "cliente": "Hospital Veterinario Alfa",
    "giro": "Veterinaria en Apodaca",
    "imagen": "img/propuestas/hospital-veterinario-alfa.webp"
  },
  {
    "id": "nueva-imagen-eventos",
    "cliente": "Nueva Imagen Eventos",
    "giro": "Salón de eventos en San Nicolás",
    "imagen": "img/propuestas/nueva-imagen-eventos.webp"
  },
  {
    "id": "hospital-veterinario-dr-ravello",
    "cliente": "Hospital Veterinario Dr. Ravello",
    "giro": "Veterinaria en Guadalupe",
    "imagen": "img/propuestas/hospital-veterinario-dr-ravello.webp"
  },
  {
    "id": "altessa-eventos",
    "cliente": "Altessa Eventos",
    "giro": "Salón de eventos en Escobedo",
    "imagen": "img/propuestas/altessa-eventos.webp"
  },
  {
    "id": "santacruz-veterinaria",
    "cliente": "Santacruz Veterinaria",
    "giro": "Veterinaria en Escobedo",
    "imagen": "img/propuestas/santacruz-veterinaria.webp"
  },
  {
    "id": "central-dental",
    "cliente": "Central Dental",
    "giro": "Dentista en Monterrey Centro",
    "imagen": "img/propuestas/central-dental.webp"
  }
];
