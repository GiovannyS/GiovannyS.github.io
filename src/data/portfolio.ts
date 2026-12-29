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
      es: 'Venezuela · Disponible para trabajo remoto internacional',
      en: 'Venezuela · Available for international remote roles',
    },
    role: {
      es: 'Ingeniero de Software Full-Stack & Cofundador en AlGio tech Group',
      en: 'Full-Stack Software Engineer & Co-Founder at AlGio tech Group',
    },
    heroHeadline: {
      es: 'Construyo software empresarial, plataformas fintech y productos web listos para producción.',
      en: 'I build enterprise software, fintech platforms, and production-ready web products.',
    },
    heroSubheadline: {
      es: 'Combino ingeniería Full-Stack (TypeScript, Python y C#) con visión de negocio para diseñar sistemas de facturación, conciliación P2P, CRM y suites administrativas que resuelven operaciones reales.',
      en: 'Combining Full-Stack engineering (TypeScript, Python, and C#) with product execution to ship billing systems, P2P reconciliation tools, CRMs, and administrative suites for real-world operations.',
    },
    availability: {
      es: 'Abierto a contratación en equipos de ingeniería y consultoría técnica a medida',
      en: 'Open to full-time engineering roles and tailored technical consulting',
    },
    // Reemplaza por tu enlace real al PDF de tu CV (por ejemplo: '/CV-Giovanny-Salotto.pdf' dentro de /public)
    cvUrl: '/CV-Giovanny-Salotto.pdf',
  },

  contact: {
    email: 'giovannysalotto@gmail.com',
    githubUrl: 'https://github.com/GiovannyS',
    // Reemplaza con tu perfil real de LinkedIn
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
     * 2. Pégala aquí abajo. Mientras esté vacía, el formulario ofrecerá abrir tu cliente de correo.
     */
    web3formsAccessKey: '',
  },

  metrics: [
    {
      value: '5+',
      label: { es: 'Productos y plataformas en cartera', en: 'Products & platforms shipped' },
    },
    {
      value: '3',
      label: { es: 'Ecosistemas principales (TS · Python · C#)', en: 'Core ecosystems (TS · Python · C#)' },
    },
    {
      value: '100%',
      label: { es: 'Enfoque en sistemas auditables y mantenibles', en: 'Focus on auditable, maintainable systems' },
    },
  ],

  about: {
    title: {
      es: 'Ingeniería pragmática orientada a resultados de negocio',
      en: 'Pragmatic engineering built around business outcomes',
    },
    paragraphs: {
      es: [
        'Soy desarrollador de software enfocado en construir sistemas confiables donde la precisión operativa importa: suites administrativas y contables, conciliación financiera P2P, plataformas de facturación SaaS y herramientas CRM.',
        'A través de AlGio tech Group y proyectos independientes he liderado el ciclo completo de desarrollo: desde el levantamiento de requerimientos y arquitectura de datos hasta la interfaz final y el despliegue en la nube.',
        'Actualmente busco integrarme a un equipo de tecnología ambicioso donde pueda aportar experiencia Full-Stack, al tiempo que continúo acompañando a empresas y profesionales en la digitalización de sus procesos.',
      ],
      en: [
        'I am a software engineer focused on building reliable systems where operational accuracy matters: administrative and accounting suites, P2P financial reconciliation tools, SaaS billing platforms, and custom CRMs.',
        'Through AlGio tech Group and independent engagements, I have led the full product lifecycle—from requirements gathering and data architecture to frontend polish and cloud deployment.',
        'I am currently open to joining an ambitious engineering team as a Full-Stack developer while selectively partnering with companies and professionals to modernize their digital operations.',
      ],
    },
    pillars: [
      {
        title: { es: 'Contratación en equipos tech', en: 'Full-Time Engineering Teams' },
        description: {
          es: 'Código limpio, arquitectura modular, comunicación clara y autonomía para llevar features de principio a fin.',
          en: 'Clean code, modular architecture, clear communication, and ownership from technical spec to production.',
        },
      },
      {
        title: { es: 'Consultoría & AlGio tech Group', en: 'Consulting & AlGio tech Group' },
        description: {
          es: 'Desarrollo de software empresarial a medida, sitios institucionales de alto impacto y automatización operativa.',
          en: 'Custom business software, high-craft institutional websites, and operational workflow automation.',
        },
      },
    ],
  },

  projects: [
    {
      id: 'alas-software',
      name: 'ALAS Software',
      repoName: 'alas-software-web',
      status: 'production',
      category: 'enterprise',
      year: '2026',
      clientOrOrg: 'AlGio tech Group, C.A.',
      summary: {
        es: 'Sitio web institucional y vitrina comercial de ALAS Software, una suite integral administrativa, contable y de gestión humana diseñada para empresas.',
        en: 'Institutional web platform and product showcase for ALAS Software—an integrated administrative, accounting, and HR management suite for businesses.',
      },
      highlights: {
        es: [
          'Presentación modular de capacidades administrativas, contables y de talento humano.',
          'Arquitectura web orientada a conversión B2B y posicionamiento de marca empresarial.',
        ],
        en: [
          'Modular presentation of administrative, accounting, and human resources capabilities.',
          'Web architecture tailored for B2B lead generation and enterprise brand positioning.',
        ],
      },
      stack: ['Web Architecture', 'UI/UX', 'Cloudflare Pages', 'SEO'],
      // Añade aquí la URL pública cuando quieras mostrar el botón "Ver sitio"
      liveUrl: '',
      isPrivateRepo: true,
    },
    {
      id: 'app-p2p-auditable',
      name: 'App P2P Auditable & Conciliador P2P',
      repoName: 'app-p2p-auditable',
      status: 'in_development',
      category: 'fintech',
      year: '2026',
      clientOrOrg: 'Desarrollo propio · Fintech',
      summary: {
        es: 'Plataforma de auditoría y conciliación financiera para operaciones P2P entre Binance y la banca venezolana, con trazabilidad de movimientos y control operativo.',
        en: 'Financial auditing and reconciliation platform for P2P trading operations across Binance and Venezuelan banking rails, built for full traceability.',
      },
      highlights: {
        es: [
          'Cruce automatizado y auditable entre órdenes P2P y registros bancarios.',
          'Evolución desde prototipo web (p2p-consiliator) hacia aplicación tipada en TypeScript.',
        ],
        en: [
          'Automated, auditable matching between P2P orders and bank transaction statements.',
          'Evolved from an HTML prototype (p2p-consiliator) into a strongly typed TypeScript application.',
        ],
      },
      stack: ['TypeScript', 'React', 'Fintech Logic', 'Audit Trails'],
      liveUrl: '',
      repoUrl: 'https://github.com/GiovannyS/app-p2p-auditable-main',
      isPrivateRepo: false,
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
          'Diseñado para dar visibilidad en tiempo real al estado de cada oportunidad comercial.',
        ],
        en: [
          'Python backend structured for messaging integrations and pipeline automation.',
          'Built to give real-time visibility into every customer conversation and deal stage.',
        ],
      },
      stack: ['Python', 'CRM', 'APIs', 'Automation'],
      liveUrl: '',
      isPrivateRepo: true,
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
        es: 'Presencia digital profesional para firma de Contaduría Pública, enfocada en claridad de servicios, confianza institucional y contacto directo con clientes.',
        en: 'Professional web presence for a Certified Public Accountant practice, focused on service clarity, institutional credibility, and direct client inquiries.',
      },
      highlights: {
        es: [
          'Diseño limpio, rápido y adaptable a dispositivos móviles sin dependencias innecesarias.',
          'Estructura enfocada en servicios contables, asesoría fiscal y captación de citas.',
        ],
        en: [
          'Fast, responsive, lightweight build with zero unnecessary runtime overhead.',
          'Structured around accounting services, tax advisory, and direct client booking.',
        ],
      },
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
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
          'Base preparada para arquitectura SaaS (SaasBillingPlatform) y escalabilidad por suscripción.',
        ],
        en: [
          'Strongly typed C# business logic ensuring precision across tax calculations and totals.',
          'Foundation designed for multi-tenant SaaS billing (SaasBillingPlatform).',
        ],
      },
      stack: ['C#', '.NET', 'Billing Engine', 'SaaS Architecture'],
      liveUrl: '',
      isPrivateRepo: true,
    },
  ] as Project[],

  corporateCompanies: [
    'Chevron (Tercero)',
    'Global Advisor Consultores',
    'Avior',
    'Supéra-t Casa de Software',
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
        es: 'Diseño y desarrollo de soluciones digitales empresariales, incluyendo la presencia institucional de ALAS Software, herramientas fintech P2P, CRM y plataformas de facturación.',
        en: 'Designing and engineering business software solutions, including the ALAS Software institutional platform, P2P fintech tools, CRM, and billing platforms.',
      },
      highlights: {
        es: [
          'Definición de arquitectura técnica, experiencia de usuario y despliegue continuo en la nube.',
          'Traducción directa de procesos administrativos, financieros y contables a software mantenible.',
        ],
        en: [
          'Owned technical architecture, UX direction, and continuous cloud deployments.',
          'Translated administrative, financial, and accounting workflows into maintainable software.',
        ],
      },
    },
    {
      role: {
        es: 'Desarrollador de Software (Tercero / Contratado)',
        en: 'Software Developer (Contractor)',
      },
      organization: 'Chevron',
      period: { es: 'Sector Energía · Oil & Gas', en: 'Energy Sector · Oil & Gas' },
      summary: {
        es: 'Desarrollo activo de aplicaciones corporativas internas, integraciones de bases de datos empresariales y automatización de procesos operativos bajo estándares de industria multinacional.',
        en: 'Active development of internal enterprise applications, database integrations, and operational workflow automation under multinational industry standards.',
      },
      highlights: {
        es: [
          'Automatización de procesos operativos, integraciones de APIs y reportería empresarial.',
          'Trabajo en entornos corporativos de alta exigencia técnica y cumplimiento operativo.',
        ],
        en: [
          'Operational process automation, API integrations, and enterprise reporting.',
          'Delivered software within high-compliance multinational corporate environments.',
        ],
      },
    },
    {
      role: {
        es: 'Desarrollador de Software',
        en: 'Software Developer',
      },
      organization: 'Global Advisor Consultores',
      period: { es: 'Consultoría & Sistemas Empresariales', en: 'Consulting & Enterprise Systems' },
      summary: {
        es: 'Desarrollo de soluciones empresariales, portales internos e integraciones con bases de datos corporativas (SQL Server / Oracle / PostgreSQL) y reportería de negocio.',
        en: 'Engineered enterprise business solutions, internal portals, corporate database integrations (SQL Server / Oracle / PostgreSQL), and business reporting.',
      },
      highlights: {
        es: [
          'Implementación de módulos administrativos, integraciones de datos y soporte evolutivo a clientes.',
          'Diseño de consultas, reportes e interfaces orientadas a equipos financieros y operativos.',
        ],
        en: [
          'Implemented administrative modules, data integrations, and evolutionary client support.',
          'Built queries, reports, and interfaces tailored for financial and operational teams.',
        ],
      },
    },
    {
      role: {
        es: 'Desarrollador de Software',
        en: 'Software Developer',
      },
      organization: 'Avior',
      period: { es: 'Sector Aviación', en: 'Aviation Sector' },
      summary: {
        es: 'Desarrollo de aplicaciones corporativas, portales internos y automatización de flujos operativos y logísticos para el sector aeronáutico.',
        en: 'Built corporate applications, internal portals, and operational/logistics workflow automation for the aviation industry.',
      },
      highlights: {
        es: [
          'Automatización de procesos operativos y soporte a sistemas internos de misión crítica.',
          'Integración de servicios, bases de datos empresariales y reportes de gestión.',
        ],
        en: [
          'Automated operational workflows and supported mission-critical internal systems.',
          'Integrated services, enterprise databases, and management reporting.',
        ],
      },
    },
    {
      role: {
        es: 'Desarrollador de Software',
        en: 'Software Developer',
      },
      organization: 'Supéra-t Casa de Software',
      period: { es: 'Casa de Software · ERP & Facturación', en: 'Software House · ERP & Billing' },
      summary: {
        es: 'Inicio de trayectoria profesional desarrollando sistemas ERP, administrativos, contables y de facturación comercial para múltiples empresas clientes.',
        en: 'Started engineering career building ERP, administrative, accounting, and commercial billing systems for multiple business clients.',
      },
      highlights: {
        es: [
          'Construcción y mantenimiento de módulos contables, administrativos y de facturación.',
          'Bases sólidas en modelado de datos, reglas de negocio y desarrollo orientado a clientes reales.',
        ],
        en: [
          'Built and maintained accounting, administrative, and commercial invoicing modules.',
          'Established strong foundations in data modeling, business logic, and production software delivery.',
        ],
      },
    },
  ] as ExperienceItem[],

  skillGroups: [
    {
      title: { es: 'Lenguajes principales', en: 'Core Languages' },
      items: ['TypeScript', 'JavaScript (ES2024)', 'Python', 'C#', 'HTML5 / CSS3', 'SQL'],
    },
    {
      title: { es: 'Frontend & UI', en: 'Frontend & UI' },
      items: ['React', 'Vite', 'Tailwind CSS', 'Diseño Responsivo', 'Arquitectura Bilingüe', 'Accesibilidad & SEO'],
    },
    {
      title: { es: 'Backend & Dominio', en: 'Backend & Domain' },
      items: ['.NET / C#', 'APIs REST', 'Sistemas de Facturación', 'Conciliación Fintech P2P', 'CRM & Automatización', 'Modelado de Datos'],
    },
    {
      title: { es: 'Infraestructura & Flujo', en: 'Infrastructure & Workflow' },
      items: ['Git & GitHub', 'GitHub Actions / Pages', 'Cloudflare Pages', 'CI/CD', 'Documentación Técnica'],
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
      es: 'Un recorrido por los sistemas empresariales, herramientas fintech y sitios web que he construido o estoy desarrollando actualmente.',
      en: 'A selection of business systems, fintech tools, and web platforms I have shipped or am actively building.',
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
    eyebrow: { es: 'TRAYECTORIA', en: 'EXPERIENCE' },
    title: { es: 'Experiencia y enfoque de trabajo', en: 'Experience & approach' },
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
      es: 'Respondo rápido tanto para oportunidades de contratación Full-Stack como para desarrollos a medida con AlGio tech Group.',
      en: 'I respond promptly to Full-Stack hiring inquiries as well as custom software engagements through AlGio tech Group.',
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
