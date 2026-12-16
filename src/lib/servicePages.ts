import type { LucideIcon } from "lucide-react";
import {
  AppWindow,
  Bot,
  Cable,
  Cloud,
  Cpu,
  DatabaseBackup,
  FileLock,
  Gauge,
  Globe,
  HardDrive,
  KeyRound,
  Laptop,
  LineChart,
  Lock,
  Mail,
  Network,
  Plug,
  Printer,
  RefreshCw,
  Router,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  Wifi,
  Workflow,
  Wrench,
} from "lucide-react";

export type ServicePage = {
  path: string;
  /** Título de la tarjeta en Services: prellena el formulario de contacto. */
  service: string;
  /** Nombre corto para menús y enlaces. */
  label: string;
  title: string;
  description: string;
  keywords: string[];
  eyebrow: string;
  heading: string;
  highlight: string;
  intro: string;
  chips: string[];
  /** Señales de que el cliente necesita el servicio. */
  pains: string[];
  includes: { icon: LucideIcon; title: string; text: string }[];
  steps: { title: string; text: string }[];
  faqs: { question: string; answer: string }[];
  cta: { title: string; text: string; whatsapp: string };
  /** Rutas de servicios relacionados. */
  related: string[];
};

export const servicePages: ServicePage[] = [
  {
    path: "/mantenimiento-de-computadoras",
    service: "Soporte a Hardware",
    label: "Mantenimiento de Computadoras",
    title: "Mantenimiento y Reparación de Computadoras en Panamá",
    description:
      "Mantenimiento preventivo y reparación de computadoras, laptops, servidores e impresoras para empresas en Panamá. Visita en sitio o soporte remoto, con el costo claro antes de empezar.",
    keywords: [
      "mantenimiento de computadoras Panama",
      "reparacion de computadoras Panama",
      "tecnico de computadoras Panama",
      "mantenimiento preventivo empresas Panama",
      "reparacion de laptops Panama",
    ],
    eyebrow: "Hardware y software",
    heading: "Computadoras que funcionan",
    highlight: "todos los días",
    intro:
      "Revisamos, limpiamos, reparamos y actualizamos los equipos de tu oficina para que no te fallen en el peor momento. Si la falla se puede resolver a distancia, lo hacemos por soporte remoto; si no, vamos a tu oficina.",
    chips: ["Visita en sitio", "Soporte remoto", "Empresas y hogares"],
    pains: [
      "Las computadoras tardan minutos en encender o abrir programas.",
      "La impresora deja de funcionar cada semana.",
      "Un equipo se reinicia solo o hace ruidos extraños.",
      "Nadie sabe cuándo fue el último mantenimiento.",
    ],
    includes: [
      { icon: Wrench, title: "Mantenimiento preventivo", text: "Limpieza interna, revisión de temperatura, discos y ventiladores para alargar la vida del equipo." },
      { icon: Cpu, title: "Reparación y repuestos", text: "Diagnóstico de fallas y cambio de piezas: discos, memoria, fuentes, pantallas y teclados." },
      { icon: Gauge, title: "Equipos más rápidos", text: "Cambio a discos SSD, ampliación de memoria y limpieza de programas que sobran." },
      { icon: Laptop, title: "Windows y programas", text: "Instalación, actualización y configuración de Windows, Office y los programas de tu negocio." },
      { icon: Printer, title: "Impresoras y periféricos", text: "Instalación en red, controladores, escáneres y equipos de punto de venta." },
      { icon: HardDrive, title: "Respaldo antes de tocar", text: "Antes de reparar respaldamos tu información para que no pierdas nada." },
    ],
    steps: [
      { title: "Nos cuentas la falla", text: "Por WhatsApp, llamada o el formulario. Una foto ayuda mucho." },
      { title: "Probamos a distancia", text: "Si se puede resolver por soporte remoto, nos conectamos de forma segura." },
      { title: "Visita en sitio", text: "Si hace falta ir, coordinamos la visita y te decimos el costo antes." },
      { title: "Informe y seguimiento", text: "Te explicamos qué se hizo y qué conviene revisar más adelante." },
    ],
    faqs: [
      {
        question: "¿Cuánto cuesta el mantenimiento de una computadora?",
        answer:
          "Las consultas técnicas empiezan desde B/. 35. El costo final depende del equipo y de lo que haya que hacer; siempre te lo decimos antes de empezar.",
      },
      {
        question: "¿Cuánto tardan en llegar a mi oficina?",
        answer:
          "Las visitas en sitio se atienden en 12 a 24 horas, según la distancia. Si la falla se puede resolver por soporte remoto, te atendemos a distancia en ese caso.",
      },
      {
        question: "¿Cada cuánto se debe hacer mantenimiento preventivo?",
        answer:
          "Para una oficina, lo recomendable es una o dos veces al año, o más seguido si los equipos están en un lugar con polvo o calor.",
      },
      {
        question: "¿Pierdo mi información si reparan la computadora?",
        answer:
          "No. Antes de cualquier reparación respaldamos tus archivos y te confirmamos que todo quedó igual al entregar el equipo.",
      },
    ],
    cta: {
      title: "¿Una computadora te está dando problemas?",
      text: "Cuéntanos qué pasa y te decimos si lo resolvemos a distancia o en tu oficina, con el costo antes de empezar.",
      whatsapp: "Hola SFR, necesito mantenimiento o reparación de una computadora. El problema es: ",
    },
    related: ["/redes-y-cableado-estructurado", "/seguridad-informatica", "/soporte-remoto-panama"],
  },
  {
    path: "/redes-y-cableado-estructurado",
    service: "Soporte a Redes",
    label: "Redes y Cableado",
    title: "Redes, WiFi y Cableado Estructurado en Panamá",
    description:
      "Instalación y soporte de redes LAN, WiFi empresarial y cableado estructurado para oficinas en Panamá. Internet estable en toda la oficina, con el costo claro antes de empezar.",
    keywords: [
      "cableado estructurado Panama",
      "redes empresariales Panama",
      "instalacion de redes Panama",
      "WiFi empresarial Panama",
      "soporte de redes Panama",
    ],
    eyebrow: "Redes · WiFi · Cableado",
    heading: "Internet estable",
    highlight: "en toda tu oficina",
    intro:
      "Diseñamos, instalamos y ordenamos la red de tu empresa: cableado, WiFi, routers y switches. Así cada puesto tiene conexión y, cuando algo falla, se encuentra rápido.",
    chips: ["Cableado certificado", "WiFi empresarial", "Oficinas nuevas y existentes"],
    pains: [
      "El WiFi no llega a todas las oficinas o se cae a cada rato.",
      "El internet se pone lento cuando todos se conectan.",
      "Hay cables sueltos y nadie sabe cuál va a dónde.",
      "Te mudas o abres una oficina nueva.",
    ],
    includes: [
      { icon: Cable, title: "Cableado estructurado", text: "Instalación de puntos de red, gabinetes y patch panels, ordenados y etiquetados." },
      { icon: Wifi, title: "WiFi empresarial", text: "Puntos de acceso bien ubicados para que la señal llegue a cada rincón, con red separada para visitas." },
      { icon: Router, title: "Routers y switches", text: "Configuración de equipos de red, segmentación y priorización del tráfico importante." },
      { icon: Network, title: "Diagnóstico de la red", text: "Encontramos qué hace lenta tu conexión y lo corregimos." },
      { icon: Lock, title: "Red segura", text: "Contraseñas, firewall y acceso remoto seguro (VPN) para quienes trabajan fuera." },
      { icon: RefreshCw, title: "Mudanzas y ampliaciones", text: "Planificamos la red de tu nueva oficina o agregamos puestos sin parar la operación." },
    ],
    steps: [
      { title: "Visita de evaluación", text: "Revisamos el espacio, los equipos y cómo se usa la red hoy." },
      { title: "Propuesta por escrito", text: "Te decimos qué instalar, cuánto cuesta y cuánto tarda." },
      { title: "Instalación", text: "Trabajamos en el horario que menos afecte a tu equipo." },
      { title: "Pruebas y entrega", text: "Probamos cada punto y te dejamos un plano simple de la red." },
    ],
    faqs: [
      {
        question: "¿Qué es el cableado estructurado?",
        answer:
          "Es instalar los cables de red de forma ordenada, con un gabinete central y cada punto etiquetado. Hace la red más estable y mucho más fácil de reparar o ampliar.",
      },
      {
        question: "¿Cuánto cuesta instalar una red en mi oficina?",
        answer:
          "Depende de cuántos puntos necesites y del espacio. Las consultas técnicas empiezan desde B/. 35 y, después de la evaluación, te enviamos la propuesta por escrito antes de empezar.",
      },
      {
        question: "¿Pueden mejorar el WiFi sin cambiar todo?",
        answer:
          "Muchas veces sí. Primero medimos la señal y revisamos la configuración; a veces basta con mover o agregar un punto de acceso.",
      },
      {
        question: "¿Cuánto tardan en atender una falla de red?",
        answer:
          "Si se puede revisar por soporte remoto, lo hacemos a distancia. Las visitas en sitio se atienden en 12 a 24 horas, según la distancia.",
      },
    ],
    cta: {
      title: "¿Tu red se cae o se pone lenta?",
      text: "Cuéntanos cómo es tu oficina y cuántas personas se conectan. Te decimos qué conviene revisar primero.",
      whatsapp: "Hola SFR, necesito ayuda con la red / WiFi / cableado de mi oficina. ",
    },
    related: ["/seguridad-informatica", "/mantenimiento-de-computadoras", "/servicios-cloud-aws"],
  },
  {
    path: "/seguridad-informatica",
    service: "Seguridad Informática",
    label: "Seguridad Informática",
    title: "Seguridad Informática para Empresas en Panamá",
    description:
      "Antivirus, firewall, respaldos y protección contra virus y ataques para pequeñas y medianas empresas en Panamá. Protege la información de tu negocio sin complicaciones.",
    keywords: [
      "seguridad informatica Panama",
      "ciberseguridad empresas Panama",
      "antivirus empresas Panama",
      "respaldo de informacion Panama",
      "firewall Panama",
    ],
    eyebrow: "Seguridad informática",
    heading: "La información de tu empresa,",
    highlight: "protegida",
    intro:
      "Un virus, un correo falso o un disco dañado pueden detener tu negocio por días. Ponemos las protecciones que una pyme necesita, sin exagerar ni complicar el trabajo diario.",
    chips: ["Respaldos", "Antivirus y firewall", "Capacitación al equipo"],
    pains: [
      "No tienes copia de seguridad de tus archivos o no sabes si funciona.",
      "Alguien del equipo abrió un correo sospechoso.",
      "Todos usan la misma contraseña o la tienen anotada.",
      "Ex empleados todavía tienen acceso a cuentas o equipos.",
    ],
    includes: [
      { icon: DatabaseBackup, title: "Respaldos automáticos", text: "Copias de tu información en la nube y en sitio, probadas para que funcionen cuando las necesites." },
      { icon: ShieldCheck, title: "Antivirus administrado", text: "Protección en cada equipo, con alertas que revisamos nosotros." },
      { icon: Lock, title: "Firewall", text: "Control de lo que entra y sale de tu red para bloquear accesos no deseados." },
      { icon: KeyRound, title: "Contraseñas y accesos", text: "Doble verificación en correo y sistemas, y altas y bajas de usuarios en orden." },
      { icon: Mail, title: "Correo seguro", text: "Filtros contra correos falsos (phishing) y configuración que evita suplantaciones." },
      { icon: Users, title: "Capacitación", text: "Una charla práctica para que tu equipo reconozca engaños antes de caer." },
    ],
    steps: [
      { title: "Revisión inicial", text: "Vemos qué protecciones tienes hoy y dónde están los riesgos." },
      { title: "Plan por prioridades", text: "Te decimos qué urge, qué puede esperar y cuánto cuesta cada cosa." },
      { title: "Implementación", text: "Instalamos y configuramos sin detener tu operación." },
      { title: "Seguimiento", text: "Revisamos alertas y respaldos para que la protección no se quede vieja." },
    ],
    faqs: [
      {
        question: "¿Mi empresa es muy pequeña para que la ataquen?",
        answer:
          "No. Muchos ataques son automáticos y buscan cualquier equipo desprotegido. Las pymes suelen ser blanco fácil justamente porque tienen menos protección.",
      },
      {
        question: "¿Qué es lo primero que debería proteger?",
        answer:
          "Los respaldos. Si tienes una copia reciente y probada de tu información, casi cualquier problema se puede recuperar.",
      },
      {
        question: "¿Cuánto cuesta?",
        answer:
          "Las consultas técnicas empiezan desde B/. 35. Después de la revisión inicial te enviamos una propuesta por escrito con el costo de cada protección.",
      },
      {
        question: "¿Qué hago si creo que me hackearon?",
        answer:
          "Desconecta el equipo de internet, no lo apagues y escríbenos por WhatsApp. Si se puede revisar a distancia, nos conectamos por soporte remoto.",
      },
    ],
    cta: {
      title: "¿Sabes si tu información está protegida?",
      text: "Hacemos una revisión de tus respaldos, contraseñas y equipos, y te decimos qué resolver primero.",
      whatsapp: "Hola SFR, quiero revisar la seguridad informática de mi empresa. ",
    },
    related: ["/redes-y-cableado-estructurado", "/servicios-cloud-aws", "/mantenimiento-de-computadoras"],
  },
  {
    path: "/servicios-cloud-aws",
    service: "Servicios Cloud AWS",
    label: "Cloud AWS",
    title: "Servicios Cloud AWS en Panamá",
    description:
      "Migración y administración de servidores y archivos en Amazon Web Services (AWS) para empresas en Panamá. Tu información disponible desde cualquier lugar, con respaldo y seguridad.",
    keywords: [
      "AWS Panama",
      "servicios cloud Panama",
      "migracion a la nube Panama",
      "servidores en la nube Panama",
      "Amazon Web Services Panama",
    ],
    eyebrow: "Nube · Amazon Web Services",
    heading: "Tus servidores en la nube,",
    highlight: "sin complicaciones",
    intro:
      "Llevamos tus sistemas, archivos y respaldos a Amazon Web Services (AWS) y los administramos por ti. Pagas por lo que usas y tu equipo trabaja desde cualquier lugar.",
    chips: ["Migración", "Administración", "Respaldos en la nube"],
    pains: [
      "Tu servidor está viejo y da miedo que se dañe.",
      "Necesitas trabajar con tus archivos fuera de la oficina.",
      "Un corte de luz o de internet deja a todos sin sistema.",
      "No sabes cuánto pagas ni qué tienes contratado en la nube.",
    ],
    includes: [
      { icon: Cloud, title: "Migración a AWS", text: "Pasamos tus servidores, sistemas y archivos a la nube, planificado para no detener tu operación." },
      { icon: Server, title: "Servidores en la nube", text: "Configuración y administración de servidores (EC2) del tamaño que realmente necesitas." },
      { icon: HardDrive, title: "Archivos y almacenamiento", text: "Almacenamiento en S3 para documentos y respaldos, con acceso controlado." },
      { icon: DatabaseBackup, title: "Respaldos y recuperación", text: "Copias automáticas y un plan para volver a funcionar si algo falla." },
      { icon: Gauge, title: "Control de costos", text: "Revisamos tu consumo y ajustamos para que no pagues de más." },
      { icon: Lock, title: "Seguridad en la nube", text: "Accesos, cifrado y monitoreo configurados desde el inicio." },
    ],
    steps: [
      { title: "Evaluación", text: "Revisamos qué tienes hoy y qué conviene llevar a la nube." },
      { title: "Propuesta por escrito", text: "Te decimos cómo será la migración, cuánto cuesta y cuánto pagarás al mes en AWS." },
      { title: "Migración", text: "Movemos todo por etapas y probamos antes de apagar lo anterior." },
      { title: "Administración", text: "Seguimos cuidando la plataforma, los respaldos y los costos." },
    ],
    faqs: [
      {
        question: "¿Qué es AWS y por qué usarlo?",
        answer:
          "Amazon Web Services es la plataforma de nube de Amazon. Te permite tener servidores y archivos en centros de datos profesionales, sin comprar equipos, y pagar solo por lo que usas.",
      },
      {
        question: "¿Es seguro tener mi información en la nube?",
        answer:
          "Sí, si se configura bien. Activamos cifrado, accesos con doble verificación y respaldos desde el primer día.",
      },
      {
        question: "¿Cuánto cuesta migrar a AWS?",
        answer:
          "Depende de cuántos sistemas y datos tengas. Las consultas empiezan desde B/. 35 y, después de la evaluación, te damos una propuesta por escrito con el costo de la migración y el mensual estimado.",
      },
      {
        question: "¿Mi equipo tendrá que aprender algo nuevo?",
        answer:
          "Casi nada. Configuramos todo para que sigan trabajando de forma parecida, y les explicamos los cambios en lenguaje sencillo.",
      },
    ],
    cta: {
      title: "¿Pensando en llevar tu empresa a la nube?",
      text: "Revisamos lo que tienes hoy y te decimos si AWS te conviene, cuánto costaría y cómo sería el cambio.",
      whatsapp: "Hola SFR, quiero información sobre servicios cloud en AWS para mi empresa. ",
    },
    related: ["/hosting-dominios-correo-panama", "/seguridad-informatica", "/consultoria-de-sistemas"],
  },
  {
    path: "/hosting-dominios-correo-panama",
    service: "Hosting y Servidores",
    label: "Hosting, Dominios y Correo",
    title: "Hosting, Dominios y Correo Corporativo en Panamá",
    description:
      "Hosting web, registro de dominios .com y .com.pa y correo corporativo con el nombre de tu empresa en Panamá. Lo configuramos todo y te damos soporte local.",
    keywords: [
      "hosting Panama",
      "dominio .com.pa",
      "correo corporativo Panama",
      "registro de dominios Panama",
      "hosting web empresas Panama",
    ],
    eyebrow: "Hosting · Dominios · Correo",
    heading: "Tu presencia en línea,",
    highlight: "en un solo lugar",
    intro:
      "Registramos tu dominio, alojamos tu página web y creamos los correos con el nombre de tu empresa. Nosotros lo configuramos y, si algo falla, hablas con un técnico en Panamá.",
    chips: ["Dominios .com y .com.pa", "Correo corporativo", "Soporte local"],
    pains: [
      "Tu equipo usa correos de Gmail o Hotmail para atender clientes.",
      "No sabes dónde está alojada tu página ni quién tiene las claves.",
      "Los correos llegan a la carpeta de spam de tus clientes.",
      "Tu dominio está por vencer o a nombre de otra persona.",
    ],
    includes: [
      { icon: Globe, title: "Registro de dominios", text: "Dominios .com, .com.pa y otros, registrados a nombre de tu empresa." },
      { icon: Server, title: "Hosting web", text: "Alojamiento rápido y seguro para tu página, con certificado SSL incluido." },
      { icon: Mail, title: "Correo corporativo", text: "Cuentas con tu dominio (tunombre@tuempresa.com) en computadora y celular." },
      { icon: ShieldCheck, title: "Correo que llega", text: "Configuración para que tus correos no caigan en spam ni los suplanten." },
      { icon: RefreshCw, title: "Migración sin pérdidas", text: "Pasamos tu página y tus correos desde otro proveedor sin perder mensajes." },
      { icon: Wrench, title: "Administración y cPanel", text: "Altas y bajas de cuentas, bases de datos y renovaciones a tiempo." },
    ],
    steps: [
      { title: "Nos cuentas qué tienes", text: "Dominio, página y correos actuales, o si empiezas desde cero." },
      { title: "Propuesta clara", text: "Plan con lo que incluye y su costo anual o mensual." },
      { title: "Configuración", text: "Dejamos dominio, hosting y correos funcionando en tus equipos." },
      { title: "Soporte", text: "Si algo falla, nos escribes por WhatsApp y lo resolvemos." },
    ],
    faqs: [
      {
        question: "¿El dominio queda a nombre de mi empresa?",
        answer: "Sí. Registramos el dominio a nombre de tu empresa; nosotros solo lo administramos por ti.",
      },
      {
        question: "¿Puedo mantener mis correos actuales si me cambio con ustedes?",
        answer: "Sí. Migramos tus mensajes y contactos al nuevo correo para que no pierdas nada.",
      },
      {
        question: "¿Puedo usar el correo en mi celular?",
        answer: "Sí. Lo configuramos en Outlook, Gmail o la app de correo de tu celular y computadora.",
      },
      {
        question: "¿Cuánto cuesta?",
        answer:
          "Depende del número de cuentas de correo y del tamaño de tu página. Te enviamos una propuesta con el costo antes de contratar; las consultas técnicas empiezan desde B/. 35.",
      },
    ],
    cta: {
      title: "¿Necesitas dominio, hosting o correo con tu marca?",
      text: "Dinos qué dominio tienes (o quieres) y cuántas cuentas de correo necesitas, y te enviamos una propuesta.",
      whatsapp: "Hola SFR, quiero cotizar hosting, dominio y correo corporativo. Mi dominio (o el que quiero) es: ",
    },
    related: ["/diseno-paginas-web", "/servicios-cloud-aws", "/seguridad-informatica"],
  },
  {
    path: "/desarrollo-de-aplicaciones",
    service: "Desarrollo de Aplicaciones",
    label: "Desarrollo de Aplicaciones",
    title: "Desarrollo de Aplicaciones Web y Móviles en Panamá",
    description:
      "Desarrollo de aplicaciones web y móviles a la medida para empresas en Panamá: sistemas internos, portales de clientes e integraciones con lo que ya usas.",
    keywords: [
      "desarrollo de aplicaciones Panama",
      "desarrollo de software Panama",
      "aplicaciones moviles Panama",
      "sistemas a la medida Panama",
      "programadores Panama",
    ],
    eyebrow: "Software a la medida",
    heading: "Aplicaciones hechas",
    highlight: "para cómo trabajas",
    intro:
      "Cuando Excel ya no alcanza o ningún programa se adapta a tu negocio, desarrollamos la aplicación que necesitas: web, móvil o conectada a los sistemas que ya usas.",
    chips: ["Web y móvil", "Sistemas internos", "Integraciones"],
    pains: [
      "Tu operación depende de hojas de Excel que solo una persona entiende.",
      "Copias los mismos datos en varios sistemas a mano.",
      "Tus clientes te piden un portal o una app para consultar su información.",
      "Los programas que encuentras no se ajustan a tu proceso.",
    ],
    includes: [
      { icon: AppWindow, title: "Aplicaciones web", text: "Sistemas internos, portales de clientes y paneles que se usan desde el navegador." },
      { icon: Smartphone, title: "Aplicaciones móviles", text: "Apps para Android y iPhone para tu equipo en la calle o para tus clientes." },
      { icon: Plug, title: "Integraciones", text: "Conectamos tu aplicación con facturación, ERP, CRM, WhatsApp o pasarelas de pago." },
      { icon: Workflow, title: "Automatización", text: "Convertimos procesos manuales en flujos que se hacen solos." },
      { icon: LineChart, title: "Reportes y paneles", text: "La información de tu negocio en un tablero claro, actualizado al momento." },
      { icon: Wrench, title: "Soporte y mejoras", text: "Mantenimiento, respaldos y nuevas funciones después de la entrega." },
    ],
    steps: [
      { title: "Entendemos el proceso", text: "Nos explicas cómo trabajas hoy y qué quieres mejorar." },
      { title: "Propuesta por etapas", text: "Alcance, costo y fechas por escrito, empezando por lo más útil." },
      { title: "Desarrollo con avances", text: "Te mostramos avances para que pruebes y opines desde temprano." },
      { title: "Entrega y soporte", text: "Capacitamos a tu equipo y seguimos acompañándote." },
    ],
    faqs: [
      {
        question: "¿Cuánto cuesta desarrollar una aplicación?",
        answer:
          "Depende de lo que tenga que hacer. Después de entender tu proceso te enviamos una propuesta por escrito por etapas, para que empieces con lo más importante. La consulta inicial empieza desde B/. 35.",
      },
      {
        question: "¿Cuánto tiempo tarda?",
        answer:
          "Una primera versión útil suele tomar de semanas a pocos meses, según el alcance. Te damos las fechas en la propuesta.",
      },
      {
        question: "¿La aplicación es mía?",
        answer: "Sí. La aplicación y los datos son de tu empresa.",
      },
      {
        question: "¿Se puede conectar con el sistema que ya uso?",
        answer:
          "En la mayoría de los casos sí. Revisamos tu sistema actual y te decimos qué se puede integrar antes de empezar.",
      },
    ],
    cta: {
      title: "¿Tienes un proceso que se podría hacer solo?",
      text: "Cuéntanos cómo trabajas hoy y te decimos qué aplicación tendría sentido, cuánto costaría y cuánto tardaría.",
      whatsapp: "Hola SFR, quiero desarrollar una aplicación para mi empresa. Lo que necesito es: ",
    },
    related: ["/inteligencia-artificial-empresas", "/diseno-paginas-web", "/servicios-cloud-aws"],
  },
  {
    path: "/inteligencia-artificial-empresas",
    service: "Agentes y Chatbots con IA",
    label: "Inteligencia Artificial",
    title: "Inteligencia Artificial para Empresas en Panamá",
    description:
      "Chatbots para WhatsApp, automatización de procesos y análisis de datos con inteligencia artificial para pymes en Panamá. IA aplicada a problemas reales de tu negocio.",
    keywords: [
      "inteligencia artificial Panama",
      "chatbot WhatsApp Panama",
      "automatizacion con IA Panama",
      "IA para empresas Panama",
      "agentes de IA Panama",
    ],
    eyebrow: "Inteligencia artificial",
    heading: "IA que le quita trabajo",
    highlight: "repetitivo a tu equipo",
    intro:
      "Implementamos asistentes para WhatsApp, automatizaciones y reportes con inteligencia artificial, conectados a lo que ya usas. Empezamos por una tarea concreta para que veas el resultado rápido.",
    chips: ["Chatbots para WhatsApp", "Automatización", "Análisis de datos"],
    pains: [
      "Respondes las mismas preguntas de clientes todo el día.",
      "Tu equipo pierde horas pasando datos de un lado a otro.",
      "Tienes mucha información pero pocas respuestas claras.",
      "Quieres usar IA pero no sabes por dónde empezar.",
    ],
    includes: [
      { icon: Bot, title: "Asistentes para WhatsApp y web", text: "Responden preguntas frecuentes, toman pedidos y pasan a una persona cuando hace falta." },
      { icon: Workflow, title: "Automatización de procesos", text: "Facturación, reportes y tareas repetitivas que se hacen solas." },
      { icon: LineChart, title: "Análisis de datos", text: "Tableros y predicciones de ventas o inventario con tus propios datos." },
      { icon: Sparkles, title: "Contenido con IA", text: "Apoyo para redactar publicaciones, respuestas y documentos con la voz de tu marca." },
      { icon: Plug, title: "Integración con tus sistemas", text: "IA conectada a tu CRM, ERP o WhatsApp Business." },
      { icon: FileLock, title: "Datos bajo control", text: "Configuramos qué información usa la IA y quién puede verla." },
    ],
    steps: [
      { title: "Elegimos una tarea", text: "Buscamos juntos la tarea repetitiva que más tiempo te quita." },
      { title: "Propuesta por escrito", text: "Qué haremos, con qué herramientas, cuánto cuesta y cuánto tarda." },
      { title: "Prueba con tu equipo", text: "Lo probamos con casos reales y ajustamos." },
      { title: "Puesta en marcha", text: "Lo dejamos funcionando y medimos el tiempo que ahorra." },
    ],
    faqs: [
      {
        question: "¿La IA va a reemplazar a mi equipo?",
        answer:
          "No es la idea. La usamos para quitarle a tu equipo tareas repetitivas, para que dedique su tiempo a atender clientes y tomar decisiones.",
      },
      {
        question: "¿Qué pasa si el chatbot no sabe responder?",
        answer:
          "Lo configuramos para pasar la conversación a una persona de tu equipo, con el historial, para que el cliente no tenga que repetir nada.",
      },
      {
        question: "¿Mis datos están seguros?",
        answer:
          "Definimos desde el inicio qué información puede usar la IA y quién puede verla, y usamos proveedores con controles de privacidad para empresas.",
      },
      {
        question: "¿Cuánto cuesta implementar IA?",
        answer:
          "Depende de la tarea y de los sistemas a conectar. La consulta inicial empieza desde B/. 35 y te enviamos una propuesta por escrito antes de empezar.",
      },
    ],
    cta: {
      title: "¿Qué tarea te gustaría que se hiciera sola?",
      text: "Cuéntanos qué hace tu equipo todos los días y te decimos dónde la inteligencia artificial te ahorraría más tiempo.",
      whatsapp: "Hola SFR, quiero conocer cómo usar inteligencia artificial en mi empresa. ",
    },
    related: ["/desarrollo-de-aplicaciones", "/consultoria-de-sistemas", "/servicios-cloud-aws"],
  },
];

export const getServicePage = (path: string) => {
  const page = servicePages.find((p) => p.path === path);
  if (!page) throw new Error(`Página de servicio no encontrada: ${path}`);
  return page;
};
