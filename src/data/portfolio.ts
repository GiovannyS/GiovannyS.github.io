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
      es: 'Venezuela · +15 años de experiencia · Disponible para trabajo remoto',
      en: 'Venezuela · 15+ years of experience · Available for remote roles',
    },
    role: {
      es: 'Desarrollador de Software Full-Stack · AlGio tech Group',
      en: 'Full-Stack Software Developer · AlGio tech Group',
    },
    heroHeadline: {
      es: 'Más de 15 años desarrollando sistemas empresariales, automatizaciones y aplicaciones web.',
      en: '15+ years building business software, internal automations, and web applications.',
    },
    heroSubheadline: {
      es: 'Experiencia directa en C#/.NET, Angular, bases de datos relacionales, Power Platform y Power BI en empresas como Chevron (como tercero), Avior, Global Advisor Consultores y Supéra-t. Actualmente también desarrollo productos propios en AlGio tech Group.',
      en: 'Hands-on experience with C#/.NET, Angular, relational databases, Power Platform, and Power BI across Chevron (contractor), Avior, Global Advisor Consultores, and Supéra-t. Currently also building proprietary products at AlGio tech Group.',
    },
    availability: {
      es: 'Disponible para contratación en equipos de desarrollo y proyectos a medida',
      en: 'Available for engineering roles and custom software projects',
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
        es: 'Años desarrollando software en producción (2011–2026)',
        en: 'Years building production software (2011–2026)',
      },
    },
    {
      value: '4',
      label: {
        es: 'Empresas en energía, aviación, consultoría ERP y software',
        en: 'Organizations across energy, aviation, ERP consulting & software',
      },
    },
    {
      value: 'End-to-End',
      label: {
        es: 'Lógica de negocio, bases de datos, APIs, web y reportería',
        en: 'Business logic, databases, APIs, web apps & reporting',
      },
    },
  ],

  about: {
    title: {
      es: 'Experiencia práctica en sistemas que operan todos los días',
      en: 'Practical experience building systems people rely on every day',
    },
    paragraphs: {
      es: [
        'Empecé a programar en 2011 en casa de software y desde entonces he pasado por distintos entornos: desarrollo de aplicaciones y APIs para aviación en Avior, soporte a nivel de base de datos y reportes en Saint en Global Advisor Consultores, y automatización de procesos internos y Power BI en Chevron como tercero.',
        'Mi base técnica está en C#/.NET, Angular, ASP.NET MVC, PHP y bases de datos relacionales (SQL Server, PostgreSQL y MySQL). Cuando trabajo en proyectos personales o tecnologías fuera de mi stack habitual, me apoyo en herramientas modernas de desarrollo asistido revisando y auditando el código paso a paso para mantener el control de la calidad.',
        'En paralelo a mi disponibilidad para integrarme a un equipo de desarrollo, llevo adelante AlGio tech Group, donde estamos construyendo una suite administrativa, contable y de nómina para PyMEs y empresas más grandes, además de herramientas contables P2P y sitios web para clientes.',
      ],
      en: [
        'I started programming in 2011 at a software house and have since worked across several industries: web applications and APIs for aviation at Avior, database-level Saint ERP support and custom reporting at Global Advisor Consultores, and internal process automation plus Power BI reporting at Chevron as a contractor.',
        'My core hands-on stack is C#/.NET, Angular, ASP.NET MVC, PHP, and relational databases (SQL Server, PostgreSQL, and MySQL). For side projects or ecosystems outside my primary stack, I also use modern assisted development tooling while reviewing and auditing the code directly to keep quality and reliability intact.',
        'Alongside being open to full-time engineering roles, I run AlGio tech Group, where we are building an administrative, accounting, and payroll suite for small, medium, and larger businesses, as well as P2P accounting tools and client websites.',
      ],
    },
    pillars: [
      {
        title: { es: 'Equipos de desarrollo', en: 'Engineering teams' },
        description: {
          es: 'Experiencia comprobada en C#/.NET, Angular, MVC, APIs, bases de datos SQL y automatización corporativa con Power Platform y Power BI.',
          en: 'Proven experience in C#/.NET, Angular, MVC, APIs, SQL databases, and corporate automation with Power Platform and Power BI.',
        },
      },
      {
        title: { es: 'Proyectos propios y clientes', en: 'Products & client work' },
        description: {
          es: 'Desarrollo de software administrativo, contable y de nómina en AlGio tech Group, además de herramientas P2P y sitios web institucionales.',
          en: 'Building administrative, accounting, and payroll software at AlGio tech Group, plus P2P accounting tools and business websites.',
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
        es: 'Suite administrativa, contable y de nómina pensada para pequeños y medianos empresarios, diseñada también para escalar a empresas más grandes.',
        en: 'Administrative, accounting, and payroll suite built for small and medium businesses, designed to scale for larger companies as well.',
      },
      highlights: {
        es: [
          'Módulos integrados de administración, contabilidad y nómina en un mismo entorno.',
          'Sitio institucional y producto en desarrollo activo dentro de AlGio tech Group.',
        ],
        en: [
          'Integrated administration, accounting, and payroll modules in one system.',
          'Institutional site and core product under active development at AlGio tech Group.',
        ],
      },
      stack: ['ERP / Nómina', 'Contabilidad', 'Web', 'Cloudflare Pages'],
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
      clientOrOrg: 'Aplicación finalizada · Contabilidad P2P',
      summary: {
        es: 'Aplicación terminada que ayuda al contador a conciliar operaciones y armar balances de actividad económica en transacciones P2P (Binance y banca venezolana).',
        en: 'Completed application that helps accountants reconcile P2P trades and prepare economic activity balances across Binance and Venezuelan banks.',
      },
      highlights: {
        es: [
          'Cruce ordenado y verificable entre movimientos P2P y registros bancarios.',
          'Evolucionada desde el prototipo inicial (p2p-consiliator) a una versión estructurada en TypeScript.',
        ],
        en: [
          'Clear, auditable matching between P2P trades and bank statements.',
          'Evolved from the initial HTML prototype (p2p-consiliator) into a typed TypeScript app.',
        ],
      },
      stack: ['TypeScript', 'Conciliación P2P', 'Balances Contables', 'Web'],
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
        es: 'Sitio web desarrollado para una profesional de la Contaduría Pública, enfocado en presentar sus servicios de forma clara y facilitar el contacto directo.',
        en: 'Website built for a Certified Public Accountant, focused on presenting services clearly and making client inquiries straightforward.',
      },
      highlights: {
        es: [
          'Implementación ligera, rápida y adaptable a teléfonos y escritorio.',
          'Estructura directa orientada a servicios contables y asesoría fiscal.',
        ],
        en: [
          'Lightweight, fast, and responsive across mobile and desktop.',
          'Straightforward layout focused on accounting and tax advisory services.',
        ],
      },
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Diseño Responsivo'],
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
        es: 'Herramienta CRM en desarrollo para organizar prospectos, seguimiento comercial y atención a clientes desde un solo panel.',
        en: 'CRM tool under development to organize leads, sales follow-ups, and customer tracking in one place.',
      },
      highlights: {
        es: [
          'Gestión de clientes y etapas de seguimiento pensada para equipos comerciales pequeños.',
          'Proyecto propio desarrollado y auditado en Python.',
        ],
        en: [
          'Lead and pipeline tracking geared toward small commercial teams.',
          'Personal project built and audited in Python.',
        ],
      },
      stack: ['CRM', 'APIs', 'Python (asistido)', 'Automatización'],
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
        es: 'Sistema de facturación comercial en C# pensado para evolucionar hacia un esquema SaaS multiempresa con control de clientes, comprobantes y reportes.',
        en: 'Commercial billing system in C# designed to grow into a multi-tenant SaaS platform with client management, invoicing, and reporting.',
      },
      highlights: {
        es: [
          'Lógica de facturación e impuestos implementada en C# con enfoque en consistencia de datos.',
          'Estructura base preparada para operación multiempresa (SaasBillingPlatform).',
        ],
        en: [
          'Invoicing and tax calculation logic implemented in C# with a focus on data consistency.',
          'Base architecture prepared for multi-company SaaS operation (SaasBillingPlatform).',
        ],
      },
      stack: ['C#', '.NET', 'Facturación', 'SQL'],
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
        es: 'Cofundador & Desarrollador Full-Stack',
        en: 'Co-Founder & Full-Stack Developer',
      },
      organization: 'AlGio tech Group, C.A.',
      period: { es: 'Actualidad', en: 'Present' },
      summary: {
        es: 'Desarrollo de productos propios y proyectos web a petición de clientes, combinando mi experiencia en sistemas administrativos con herramientas modernas de desarrollo.',
        en: 'Building proprietary products and client web projects, combining enterprise administrative software experience with modern web tooling.',
      },
      highlights: {
        es: [
          'Desarrollo de una suite administrativa, contable y de nómina (ALAS Software) para PyMEs, escalable a grandes empresas.',
          'Entrega de aplicación finalizada para apoyar a contadores en balances de actividad económica P2P.',
          'Desarrollo de sitios web profesionales a medida para clientes.',
        ],
        en: [
          'Building an administrative, accounting, and payroll suite (ALAS Software) for SMBs, scalable to larger enterprises.',
          'Delivered a completed application helping accountants prepare P2P economic activity balances.',
          'Built custom websites for professional and business clients.',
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
        es: 'Desarrollo de herramientas internas para automatizar procesos operativos y administrativos, además de reportería analítica en Power BI.',
        en: 'Built internal tools to automate operational and administrative processes, along with analytical reporting in Power BI.',
      },
      highlights: {
        es: [
          'Automatización de solicitud de vacaciones y pago de bono vacacional en C# y Angular.',
          'Desarrollo en Microsoft Power Platform para gestionar solicitudes de pago de deuda de empresa mixta a proveedores tras su reactivación, consolidando los datos bajo parámetros auditables.',
          'Elaboración de reportes en Power BI sobre datos de pozos petroleros y otras automatizaciones internas.',
        ],
        en: [
          'Automated employee vacation requests and vacation bonus payment workflows using C# and Angular.',
          'Built a Microsoft Power Platform solution for joint-venture vendor debt payment requests, collecting and structuring data under auditable parameters.',
          'Built Power BI reports for oil well operational data alongside additional internal automations.',
        ],
      },
    },
    {
      role: {
        es: 'Coordinador de Soporte (Base de Datos & Saint)',
        en: 'Support Coordinator (Databases & Saint ERP)',
      },
      organization: 'Global Advisor Consultores',
      period: { es: '2020 — 2023', en: '2020 — 2023' },
      summary: {
        es: 'Coordinación de soporte técnico en la plataforma administrativa Saint, trabajando directamente sobre bases de datos, reportes a medida y resolución de fallas.',
        en: 'Coordinated technical support for the Saint administrative platform, working directly on databases, custom reports, and incident resolution.',
      },
      highlights: {
        es: [
          'Soporte directo sobre la aplicación Saint a nivel de base de datos.',
          'Creación de reportes personalizados según los requerimientos operativos de cada cliente.',
          'Diagnóstico y corrección de fallas reportadas por usuarios.',
        ],
        en: [
          'Provided database-level support for Saint administrative installations.',
          'Created custom reports tailored to client operational requirements.',
          'Troubleshot and resolved production user issues.',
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
        es: 'Desarrollo de aplicaciones web corporativas en ASP.NET MVC con C# y Razor, además de servicios API para procesos internos y seguimiento de equipaje.',
        en: 'Developed corporate web applications in ASP.NET MVC with C# and Razor, plus APIs supporting internal HR processes and baggage tracking.',
      },
      highlights: {
        es: [
          'Aplicación de tracking de equipaje para pasajeros, mostrando el estado de la maleta en cada etapa del embarque del vuelo.',
          'Sistema interno para gestión y solicitud de vacaciones y beneficios del personal.',
          'Desarrollo de aplicaciones web MVC en C#, Razor y construcción de APIs.',
        ],
        en: [
          'Built a passenger baggage tracking app showing luggage status across flight boarding stages.',
          'Developed an internal system for employee vacation requests and benefits.',
          'Built ASP.NET MVC web apps with C#, Razor, and supporting APIs.',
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
        es: 'Desarrollo de aplicaciones empresariales, lógica de negocio y manejo de bases de datos relacionales para distintos proyectos de la casa de software.',
        en: 'Built business applications, core backend logic, and relational database solutions across multiple software house projects.',
      },
      highlights: {
        es: [
          'Programación en C#, Visual Basic, PHP y entorno web.',
          'Trabajo diario con SQL Server, PostgreSQL y MySQL.',
          'Implementación de lógica de negocio y mantenimiento de sistemas en producción.',
        ],
        en: [
          'Programmed in C#, Visual Basic, PHP, and web technologies.',
          'Worked daily with SQL Server, PostgreSQL, and MySQL.',
          'Implemented business logic and maintained production systems.',
        ],
      },
    },
  ] as ExperienceItem[],

  skillGroups: [
    {
      title: { es: 'Dominio principal (Hands-on)', en: 'Core Stack (Hands-on)' },
      items: ['C# / .NET', 'ASP.NET MVC / Razor', 'Angular', 'TypeScript', 'PHP', 'Visual Basic'],
    },
    {
      title: { es: 'Bases de datos & BI', en: 'Databases & BI' },
      items: ['SQL Server', 'PostgreSQL', 'MySQL', 'Power BI', 'Reportes a medida', 'Saint ERP (BD)'],
    },
    {
      title: { es: 'Automatización & Arquitectura', en: 'Automation & Backend' },
      items: ['Microsoft Power Platform', 'REST APIs', 'Sistemas ERP / Nómina', 'Conciliación P2P'],
    },
    {
      title: { es: 'Herramientas & Stack asistido', en: 'Tooling & Assisted Stack' },
      items: ['Git & GitHub', 'Cloudflare Pages', 'React (asistido / auditoría)', 'Python (asistido / auditoría)', 'Tailwind CSS'],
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
    contactMe: { es: 'Contacto', en: 'Contact' },
    downloadCv: { es: 'CV en PDF', en: 'Resume PDF' },
  },
  projects: {
    eyebrow: { es: 'PROYECTOS PROPIOS Y CLIENTES', en: 'PERSONAL & CLIENT WORK' },
    title: { es: 'Desarrollos activos y finalizados', en: 'Shipped & active projects' },
    subtitle: {
      es: 'Sistemas propios, herramientas contables y sitios web desarrollados en paralelo a mi trayectoria en empresas.',
      en: 'Proprietary systems, accounting tools, and client websites built alongside my corporate career.',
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
    eyebrow: { es: 'SOBRE MÍ', en: 'ABOUT ME' },
    stackTitle: { es: 'Stack técnico y herramientas', en: 'Technical stack & tools' },
  },
  experience: {
    eyebrow: { es: 'TRAYECTORIA (2011 — 2026)', en: 'EXPERIENCE (2011 — 2026)' },
    title: { es: 'Experiencia laboral', en: 'Work experience' },
    cvCardTitle: { es: '¿Necesitas mi currículum en PDF?', en: 'Need my resume in PDF?' },
    cvCardText: {
      es: 'Descarga el resumen de mi trayectoria o escríbeme directamente para coordinar una conversación.',
      en: 'Download my resume or reach out directly to schedule a conversation.',
    },
  },
  contact: {
    eyebrow: { es: 'CONTACTO', en: 'CONTACT' },
    title: { es: '¿Tienes una oportunidad laboral o un proyecto?', en: 'Have a role or project in mind?' },
    subtitle: {
      es: 'Puedes escribirme directamente por correo, LinkedIn o mediante este formulario.',
      en: 'Feel free to reach out via email, LinkedIn, or the form below.',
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
        es: 'Cuéntame sobre el rol, el equipo o el proyecto...',
        en: 'Tell me about the role, team, or project...',
      },
      submit: { es: 'Enviar mensaje', en: 'Send message' },
      sending: { es: 'Enviando...', en: 'Sending...' },
      successTitle: { es: 'Mensaje enviado', en: 'Message sent' },
      successText: {
        es: 'Gracias por escribir. Te responderé pronto.',
        en: 'Thanks for reaching out. I will get back to you soon.',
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
      es: 'Giovanny Salotto · Portafolio profesional',
      en: 'Giovanny Salotto · Developer Portfolio',
    },
  },
}
