export type Lang = 'es' | 'en'

export interface LocalizedText {
  es: string
  en: string
}

export type ProjectStatus = 'production' | 'in_development'
export type ProjectCategory = 'enterprise' | 'fintech' | 'web'

export interface Project {
  id: string
  name: string
  repoName: string
  status: ProjectStatus
  category: ProjectCategory
  year: string
  clientOrOrg: string
  summary: LocalizedText
  highlights: {
    es: string[]
    en: string[]
  }
  stack: string[]
  liveUrl?: string
  repoUrl?: string
  isPrivateRepo?: boolean
}

export interface ExperienceItem {
  role: LocalizedText
  organization: string
  period: LocalizedText
  summary: LocalizedText
  highlights: {
    es: string[]
    en: string[]
  }
}

export interface SkillGroup {
  title: LocalizedText
  items: string[]
}

/**
 * EDITA ESTE ARCHIVO PARA PERSONALIZAR TODO TU PORTAFOLIO.
 * Todos los textos (ES/EN), enlaces, proyectos, CV y configuración del formulario
 * están centralizados aquí.
 */
export const portfolioConfig = {
  profile: {
    name: 'Giovanny Salotto',
    shortName: 'GiovannyS',
    brand: 'AlGio tech Group, C.A.',
    location: {
      es: 'Venezuela · +15 años de experiencia · Disponible para trabajo remoto internacional',
      en: 'Venezuela · 15+ years experience · Available for international remote roles',
    },
    role: {
      es: 'Ingeniero de Software Senior Full-Stack & Cofundador en AlGio tech Group',
      en: 'Senior Full-Stack Software Engineer & Co-Founder at AlGio tech Group',
    },
    heroHeadline: {
      es: 'Más de 15 años construyendo software empresarial, automatización corporativa y productos web auditables.',
      en: '15+ years building enterprise software, corporate automation, and auditable web products.',
    },
    heroSubheadline: {
      es: 'De sistemas de misión crítica en energía (Chevron como tercero), aviación (Avior) y consultoría ERP, a plataformas modernas con C#, Angular, TypeScript, Power Platform y desarrollo potenciado por IA bajo auditoría técnica rigurosa.',
      en: 'From mission-critical systems in energy (Chevron contractor), aviation (Avior), and ERP consulting to modern platforms with C#, Angular, TypeScript, Power Platform, and AI-augmented engineering under strict technical auditing.',
    },
    availability: {
      es: 'Abierto a contratación senior en equipos tech y consultoría técnica a medida',
      en: 'Open to senior engineering roles and tailored technical consulting',
    },
    // Coloca tu PDF en /public/CV-Giovanny-Salotto.pdf para habilitar la descarga directa
    cvUrl: '/CV-Giovanny-Salotto.pdf',
  },

  contact: {
    email: 'giovannysalotto@gmail.com',
    githubUrl: 'https://github.com/GiovannyS',
    linkedinUrl: 'https://www.linkedin.com/in/giovanny-salotto-040b67112/',
    // Formato internacional sin '+' ni espacios, ej: '584121234567'
    whatsappNumber: '',
    whatsappDefaultMessage: {
      es: 'Hola Giovanny, vi tu portafolio y me gustaría conversar sobre una oportunidad.',
      en: 'Hi Giovanny, I saw your portfolio and would love to discuss an opportunity.',
    },
    /**
     * Web3Forms (gratis, sin backend):
     * 1. Entra a https://web3forms.com y coloca tu correo para obtener tu Access Key gratuita.
     * 2. Pégala aquí abajo. Mientras esté vacía, el formulario abrirá tu cliente de correo.
     */
    web3formsAccessKey: '',
  },

  metrics: [
    {
      value: '15+',
      label: {
        es: 'Años de trayectoria en ingeniería de software (2011–2026)',
        en: 'Years of software engineering experience (2011–2026)',
      },
    },
    {
      value: '4',
      label: {
        es: 'Sectores clave: Oil & Gas, Aviación, ERP y Fintech',
        en: 'Core industries: Oil & Gas, Aviation, ERP & Fintech',
      },
    },
    {
      value: 'AI + Audit',
      label: {
        es: 'Velocidad con IA + auditoría senior continua de código',
        en: 'AI-accelerated delivery + continuous senior code auditing',
      },
    },
  ],

  about: {
    title: {
      es: 'Criterio senior, arquitectura auditable y velocidad potenciada por IA',
      en: 'Senior engineering judgment, auditable architecture, and AI-accelerated delivery',
    },
    paragraphs: {
      es: [
        'Con más de 15 años desarrollando software en entornos reales de negocio —desde casas de software y aerolíneas hasta consultoría ERP y operaciones multinacionales en el sector petrolero— mi enfoque siempre ha sido convertir procesos complejos en sistemas claros, confiables y auditables.',
        'Actualmente integro herramientas modernas de Inteligencia Artificial en mi flujo diario de ingeniería para multiplicar la velocidad de entrega sin comprometer la calidad: cada pieza generada pasa por revisión arquitectónica, control de seguridad y auditoría constante del código.',
        'A través de mi emprendimiento (AlGio tech Group) estoy construyendo una suite administrativa, contable y de nómina para PyMEs escalable a grandes empresas, junto con soluciones fintech P2P ya finalizadas y desarrollos web a medida, al tiempo que sigo abierto a integrarme a equipos de ingeniería exigentes.',
      ],
      en: [
        'With over 15 years of hands-on software engineering across software houses, aviation, ERP consulting, and multinational oil & gas operations, my focus has always been turning complex business processes into reliable, auditable systems.',
        'Today I combine that senior foundation with modern AI-assisted development tools to accelerate delivery without sacrificing craftsmanship—applying continuous architectural review and strict code auditing to every AI-generated component.',
        'Through my venture (AlGio tech Group), I am building an administrative, accounting, and payroll suite for SMBs that scales to large enterprises, alongside completed P2P financial tooling and custom client web platforms, while remaining open to high-impact engineering roles.',
      ],
    },
    pillars: [
      {
        title: { es: 'Ingeniería Senior & Auditoría IA', en: 'Senior Engineering & AI Auditing' },
        description: {
          es: 'Aprovecho agentes de IA para entregar más rápido, respaldado por 15+ años de criterio en C#, bases de datos y auditoría rigurosa de cada línea que va a producción.',
          en: 'Leveraging AI agents for rapid execution backed by 15+ years of C#, database, and systems judgment—auditing every line before production.',
        },
      },
      {
        title: { es: 'Consultoría & AlGio tech Group', en: 'Consulting & AlGio tech Group' },
        description: {
          es: 'Suites administrativas, contables y de nómina, automatización corporativa (Power Platform / Power BI) y sitios web a medida para empresas.',
          en: 'Administrative, accounting, and payroll suites, corporate automation (Power Platform / Power BI), and custom web platforms for businesses.',
        },
      },
    ],
  },

  projects: [
    {
      id: 'alas-software',
      name: 'ALAS Software',
      repoName: 'alas-software-web',
      status: 'in_development',
      category: 'enterprise',
      year: '2026',
      clientOrOrg: 'AlGio tech Group, C.A.',
      summary: {
        es: 'Suite integral administrativa, contable y de nómina diseñada para pequeños y medianos empresarios, con arquitectura escalable preparada también para grandes empresas.',
        en: 'Comprehensive administrative, accounting, and payroll suite built for small and medium businesses, with scalable architecture ready for enterprise growth.',
      },
      highlights: {
        es: [
          'Cobertura modular de gestión administrativa, contabilidad y nómina en una sola plataforma.',
          'Sitio institucional y arquitectura de producto en evolución continua bajo AlGio tech Group.',
        ],
        en: [
          'Modular coverage of administrative operations, accounting, and payroll in one unified suite.',
          'Institutional web platform and core product actively evolving under AlGio tech Group.',
        ],
      },
      stack: ['Enterprise Suite', 'ERP / Nómina', 'Web Architecture', 'Cloudflare Pages'],
      liveUrl: '',
      isPrivateRepo: true,
    },
    {
      id: 'app-p2p-auditable',
      name: 'App P2P Auditable & Conciliador P2P',
      repoName: 'app-p2p-auditable',
      status: 'production',
      category: 'fintech',
      year: '2026',
      clientOrOrg: 'Producto finalizado · Fintech & Contabilidad',
      summary: {
        es: 'Aplicación finalizada que asiste al contador público en la conciliación y generación de balances de actividad económica para operaciones P2P (Binance y banca venezolana).',
        en: 'Completed production application assisting accountants with reconciliation and economic activity balance reporting for P2P operations (Binance & Venezuelan banking).',
      },
      highlights: {
        es: [
          'Cruce auditable entre operaciones P2P y movimientos bancarios para soporte contable real.',
          'Evolucionada desde prototipo web (p2p-consiliator) a aplicación tipada en TypeScript.',
        ],
        en: [
          'Auditable matching between P2P trades and bank movements built for real accounting workflows.',
          'Evolved from an HTML prototype (p2p-consiliator) into a strongly typed TypeScript application.',
        ],
      },
      stack: ['TypeScript', 'React', 'Fintech Logic', 'Audit Trails'],
      liveUrl: '',
      repoUrl: 'https://github.com/GiovannyS/app-p2p-auditable-main',
      isPrivateRepo: false,
    },
    {
      id: 'alcira-astudillo-web',
      name: 'Alcira Astudillo — Contador Público',
      repoName: 'alcira-astudillo-web',
      status: 'production',
      category: 'web',
      year: '2026',
      clientOrOrg: 'Cliente · Servicios Profesionales',
      summary: {
        es: 'Presencia digital profesional desarrollada a petición de cliente para firma de Contaduría Pública, enfocada en claridad de servicios, confianza institucional y contacto directo.',
        en: 'Custom client website for a Certified Public Accountant practice, focused on service clarity, institutional credibility, and direct client inquiries.',
      },
      highlights: {
        es: [
          'Diseño limpio, veloz y adaptable a dispositivos móviles sin dependencias innecesarias.',
          'Estructura orientada a servicios contables, asesoría fiscal y captación de clientes.',
        ],
        en: [
          'Fast, responsive, lightweight build with zero unnecessary runtime overhead.',
          'Structured around accounting services, tax advisory, and direct client acquisition.',
        ],
      },
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
      liveUrl: '',
      isPrivateRepo: true,
    },
    {
      id: 'meta-crm',
      name: 'Meta CRM',
      repoName: 'meta-crm',
      status: 'in_development',
      category: 'enterprise',
      year: '2026',
      clientOrOrg: 'Desarrollo propio · CRM',
      summary: {
        es: 'Sistema CRM desarrollado en Python para centralizar prospectos, seguimiento comercial, pipelines de atención y automatización de relaciones con clientes.',
        en: 'Python-powered CRM system designed to centralize leads, sales pipelines, customer follow-ups, and client relationship workflows.',
      },
      highlights: {
        es: [
          'Backend en Python estructurado para integraciones de mensajería y gestión de embudos.',
          'Visibilidad en tiempo real del estado de cada oportunidad comercial.',
        ],
        en: [
          'Python backend structured for messaging integrations and pipeline automation.',
          'Real-time visibility into every customer conversation and deal stage.',
        ],
      },
      stack: ['Python', 'CRM', 'APIs', 'Automation'],
      liveUrl: '',
      isPrivateRepo: true,
    },
    {
      id: 'saas-billing-platform',
      name: 'Sistema de Facturación & SaaS Billing',
      repoName: 'Sistema-de-Facturacion',
      status: 'in_development',
      category: 'enterprise',
      year: '2026',
      clientOrOrg: 'Arquitectura C# / .NET',
      summary: {
        es: 'Plataforma de facturación y gestión comercial en C# orientada a evolucionar hacia un modelo SaaS multiempresa con control de clientes, comprobantes y reportes.',
        en: 'Commercial invoicing and billing platform built in C#, architected to scale into a multi-tenant SaaS solution with client management and reporting.',
      },
      highlights: {
        es: [
          'Lógica de negocio fuertemente tipada en C# para integridad en cálculos fiscales y totales.',
          'Base preparada para arquitectura SaaS multiempresa (SaasBillingPlatform).',
        ],
        en: [
          'Strongly typed C# business logic ensuring precision across tax calculations and totals.',
          'Foundation engineered for multi-tenant SaaS billing (SaasBillingPlatform).',
        ],
      },
      stack: ['C#', '.NET', 'Billing Engine', 'SaaS Architecture'],
      liveUrl: '',
      isPrivateRepo: true,
    },
  ] as Project[],

  corporateCompanies: [
    'Chevron (Tercero · 2023–2026)',
    'Global Advisor Consultores (2020–2023)',
    'Avior (2016–2020)',
    'Supéra-t Casa de Software (2011–2016)',
    'AlGio tech Group',
  ],

  experience: [
    {
      role: {
        es: 'Cofundador & Ingeniero de Software Full-Stack',
        en: 'Co-Founder & Full-Stack Software Engineer',
      },
      organization: 'AlGio tech Group, C.A.',
      period: { es: 'Actualidad', en: 'Present' },
      summary: {
        es: 'Dirección técnica y desarrollo de productos propios y soluciones a medida, combinando arquitectura empresarial con flujos de desarrollo asistidos por IA bajo auditoría continua de código.',
        en: 'Technical leadership and development of proprietary products and bespoke client solutions, combining enterprise architecture with AI-assisted workflows under continuous code auditing.',
      },
      highlights: {
        es: [
          'Desarrollo de suite administrativa, contable y de nómina (ALAS Software) orientada a PyMEs y escalable a grandes empresas.',
          'Entrega de aplicación finalizada de conciliación y balances contables para actividad económica P2P.',
          'Desarrollo de sitios web profesionales a medida para clientes del sector corporativo y contable.',
        ],
        en: [
          'Building an administrative, accounting, and payroll suite (ALAS Software) tailored for SMBs and scalable to enterprises.',
          'Shipped a completed P2P economic activity reconciliation and balance reporting app for accountants.',
          'Delivering custom professional websites for corporate and accounting clients.',
        ],
      },
    },
    {
      role: {
        es: 'Desarrollador de Software (Tercero)',
        en: 'Software Developer (Contractor)',
      },
      organization: 'Chevron',
      period: { es: '2023 — 2026', en: '2023 — 2026' },
      summary: {
        es: 'Desarrollo de aplicaciones corporativas internas, automatización de procesos críticos y reportería analítica para operaciones del sector petrolero bajo estándares multinacionales.',
        en: 'Built internal corporate applications, mission-critical process automations, and analytical reporting for oil & gas operations under multinational standards.',
      },
      highlights: {
        es: [
          'Sistema interno de solicitud de vacaciones y cálculo/pago de bono vacacional desarrollado en C# y Angular.',
          'Automatización en Microsoft Power Platform para la reactivación y gestión de solicitudes de pago de deuda de empresa mixta a proveedores, estructurando la información en parámetros auditables.',
          'Diseño de reportes ejecutivos y operativos en Power BI sobre datos de pozos petroleros, además de múltiples automatizaciones internas.',
        ],
        en: [
          'Built an internal vacation request and vacation bonus payment automation system using C# and Angular.',
          'Engineered a Microsoft Power Platform workflow for joint-venture vendor debt payment requests after reactivation, structuring collected financial data under auditable parameters.',
          'Created Power BI analytical reports for oil well operational data alongside additional internal process automations.',
        ],
      },
    },
    {
      role: {
        es: 'Coordinador de Soporte & Especialista de Base de Datos',
        en: 'Support Coordinator & Database Specialist',
      },
      organization: 'Global Advisor Consultores',
      period: { es: '2020 — 2023', en: '2020 — 2023' },
      summary: {
        es: 'Coordinación de soporte técnico avanzado para la suite administrativa Saint, enfocado en integridad de bases de datos, reportería a medida y resolución de incidencias.',
        en: 'Led technical support operations for the Saint ERP suite, specializing in database-level troubleshooting, custom reporting, and user issue resolution.',
      },
      highlights: {
        es: [
          'Soporte directo en la aplicación Saint a nivel de base de datos relacional.',
          'Creación de reportes personalizados para equipos administrativos y financieros.',
          'Diagnóstico y corrección de fallas operativas de usuarios en entornos productivos.',
        ],
        en: [
          'Delivered database-level technical support for Saint administrative systems.',
          'Developed custom business reports tailored to administrative and financial workflows.',
          'Diagnosed and resolved production user incidents with fast turnaround.',
        ],
      },
    },
    {
      role: {
        es: 'Desarrollador de Software (.NET / MVC / APIs)',
        en: 'Software Developer (.NET / MVC / APIs)',
      },
      organization: 'Avior',
      period: { es: '2016 — 2020', en: '2016 — 2020' },
      summary: {
        es: 'Desarrollo de aplicaciones web corporativas y APIs en C# (ASP.NET MVC y Razor) para procesos internos de talento humano y experiencia del pasajero en aviación.',
        en: 'Developed corporate web applications and APIs in C# (ASP.NET MVC and Razor) supporting internal HR workflows and passenger experience in aviation.',
      },
      highlights: {
        es: [
          'Aplicación de tracking de equipaje para pasajeros, permitiendo rastrear el estado y etapa de la maleta durante el proceso de embarque del vuelo.',
          'Portal interno de gestión de vacaciones y beneficios vacacionales para el personal de la aerolínea.',
          'Construcción de aplicaciones web MVC con C#, Razor y servicios API integrados.',
        ],
        en: [
          'Built a passenger baggage tracking application displaying real-time luggage status across flight boarding stages.',
          'Engineered an internal employee portal for vacation requests and benefits management.',
          'Designed and maintained ASP.NET MVC applications with C#, Razor, and REST APIs.',
        ],
      },
    },
    {
      role: {
        es: 'Programador',
        en: 'Software Programmer',
      },
      organization: 'Supéra-t Casa de Software',
      period: { es: '2011 — 2016', en: '2011 — 2016' },
      summary: {
        es: 'Etapa fundacional como programador desarrollando lógica de negocio, aplicaciones de escritorio y soluciones web multiplataforma para clientes empresariales.',
        en: 'Foundational engineering role building business logic, desktop software, and web solutions across multiple relational database engines for enterprise clients.',
      },
      highlights: {
        es: [
          'Desarrollo de aplicaciones y lógica de negocio en C#, Visual Basic, PHP y entorno web.',
          'Diseño, consultas y mantenimiento sobre SQL Server, PostgreSQL y MySQL.',
          'Construcción de bases sólidas en arquitectura de software empresarial y ciclo de vida completo.',
        ],
        en: [
          'Developed business applications and core logic using C#, Visual Basic, PHP, and web technologies.',
          'Managed database schemas, queries, and maintenance across SQL Server, PostgreSQL, and MySQL.',
          'Built strong foundations in enterprise software architecture and full-lifecycle delivery.',
        ],
      },
    },
  ] as ExperienceItem[],

  skillGroups: [
    {
      title: { es: 'Lenguajes & Frameworks', en: 'Languages & Frameworks' },
      items: ['C# / .NET', 'ASP.NET MVC / Razor', 'Angular', 'TypeScript', 'React', 'Python', 'PHP', 'Visual Basic'],
    },
    {
      title: { es: 'Bases de Datos & BI', en: 'Databases & BI' },
      items: ['SQL Server', 'PostgreSQL', 'MySQL', 'Power BI', 'Reportes Personalizados', 'Saint ERP (DB)'],
    },
    {
      title: { es: 'Automatización & Arquitectura', en: 'Automation & Architecture' },
      items: ['Microsoft Power Platform', 'REST APIs', 'Sistemas ERP / Nómina', 'Conciliación Fintech P2P', 'Parámetros Auditables'],
    },
    {
      title: { es: 'Flujo Moderno & Cloud', en: 'Modern Workflow & Cloud' },
      items: ['AI-Augmented Dev & Code Audit', 'Git & GitHub Actions', 'Vite / Tailwind CSS', 'GitHub Pages', 'Cloudflare Pages'],
    },
  ] as SkillGroup[],
}

