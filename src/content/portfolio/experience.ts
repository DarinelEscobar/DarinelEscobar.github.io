import experienceSource from "@data/experience.json";
import type { Language, ProjectData } from "./types";
import { buildProjects, type ProjectTranslation } from "./projectUtils";

const experienceProjects = experienceSource.experience.projects;

const englishTranslations: Record<string, ProjectTranslation> = {
  "University Systems Migration": {
    "name": "UNICACH — University systems migration"
  },
  "Web Platform for Educational Offerings in Chiapas": {
    "name": "COEPES Chiapas — University programs"
  },
  "Administrative System for University Programs": {
    "name": "COEPES Chiapas — Program administration"
  },
  "EZTICKET - Event Ticketing and Access Control Platform": {
    "name": "EZTICKET — Ticket sales and admission"
  },
  "Landing Page for Chiapas Events - Anytime Fitness Tuxtla": {
    "name": "Chiapas Events — Event calendar"
  },
  "AMIFIT Cobro App": {
    "name": "AMIFIT Cobro — Member payments"
  },
  "AMIFIT App": {
    "name": "AMIFIT — Gym management"
  },
  "Lavafy - Professional Car Wash Management Platform": {
    "name": "Lavafy — Car wash management"
  },
  "EcoBrush — POS & CEDIS": { mediaUrls: [undefined, undefined, undefined, undefined, "assets/images/EcoBrush/contributions-en.svg"] },
  "Voldo": { mediaUrls: [undefined, undefined, undefined, undefined, "assets/images/Voldo/contributions-en.svg"] },
  "Resident Check": { mediaUrls: [undefined, undefined, undefined, "assets/images/ResidentCheck/contributions-en.svg"] },
  "IMCHISSA": { mediaUrls: [undefined, undefined, undefined, "assets/images/IMCHISSA/cms-flow-en.svg"] },
  "TuxVentas": { mediaUrls: [undefined, undefined, undefined, undefined, "assets/images/TuxVentas/data-model-en.svg"] },
};

const spanishTranslations: Record<string, ProjectTranslation> = {
  "University Systems Migration": {
    "name": "UNICACH — Migración de sistemas universitarios",
    "Project_Overview": "La UNICACH quería conservar los formularios y reportes que usaban los egresados y el personal. Ejecuté ambas versiones en Docker y comparé las pantallas, los registros en Oracle y los PDF. En el Depósito Dental registré la entrada y la salida de un artículo de prueba y cancelé ambos movimientos para comprobar que el kárdex coincidiera con las existencias.",
    "description": "Migré tres aplicaciones de la UNICACH de CodeIgniter 3 a CodeIgniter 4 con PHP 8.4 y verifiqué que los procesos principales generaran los mismos registros y reportes.",
    "role": "Desarrollador PHP",
    "technologies": {
      "Backend": [
        "PHP 8.4",
        "CodeIgniter 3",
        "CodeIgniter 4"
      ],
      "Base de datos": [
        "Oracle"
      ],
      "Pruebas y herramientas": [
        "PHPUnit",
        "Docker",
        "Git",
        "Bitbucket"
      ]
    },
    "responsibilities": [
      "Migré la encuesta de Egresados desde el acceso con correo institucional hasta la actualización de datos y la generación de la constancia en PDF.",
      "Adapté los cuestionarios de localización y trayectoria laboral del Padrón de Egreso, la asignación de folios y la reimpresión de constancias.",
      "Migré las entradas, salidas y cancelaciones del inventario del Depósito Dental, junto con los reportes en PDF y Excel."
    ],
    "achievements": [
      "Confirmé que las respuestas JSON de los ocho catálogos de Egresados coincidían en los 34 casos de prueba. También revisé el orden de las opciones y las selecciones guardadas.",
      "Verifiqué con Oracle el registro de licenciatura desde el inicio de sesión hasta la generación de la constancia. El Padrón de Egreso pasó las 94 pruebas locales.",
      "Corregí el cálculo del saldo inicial del kárdex por artículo. Los saldos iniciales y finales coincidieron con el reporte anterior en los 17 casos con movimientos."
    ],
    "quick_view": {
      "summary": "Migré a CodeIgniter 4 tres sistemas con Oracle para encuestas de egresados, registros de egreso e inventario dental.",
      "impact_label": "CodeIgniter 3 → 4"
    },
    "mediaDescriptions": [
      "Acceso a la encuesta de Egresados con correo institucional en CodeIgniter 4.",
      "Cuestionario de trayectoria laboral del Padrón de Egreso con una pregunta que depende de la respuesta de prueba.",
      "Registro de una salida del Depósito Dental con almacén y cliente de prueba.",
      "Vale de salida en PDF por tres unidades de un artículo de prueba.",
      "Reporte de existencias por almacén y partida con opciones de descarga en PDF y Excel."
    ]
  },
  "FREX Club": {
    "Project_Overview": "Fui el único desarrollador independiente del proyecto, desde la definición del alcance hasta la entrega técnica. En la primera versión, el personal registraba las compras y los canjes en caja. Los clientes podían consultar sus beneficios por comercio. Más adelante incorporé promociones generales y de cumpleaños. El trabajo presentado abarca de junio a septiembre de 2026. Las capturas y el video promocional conceptual se prepararon en octubre de 2026 con datos de demostración.",
    "description": "Desarrollé el panel de administración en Laravel, la API REST protegida y la billetera en Flutter para consultar puntos, canjear recompensas y recibir promociones.",
    "role": "Desarrollador independiente full stack",
    "technologies": {
      "Móvil": [
        "Flutter",
        "Dart"
      ],
      "Frontend": [
        "Laravel Blade",
        "Livewire 3",
        "Tailwind CSS",
        "Vite"
      ],
      "Backend": [
        "PHP",
        "Laravel 10",
        "Laravel Sanctum",
        "API REST"
      ],
      "Base de datos": [
        "MySQL"
      ],
      "Herramientas": [
        "Git",
        "Composer",
        "Emulador Android"
      ]
    },
    "responsibilities": [
      "Definí los permisos de la plataforma, los negocios, el personal y los clientes. La primera versión mantuvo la operación en caja y la activación de suscripciones en manos del personal.",
      "Modelé una cuenta por cliente con membresías, tarjetas, saldos y catálogos de recompensas independientes para cada comercio.",
      "Implementé la acumulación de puntos y los canjes asistidos. Registré los ajustes y las reversiones como movimientos nuevos para conservar el historial.",
      "Conecté el panel y la billetera mediante la API e implementé el acceso por enlace y el almacenamiento seguro de la sesión.",
      "Vinculé la configuración de promociones del negocio con las ofertas que aparecen en la app.",
      "Documenté los contratos de la API, la arquitectura, la operación y la entrega técnica."
    ],
    "achievements": [
      "Entregué el panel y la app conectados. Cada cliente puede usar varias tarjetas sin mezclar puntos ni beneficios de distintos negocios.",
      "El personal puede rastrear las compras, los canjes y las correcciones en el historial de puntos.",
      "Documenté las promociones y usé un video conceptual para explicar el producto a empresas interesadas."
    ],
    "quick_view": {
      "summary": "Cada negocio administra su programa de lealtad y los clientes reúnen sus tarjetas y beneficios en una sola app.",
      "impact_label": "Web y móvil",
      "stack_highlights": [
        "Laravel",
        "Flutter",
        "MySQL"
      ]
    },
    "mediaDescriptions": [
      "Portada de FREX Club con el panel del negocio y la billetera del cliente. Los datos son de demostración.",
      "Video promocional conceptual V6.2 de octubre de 2026, con la voz de la versión 6. La narración en español y los subtítulos en inglés explican las recompensas, los puntos y el canje asistido mediante interfaces ilustrativas.",
      "Tarjetas de varios comercios en una misma billetera, cada una con su marca, saldo y beneficios.",
      "El cliente muestra su código QR en tienda para que el personal identifique la membresía. El código está protegido en la imagen pública.",
      "Ejemplo de una compra de $950 MXN que genera 95 puntos según la regla del negocio.",
      "Tarjeta con un saldo de 566 puntos y el historial de movimientos recientes.",
      "Costo en puntos y avance hacia cada recompensa. El cliente solicita el beneficio en la app y el personal completa el canje en tienda.",
      "El negocio configura la imagen, el beneficio y las condiciones de la promoción.",
      "La app muestra el comercio, el beneficio y las condiciones de la promoción al cliente.",
      "Panel de compras mensuales, clasificaciones y saldos. Todas las cifras son de demostración y no representan resultados comerciales medidos."
    ]
  },
  "Web Platform for Educational Offerings in Chiapas": {
    name: "COEPES Chiapas — Oferta universitaria",
    Project_Overview:
      "Para comparar opciones de distintas universidades, los estudiantes necesitan consultar los mismos datos de cada carrera. Organicé los requisitos, los costos y la información de contacto en fichas con una estructura común. Desde ahí pueden descargar planes de estudio y configurar recordatorios.",
    description:
      "Desarrollé la consulta pública de programas universitarios con filtros, fichas de admisión y desglose de costos.",
    role: "Desarrollador full stack",
    technologies: {
      Frontend: ["React", "Vite", "Tailwind CSS"],
      Backend: ["PHP", "CodeIgniter 4"],
      Herramientas: ["shadcn/ui", "Framer Motion", "Postman", "Eraser.io"],
      "Gestión de proyectos": ["Jira", "GitHub"]
    },
    responsibilities: [
      "Construí la interfaz con React y Vite.",
      "Desarrollé las API REST con PHP y CodeIgniter 4, protegí las rutas y apliqué funciones hash a las contraseñas.",
      "Diseñé las consultas de estadísticas públicas y las operaciones administrativas.",
      "Implementé la paginación para consultar más de 1,000 registros del catálogo universitario por grupos.",
      "Normalicé los datos de las instituciones para facilitar la comparación de programas.",
      "Habilité la descarga de planes de estudio y perfiles institucionales en PDF.",
      "Incorporé recordatorios de inscripciones y exámenes.",
    ],
    achievements: [
      "El catálogo público reúne la oferta de distintas instituciones en una sola búsqueda.",
      "Los estudiantes pueden guardar programas en favoritos y conservar una copia de la información académica."
    ],
    quick_view: {
      summary:
        "Los estudiantes pueden comparar carreras en Chiapas, revisar costos y requisitos de admisión y guardar sus favoritas.",
      impact_label: "Catálogo universitario",
    },
    mediaDescriptions: [
      "Programas universitarios guardados en favoritos.",
      "Ficha de un programa universitario en modo oscuro.",
      "Ficha de un programa universitario en modo claro.",
      "Página principal con la oferta de programas universitarios.",
      "Barra lateral con los programas favoritos.",
    ],
  },
  "Administrative System for University Programs": {
    name: "COEPES Chiapas — Administración de programas",
    Project_Overview:
      "El equipo administrativo necesitaba mantener actualizada la información del catálogo público. Integré la vista pública de React en el proyecto de CodeIgniter y adapté el panel para que el personal pudiera crear, editar y eliminar registros sin conocimientos técnicos.",
    description:
      "Desarrollé el panel donde las universidades gestionan sedes, programas y promociones y consultan estadísticas de uso.",
    role: "Desarrollador full stack",
    technologies: {
      Frontend: ["HTML", "CSS", "JavaScript", "Bootstrap", "React", "Vite"],
      Backend: ["PHP", "CodeIgniter 4"],
      "Base de datos": ["MySQL"],
      Arquitectura: ["MVC (modelo-vista-controlador)"],
      API: ["API REST"],
      "Gestión de proyectos": ["Jira", "GitHub"],
      Herramientas: ["Postman", "Eraser.io"]
    },
    responsibilities: [
      "Desarrollé el backend en CodeIgniter 4 con la arquitectura modelo-vista-controlador.",
      "Diseñé una interfaz adaptable y accesible con Bootstrap.",
      "Creé API REST protegidas para registrar y consultar datos.",
      "Integré la vista pública precompilada de React y combiné Bootstrap y Tailwind CSS en el mismo proyecto.",
      "Implementé reportes de actividad y visitas por universidad.",
      "Habilité la gestión de programas, promociones y actualizaciones de cada institución.",
      "Revisé la precisión y vigencia de los datos publicados.",
      "Analicé las métricas de uso y recogí comentarios de los usuarios para mejorar la interfaz.",
    ],
    achievements: [
      "Las instituciones pueden mantener sus fichas y programas desde un solo panel.",
      "Los reportes permiten consultar las visitas de cada universidad y filtrar las estadísticas de uso."
    ],
    quick_view: {
      summary:
        "El personal universitario actualiza la oferta académica y consulta las visitas que recibe cada institución.",
      impact_label: "Gestión académica",
    },
    mediaDescriptions: [
      "Inicio de sesión del personal administrativo.",
      "Panel con estadísticas de uso y actividad de los usuarios.",
      "Desglose de las estadísticas de la plataforma.",
      "Vista completa del panel de estadísticas con opciones de filtrado.",
      "Ventana con la lista de sedes disponibles.",
      "Mapa de las sedes universitarias.",
    ],
  },
  "EZTICKET - Event Ticketing and Access Control Platform": {
    name: "EZTICKET — Venta de boletos y control de acceso",
    Project_Overview:
      "Los organizadores configuran el recinto y el precio por zona o asiento. Mientras el cliente paga, el sistema mantiene su reserva. Si el pago vence o falla, libera los lugares. El personal de acceso valida los boletos y los organizadores pueden seguir la asistencia durante el evento.",
    description:
      "Desarrollé herramientas para publicar eventos, vender boletos y validar entradas en tiempo real. La plataforma conecta el catálogo público, el panel de organización y el lector de códigos QR.",
    role: "Desarrollador full stack",
    technologies: {
      Frontend: ["Laravel Blade", "Livewire 3", "Tailwind CSS", "Flowbite", "JavaScript", "Vite"],
      Backend: ["PHP 8.1", "Laravel 10", "MySQL"],
      Herramientas: ["Mercado Pago SDK", "Endroid QR Code", "Dompdf", "PhpSpreadsheet", "Composer", "Git"],
      "Gestión de proyectos": ["Bitbucket"]
    },
    responsibilities: [
      "Implementé el catálogo de eventos y la compra por zona o asiento asignado.",
      "Desarrollé el panel para gestionar artistas, recintos, filas, asientos, eventos, compras, identidad visual y documentos legales.",
      "Integré Mercado Pago y procesé sus notificaciones de pago para actualizar las reservas.",
      "Generé boletos digitales con código QR para compras aprobadas e implementé la validación en los accesos.",
      "Preparé reportes de ventas y asistencia con exportación a Excel.",
      "Implementé una fila virtual que comprueba periódicamente la actividad de los usuarios y la disponibilidad de boletos.",
      "Modelé los datos de eventos, recintos, boletos, validaciones, actividad de usuarios y compras.",
    ],
    achievements: [
      "El proceso conecta la publicación del evento con la venta, la emisión de boletos y la validación en el recinto.",
      "Las reservas vencidas o fallidas devuelven los asientos al inventario de forma automática.",
      "El equipo puede controlar el acceso a la compra durante picos de demanda y consultar ventas y asistencia en vivo."
    ],
    quick_view: {
      summary:
        "Los asistentes eligen asiento, pagan con Mercado Pago y presentan un boleto digital con código QR al entrar.",
      impact_label: "Pagos y acceso con QR",
    },
    mediaDescriptions: [
      "Ficha pública del evento con fecha, recinto y opción de compra.",
      "Resumen de boletos y total a pagar con Mercado Pago.",
      "Panel de administración con accesos a artistas, recintos, eventos, usuarios, compras y documentos legales.",
      "Configuración de precios, logística y disponibilidad de boletos.",
      "Panel de ventas, entradas validadas, ocupación del recinto y registros de compra.",
      "Lector de códigos QR para validar boletos en tiempo real."
    ],
  },
  "Landing Page for Chiapas Events - Anytime Fitness Tuxtla": {
    name: "Chiapas Events — Agenda de actividades",
    Project_Overview:
      "El sitio organiza las actividades por categoría y explica los beneficios de participar. Un carrusel destaca los eventos y una galería permite explorar las imágenes desde distintas pantallas.",
    description:
      "Diseñé y desarrollé la página de Chiapas Events para presentar los próximos eventos de Anytime Fitness Tuxtla.",
    role: "Desarrollador frontend",
    technologies: {
      Frontend: ["React", "Vite", "Tailwind CSS"],
      Herramientas: ["shadcn/ui", "Framer Motion", "Figma"],
      "Gestión de proyectos": ["GitHub"]
    },
    responsibilities: [
      "Organicé las secciones y adapté el diseño a la identidad de la marca.",
      "Ajusté la distribución para computadoras y dispositivos móviles.",
      "Integré el carrusel de eventos y sus transiciones animadas.",
      "Optimicé las imágenes para reducir el tiempo de carga.",
      "Construí componentes reutilizables con Tailwind CSS y shadcn/ui.",
      "Revisé los textos con el cliente para reflejar sus objetivos de comunicación.",
    ],
    achievements: [
      "Anytime Fitness Tuxtla contó con una página para promocionar sus eventos en línea.",
      "Los usuarios destacaron la sencillez de la navegación."
    ],
    quick_view: {
      summary:
        "Una página para descubrir actividades culturales, recreativas y deportivas en Chiapas desde el celular o la computadora.",
      impact_label: "Página de eventos",
    },
    mediaDescriptions: [
      "Página de inicio de Chiapas Events.",
      "Encabezado móvil con la opción de consultar los próximos eventos en Chiapas.",
      "Sección de ventajas con iconos de innovación, calidad, experiencia y soporte en la vista móvil.",
      "Pie de página móvil con logotipos, enlaces legales y redes sociales.",
    ],
  },
  "AMIFIT Cobro App": {
    name: "AMIFIT Cobro — Pagos de socios",
    Project_Overview:
      "La aplicación reúne inscripciones, mensualidades, pases y llaveros de acceso. En React, separé la información del socio, el código QR y el resumen del pago en componentes reutilizables. El backend valida los datos de cada operación y Stripe procesa el cobro.",
    description:
      "Desarrollé la aplicación de cobro de Anytime Fitness Tuxtla para que los socios puedan gestionar sus pagos desde el celular o la computadora.",
    role: "Desarrollador full stack",
    technologies: {
      Frontend: ["React", "Tailwind CSS"],
      Backend: ["PHP", "CodeIgniter 4"],
      Herramientas: ["Stripe", "react-qr-code", "Material-UI"],
      "Gestión de proyectos": ["GitHub"]
    },
    responsibilities: [
      "Diseñé los pasos de pago para mensualidades, pases y llaveros de acceso.",
      "Integré la API de Stripe para procesar los cobros.",
      "Implementé la generación y lectura de códigos QR.",
      "Desarrollé los componentes CardQR y SocioInfo y las vistas de resumen del pago.",
      "Refactoricé las rutas de la API que validan los llaveros y las mensualidades.",
      "Adapté la interfaz a distintos tamaños de pantalla y revisé su accesibilidad.",
    ],
    achievements: [
      "Desplegamos una versión funcional de la aplicación de cobro en menos de una semana.",
      "La integración de códigos QR y Stripe permite completar el pago de la mensualidad y consultar su confirmación.",
      "La compra y la validación de llaveros de acceso se gestionan desde la misma aplicación."
    ],
    quick_view: {
      summary:
        "Los socios se inscriben, pagan mensualidades y compran llaveros de acceso mediante Stripe y códigos QR.",
      impact_label: "Cobros con Stripe",
    },
    mediaDescriptions: [
      "Página principal de AMIFIT Cobro.",
      "Formulario de inscripción para nuevos socios.",
      "Pantalla de pago de la mensualidad.",
      "Pago de la mensualidad con Stripe.",
      "Menú de registro, clases, mensualidades, promociones y compra de llaveros.",
      "Confirmación del pago de la mensualidad.",
    ],
  },
  "AMIFIT App": {
    name: "AMIFIT — Gestión del gimnasio",
    Project_Overview:
      "Anytime Fitness Tuxtla necesitaba coordinar la venta de llaveros con el cobro de las mensualidades. La aplicación usa enlaces de Stripe para los pagos en línea y envía confirmaciones por correo. Las vistas de Bootstrap se adaptan a distintas pantallas.",
    description:
      "Desarrollé en CodeIgniter 4 las funciones que validan compras, actualizan inventario y mantienen pagos en espera durante los cierres del gimnasio.",
    role: "Desarrollador full stack",
    technologies: {
      Frontend: ["Bootstrap 5"],
      Backend: ["PHP", "CodeIgniter 4", "MySQL"],
      Herramientas: ["Stripe PHP", "PHPMailer", "Postman"],
      "Gestión de proyectos": ["GitHub"]
    },
    responsibilities: [
      "Implementé las rutas para iniciar, verificar y cancelar pagos con Stripe.",
      "Desarrollé MensualidadController para validar pagos, registrar compras y enviar correos.",
      "Creé el modelo PagosStandby para gestionar los pagos durante los cierres del gimnasio.",
      "Añadí controles para validar existencias y descontar los llaveros vendidos.",
      "Unifiqué las respuestas JSON, el manejo de errores y los encabezados CORS.",
      "Configuré las variables de entorno y reorganicé los modelos para facilitar su mantenimiento.",
    ],
    achievements: [
      "El gimnasio puede definir el concepto del cobro en Stripe según el producto y dejar pagos en espera.",
      "El inventario admite llaveros, toallas y cordones.",
      "PHPMailer envía las confirmaciones de compra de forma automática."
    ],
    quick_view: {
      summary:
        "El gimnasio gestiona membresías, cobros mensuales, existencias de llaveros de acceso y confirmaciones por correo.",
      impact_label: "Membresías e inventario",
    },
    mediaDescriptions: ["Inicio de sesión de AMIFIT."],
  },
  AEROBALAM: {
    Project_Overview:
      "El personal consulta horarios y pasajeros en FullCalendar y administra usuarios y destinos con DataTables. Los permisos dependen del rol de cada cuenta. Bootstrap adapta las vistas a distintas pantallas y SweetAlert2 muestra avisos al usuario.",
    description:
      "Desarrollé el panel de reservas de AEROBALAM en CodeIgniter 4, con un calendario de vuelos, destinos, cuentas y cupones.",
    role: "Desarrollador full stack",
    technologies: {
      Frontend: ["Bootstrap 5", "FullCalendar", "DataTables", "SweetAlert2"],
      Backend: ["PHP", "CodeIgniter 4", "MySQL"],
      Herramientas: ["Composer", "PHPMailer"],
      "Gestión de proyectos": ["GitHub"]
    },
    responsibilities: [
      "Integré el calendario de vuelos con vistas de horarios y pasajeros.",
      "Implementé la creación, consulta, edición y eliminación de usuarios con DataTables.",
      "Habilité la creación, edición, activación y desactivación de destinos.",
      "Implementé la validación, activación y desactivación de cupones.",
      "Diseñé las ventanas de diálogo del panel con Bootstrap.",
      "Configuré los controladores, modelos y rutas de la API.",
    ],
    achievements: [
      "El calendario muestra los detalles de cada vuelo en tiempo real.",
      "El personal puede mantener los registros de usuarios, destinos y cupones desde el panel.",
      "El despliegue de una versión funcional del sistema de reservas tomó una semana."
    ],
    quick_view: {
      summary:
        "El equipo gestiona vuelos, horarios y cupones desde un panel conectado con la compra de boletos.",
      impact_label: "Reservas de vuelos",
    },
    mediaDescriptions: ["Panel principal de AEROBALAM.", "Pantalla de compra de boletos de avión."],
  },
  "Lavafy - Professional Car Wash Management Platform": {
    name: "Lavafy — Gestión de autolavados",
    Project_Overview:
      "Lavafy permite que varios negocios operen en la misma plataforma. La agenda combina la disponibilidad del personal, los días de descanso y la duración de cada servicio. Las vistas y los permisos cambian según la función del administrador, el encargado, el lavador o el cliente.",
    description:
      "Desarrollé en Laravel y Livewire las funciones de agenda, pagos y seguimiento de servicios para autolavados en Chiapas.",
    role: "Desarrollador full stack",
    technologies: {
      Frontend: ["Laravel Blade", "Livewire 3", "Tailwind CSS 3", "Flowbite", "Alpine.js"],
      Backend: ["Laravel 10", "PHP 8.1", "MySQL", "Mercado Pago SDK", "Laravel Sanctum"],
      Herramientas: ["Vite", "Composer", "Git", "Puppeteer", "Pest"],
      "Gestión de proyectos": ["Metodología ágil", "GitHub Issues"]
    },
    responsibilities: [
      "Diseñé la arquitectura en Laravel y Livewire y trabajé en el rendimiento y la optimización para buscadores.",
      "Implementé el control de acceso por roles para cada tipo de usuario.",
      "Integré la API de Mercado Pago y sus notificaciones de pago en tiempo real.",
      "Creé el panel móvil para que los lavadores gestionaran sus tareas.",
      "Desarrollé el algoritmo que calcula los horarios disponibles.",
    ],
    achievements: [
      "Los clientes pueden reservar y pagar el servicio desde la misma plataforma.",
      "El esquema de datos vincula cada reserva con el cliente y la operación del personal.",
      "Los encargados pueden seguir el estado de los servicios en tiempo real."
    ],
    quick_view: {
      summary:
        "Los clientes reservan un lavado y pagan en línea. El personal consulta las citas y actualiza las tareas desde el celular.",
      impact_label: "Reservas y pagos",
    },
    mediaDescriptions: [
      "Panel de administración con indicadores y actividad reciente.",
      "Reportes de actividad del negocio.",
      "Configuración general y preferencias de la plataforma.",
      "Página del cliente para elegir un servicio de lavado.",
      "Vehículos registrados en la cuenta del cliente.",
      "Inicio de sesión desde un teléfono.",
      "Panel del encargado para supervisar la operación diaria.",
      "Panel móvil con las tareas del lavador.",
    ],
  },

  "EcoBrush — POS & CEDIS": {
    "technologies": {
      "Backend": ["Laravel 10", "PHP"],
      "Frontend": ["Livewire 3", "Blade"],
      "Base de datos": ["MySQL"]
    },
    "Project_Overview": "El centro de distribución (CEDIS) mantiene el catálogo maestro que las tiendas usan para pedir mercancía y dar de alta productos. Mi trabajo consistió en conservar los identificadores de cada producto al sincronizarlo con el punto de venta (POS).",
    "description": "Trabajé en dos aplicaciones existentes de EcoBrush. Integré los datos de productos y pedidos y revisé los cálculos del carrito.",
    "role": "Desarrollador de soporte y mejoras",
    "responsibilities": [
      "Integré el catálogo maestro del CEDIS en los pedidos y las altas del POS, respetando los códigos de producto y SKU.",
      "Revisé las validaciones de abastecimiento, los cálculos de cobro y la sincronización de productos.",
      "Di soporte a cotizaciones, garantías y documentos de servicio, incluida la corrección de registros anteriores."
    ],
    "achievements": [
      "El punto de venta verifica que los importes sean numéricos antes de calcular el precio por color de cada artículo."
    ],
    "client": "EcoBrush",
    "quick_view": {
      "summary": "Conecté el catálogo del centro de distribución con los puntos de venta de las tiendas y corregí validaciones de cobro.",
      "impact_label": "Distribución y venta en tienda"
    },
    "mediaDescriptions": [
      "Portada conceptual de EcoBrush creada para el portafolio. No es una captura del producto.",
      "Catálogo con precios de muestra y etiquetas de documentos ilustrativas.",
      "Carrito del punto de venta con artículos y totales de ejemplo en una captura local.",
      "Cotización ilustrativa con artículos y totales añadidos a la vista local.",
      "Diagrama de mis aportaciones al catálogo, al cobro y al soporte. No es una pantalla del producto."
    ]
  },
  "Resident Check": {
    "technologies": {
      "Backend": ["Laravel", "PHP"],
      "Base de datos": ["MySQL"],
      "Frontend": ["JavaScript"],
      "Documentos": ["PDF"]
    },
    "Project_Overview": "Los residentes necesitaban recuperar su contraseña y consultar sus estados de cuenta desde el teléfono. Mi intervención abarcó el envío de enlaces de recuperación, la generación de documentos PDF y las descargas de reportes y códigos QR.",
    "description": "En una plataforma de gestión residencial ya en uso, trabajé en el acceso de residentes e invitados y en la consulta de reportes desde el celular.",
    "role": "Desarrollador de soporte y mejoras",
    "responsibilities": [
      "Implementé el envío de enlaces de recuperación con caducidad por correo y corregí la sincronización de contraseñas de invitados.",
      "Generé estados de cuenta en PDF y añadí la descarga de reportes.",
      "Corregí las descargas de códigos QR y reportes en iOS y amplié los datos que procesan las notificaciones."
    ],
    "achievements": [
      "Los residentes pueden revisar su estado de cuenta en pantalla antes de descargar el PDF."
    ],
    "client": "Resident Check",
    "quick_view": {
      "summary": "Implementé la recuperación de acceso y la vista previa de estados de cuenta. También corregí las descargas en iOS.",
      "impact_label": "Acceso y reportes"
    },
    "mediaDescriptions": [
      "Portada conceptual de Resident Check creada para el portafolio. No es una captura del producto.",
      "Página de inicio del sitio oficial de Resident Check.",
      "Estado de cuenta con registros residenciales ficticios.",
      "Diagrama de mis aportaciones documentadas a Resident Check. No es una pantalla del producto.",
      "Captura local de la recuperación de contraseña. No se envió ningún correo."
    ]
  },
  "IMCHISSA": {
    "technologies": {
      "Backend": ["Laravel", "PHP"],
      "Frontend": ["Livewire", "Blade", "JavaScript"],
      "Base de datos": ["MySQL"]
    },
    "Project_Overview": "Las páginas de remolques, rampas y servicios muestran información que el personal administra desde un gestor de contenidos (CMS). Mi participación incluyó el catálogo, la publicación de archivos y los datos de las solicitudes de cotización.",
    "description": "Trabajé en el sitio y el panel de IMCHISSA para que el personal pudiera editar secciones, imágenes y fichas de producto.",
    "role": "Desarrollador full stack (trabajo en equipo)",
    "responsibilities": [
      "Conecté el CMS con las secciones de inicio, empresa, remolques, rampas, servicios y contacto.",
      "Trabajé en el catálogo, los datos de cotización, las validaciones, las migraciones y la carga inicial de datos.",
      "Implementé la carga de archivos y la gestión de recursos públicos."
    ],
    "achievements": [
      "Las secciones públicas muestran el contenido que el personal edita en el panel.",
      "Añadí pruebas funcionales para comprobar la integración del catálogo con el CMS."
    ],
    "client": "IMCHISSA",
    "quick_view": {
      "summary": "Como parte del equipo, conecté el gestor de contenidos con las páginas públicas de productos y servicios.",
      "impact_label": "Sitio web y CMS"
    },
    "mediaDescriptions": [
      "Portada conceptual de IMCHISSA creada para el portafolio. No es una captura del producto.",
      "Página de inicio del sitio oficial de IMCHISSA.",
      "Sección de rampas hidráulicas del sitio oficial.",
      "Diagrama conceptual de la conexión entre el CMS y el sitio. No es una captura del panel.",
      "Editor de la página de inicio en una demostración local con una cuenta ficticia de administrador.",
      "Sección de remolques del sitio oficial."
    ]
  },
  "TuxVentas": {
    "technologies": {
      "Backend": ["Laravel 10", "PHP", "Laravel Sanctum"],
      "Base de datos": ["MySQL"],
      "Frontend": ["Livewire 3"]
    },
    "Project_Overview": "Cada anuncio se relaciona con un vendedor, una categoría y las consultas de los interesados. Trabajé en esas relaciones y en las reglas que permiten abrir y cerrar conversaciones, recibir notificaciones y dejar reseñas.",
    "description": "Mi aportación principal fue el backend de TuxVentas, desde la publicación de anuncios hasta las conversaciones entre compradores y vendedores.",
    "role": "Desarrollador backend, base de datos y lógica de negocio",
    "responsibilities": [
      "Implementé las estructuras de datos para usuarios, anuncios, categorías, conversaciones y reseñas.",
      "Colaboré en la interfaz de códigos QR de los anuncios, el manejo de imágenes y las reglas de acceso.",
      "Trabajé en las notificaciones, la moderación y las validaciones de autenticación."
    ],
    "achievements": [
      "Implementé la aceptación y el cierre de conversaciones y contribuí a la actualización de las notificaciones."
    ],
    "client": "TuxVentas",
    "quick_view": {
      "summary": "Modelé los datos de anuncios, conversaciones y reseñas de una plataforma de compraventa.",
      "impact_label": "Backend y datos"
    },
    "mediaDescriptions": [
      "Portada conceptual de TuxVentas creada para el portafolio. No es una captura del producto.",
      "Catálogo ilustrativo con anuncios de ejemplo editados.",
      "Detalle de un anuncio con descripción y galería editadas para la demostración.",
      "Preguntas y respuestas ficticias añadidas a la vista local.",
      "Modelo de datos simplificado a partir de la documentación y la implementación del proyecto."
    ]
  },
  "Voldo": {
    "technologies": {
      "Backend": ["Laravel", "PHP"],
      "Frontend": ["Livewire", "Blade"],
      "Base de datos": ["MySQL"]
    },
    "Project_Overview": "El trabajo se concentró en los archivos que acompañan una venta. Modifiqué la base de datos y los formularios de clientes y órdenes, y adapté la pantalla donde el personal valida los pedidos.",
    "description": "Realicé cambios puntuales en una aplicación de ventas existente para gestionar documentos e imágenes desde las fichas de clientes y los pedidos.",
    "role": "Desarrollador de software (mantenimiento puntual)",
    "responsibilities": [
      "Añadí una migración y modifiqué el modelo y el controlador para guardar documentos de clientes.",
      "Integré la gestión de documentos en los formularios de clientes y órdenes de venta.",
      "Colaboré en la gestión de imágenes de ventas y ajusté el diseño de la pantalla de validación de pedidos."
    ],
    "achievements": [
      "El personal puede gestionar los archivos vinculados a cada cliente y orden desde los formularios existentes."
    ],
    "client": "Voldo",
    "quick_view": {
      "summary": "Añadí funciones para guardar documentos de clientes y gestionar archivos vinculados a órdenes de venta.",
      "impact_label": "Documentos de venta"
    },
    "mediaDescriptions": [
      "Portada conceptual de Voldo creada para el portafolio. No es una captura del producto.",
      "Lista de clientes con datos de contacto ficticios.",
      "Ejemplo de documento de cliente. El nombre del archivo y el estado de carga se editaron para la imagen.",
      "Cotización ilustrativa con equipo y estado de ejemplo.",
      "Diagrama de mis aportaciones a los documentos de clientes y las órdenes de venta. No es una pantalla del producto."
    ]
  },
};

export const experienceContent: Record<Language, ProjectData[]> = {
  en: buildProjects(experienceProjects, englishTranslations, "experience"),
  es: buildProjects(experienceProjects, spanishTranslations, "experience"),
};