export const uiCopy = {
  nav: {
    projects: { es: 'Proyectos', en: 'Projects' },
    about: { es: 'Sobre mí', en: 'About' },
    experience: { es: 'Experiencia', en: 'Experience' },
    contact: { es: 'Contacto', en: 'Contact' },
    cv: { es: 'Descargar CV', en: 'Download CV' },
  },
  hero: {
    viewProjects: { es: 'Ver proyectos', en: 'View projects' },
    contactMe: { es: 'Hablemos', en: 'Get in touch' },
    downloadCv: { es: 'CV en PDF', en: 'Resume PDF' },
  },
  projects: {
    eyebrow: { es: 'DESARROLLOS SELECCIONADOS', en: 'SELECTED WORK' },
    title: { es: 'Proyectos en producción y en desarrollo', en: 'Production & active projects' },
    subtitle: {
      es: 'Productos propios, plataformas contables y desarrollos web construidos en paralelo a mi trayectoria corporativa.',
      en: 'Proprietary products, accounting platforms, and client web projects built alongside my corporate engineering career.',
    },
    filters: {
      all: { es: 'Todos', en: 'All' },
      production: { es: 'En producción', en: 'In production' },
      in_development: { es: 'En desarrollo', en: 'In development' },
    },
    statusLabels: {
      production: { es: 'En producción', en: 'In production' },
      in_development: { es: 'En desarrollo', en: 'In development' },
    },
    liveDemo: { es: 'Ver sitio', en: 'Live site' },
    viewRepo: { es: 'Repositorio', en: 'Repository' },
    privateRepoNote: { es: 'Repositorio privado · Demo disponible bajo solicitud', en: 'Private repo · Demo available on request' },
  },
  about: {
    eyebrow: { es: 'PERFIL PROFESIONAL', en: 'ABOUT ME' },
    stackTitle: { es: 'Stack técnico y herramientas', en: 'Technical stack & tools' },
  },
  experience: {
    eyebrow: { es: 'TRAYECTORIA (2011 — 2026)', en: 'EXPERIENCE (2011 — 2026)' },
    title: { es: '15 años desarrollando software en empresas reales', en: '15 years building software across real-world enterprises' },
    cvCardTitle: { es: '¿Buscas un resumen ejecutivo para tu equipo?', en: 'Need an executive summary for your hiring team?' },
    cvCardText: {
      es: 'Descarga mi currículum en PDF o escríbeme directamente para coordinar una entrevista técnica o evaluar tu proyecto.',
      en: 'Download my PDF resume or reach out directly to schedule a technical interview or discuss your project.',
    },
  },
  contact: {
    eyebrow: { es: 'CONTACTO DIRECTO', en: 'GET IN TOUCH' },
    title: { es: '¿Tienes una vacante o un proyecto en mente?', en: 'Have a role or project in mind?' },
    subtitle: {
      es: 'Respondo rápido tanto para oportunidades de contratación Senior Full-Stack como para desarrollos a medida con AlGio tech Group.',
      en: 'I respond promptly to Senior Full-Stack hiring inquiries as well as custom software engagements through AlGio tech Group.',
    },
    directChannels: { es: 'Canales directos', en: 'Direct channels' },
    form: {
      name: { es: 'Nombre o empresa', en: 'Name or company' },
      namePlaceholder: { es: 'Ej. María Gómez — Tech Corp', en: 'e.g. Alex Rivera — Acme Tech' },
      email: { es: 'Correo electrónico', en: 'Email address' },
      emailPlaceholder: { es: 'nombre@empresa.com', en: 'name@company.com' },
      inquiryType: { es: 'Motivo de contacto', en: 'Inquiry type' },
      inquiryOptions: {
        hiring: { es: 'Oportunidad laboral / Contratación', en: 'Job opportunity / Hiring' },
        consulting: { es: 'Proyecto a medida / Consultoría', en: 'Custom project / Consulting' },
        other: { es: 'Otro mensaje', en: 'General inquiry' },
      },
      message: { es: 'Mensaje', en: 'Message' },
      messagePlaceholder: {
        es: 'Cuéntame sobre el rol, el equipo o el proyecto que tienes en mente...',
        en: 'Tell me about the role, team, or project you have in mind...',
      },
      submit: { es: 'Enviar mensaje', en: 'Send message' },
      sending: { es: 'Enviando...', en: 'Sending...' },
      successTitle: { es: 'Mensaje enviado', en: 'Message sent' },
      successText: {
        es: 'Gracias por escribir. Te responderé lo antes posible.',
        en: 'Thanks for reaching out. I will get back to you shortly.',
      },
      fallbackNote: {
        es: 'Nota: Configura tu clave gratuita de Web3Forms en src/data/portfolio.ts para envío directo sin abrir tu app de correo.',
        en: 'Note: Add your free Web3Forms key in src/data/portfolio.ts to submit directly without opening your mail app.',
      },
      errorText: {
        es: 'No se pudo enviar el mensaje en este momento. Puedes escribirme directamente por correo.',
        en: 'Could not send the message right now. Feel free to email me directly.',
      },
    },
  },
  footer: {
    builtWith: {
      es: 'Diseñado y desarrollado por Giovanny Salotto · Publicado en GitHub Pages',
      en: 'Designed & built by Giovanny Salotto · Hosted on GitHub Pages',
    },
  },
}
