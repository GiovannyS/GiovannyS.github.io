export type Lang = 'es' | 'en'

export interface LocalizedText {
  es: string
  en: string
}

export type ProjectStatus = 'production' | 'in_development' | 'corporate'
export type ProjectCategory = 'enterprise' | 'fintech' | 'web'

export interface Project {
  id: string
  name: string
  repoName?: string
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
      es: 'Venezuela · +13 años en .NET, Web & TI · Disponible para trabajo remoto',
      en: 'Venezuela · 13+ years in .NET, Web & IT · Available for remote roles',
    },
    role: {
      es: 'Desarrollador Full-Stack .NET / Angular & Coordinador de Proyectos TI',
      en: 'Full-Stack .NET / Angular Developer & IT Project Coordinator',
    },
    heroHeadline: {
      es: 'Desarrollo sistemas empresariales, automatizaciones y aplicaciones web que resuelven operaciones reales.',
      en: 'I build business software, corporate automations, and web applications for real-world operations.',
    },
    heroSubheadline: {
      es: 'Base técnica en C#/.NET, Angular, SQL Server, Azure, Power Platform, Power BI y ERPs (SAP Business One y Saint). Trayectoria en Corporación Solintec (tercero Chevron), Inversiones Reltech (Colombia), Avior Airlines, ALMIVYCA y desarrollos propios en AlGio tech Group.',
      en: 'Core stack in C#/.NET, Angular, SQL Server, Azure, Power Platform, Power BI, and ERPs (SAP Business One & Saint). Experience across Corporación Solintec (Chevron contractor), Inversiones Reltech (Colombia), Avior Airlines, ALMIVYCA, and proprietary products at AlGio tech Group.',
    },
    availability: {
      es: 'Disponible para contratación remota o presencial y proyectos a medida',
      en: 'Available for remote engineering roles and custom software projects',
    },
    cvUrl: '/CV-Giovanny-Salotto.pdf',
  },

  contact: {
    email: 'GiovannySalotto@gmail.com',
    githubUrl: 'https://github.com/GiovannyS',
    linkedinUrl: 'https://www.linkedin.com/in/giovanny-salotto-040b67112/',
    whatsappNumber: '584128422634',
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
      value: '13+',
      label: {
        es: 'Años desarrollando software .NET, Web y sistemas ERP',
        en: 'Years building .NET, Web & ERP software in production',
      },
    },
    {
      value: '5+',
      label: {
        es: 'Sectores: Petrolero, Aviación, RRHH SaaS, ERP y Fintech',
        en: 'Industries: Oil & Gas, Aviation, HR SaaS, ERP & Fintech',
      },
    },
    {
      value: 'B2',
      label: {
        es: 'Inglés certificado (EFSET CEFR B1/B2) · Español nativo',
        en: 'Certified English (EFSET CEFR B1/B2) · Native Spanish',
      },
    },
  ],

  about: {
    title: {
      es: 'Experiencia directa en producción, desde el código hasta la base de datos',
      en: 'Hands-on production experience, from application code to databases',
    },
    paragraphs: {
      es: [
        'Soy TSU en Informática (IUTIRLA) con trayectoria continua en desarrollo .NET Desktop y Web, bases de datos SQL Server y coordinación de proyectos TI. He trabajado tanto en equipos corporativos como en remoto internacional para empresas en Venezuela y Colombia.',
        'Mi especialidad está en C#/.NET, ASP.NET MVC, Angular, SQL Server, Azure DevOps, Power Platform (Power Apps, Power Automate, Power BI) e integración con ERPs como SAP Business One y Saint. Cuando abordo proyectos personales en otras tecnologías, uso herramientas de desarrollo asistido revisando y auditando el código paso a paso.',
        'En paralelo a mi disponibilidad para integrarme a un equipo de ingeniería, lidero desarrollos propios en AlGio tech Group: una suite administrativa, contable y de nómina para PyMEs y grandes empresas, además de una herramienta contable P2P ya finalizada y sitios web para clientes.',
      ],
      en: [
        'I hold a degree in Computer Science (TSU Informática, IUTIRLA) with continuous experience in .NET Desktop & Web development, SQL Server databases, and IT project coordination across Venezuela and remote engagements in Colombia.',
        'My hands-on core is C#/.NET, ASP.NET MVC, Angular, SQL Server, Azure DevOps, Microsoft Power Platform (Power Apps, Power Automate, Power BI), and ERP integrations (SAP Business One and Saint). For side projects outside my primary stack, I also use modern assisted tooling while reviewing and auditing the code directly.',
        'Alongside being open to full-time engineering teams, I build proprietary products at AlGio tech Group—including an administrative, accounting, and payroll suite for SMBs and enterprises, a completed P2P accounting application, and custom client websites.',
      ],
    },
    pillars: [
      {
        title: { es: 'Equipos de desarrollo & TI', en: 'Engineering & IT teams' },
        description: {
          es: 'Experiencia comprobada en C#/.NET, Angular, APIs REST, SQL Server, Azure Pipelines, Power Platform, Power BI y coordinación de proyectos.',
          en: 'Proven delivery in C#/.NET, Angular, REST APIs, SQL Server, Azure Pipelines, Power Platform, Power BI, and IT project coordination.',
        },
      },
      {
        title: { es: 'Productos propios y clientes', en: 'Products & client work' },
        description: {
          es: 'Suite administrativa, contable y de nómina (ALAS Software), herramienta contable P2P finalizada y sitios web profesionales en AlGio tech Group.',
          en: 'Administrative, accounting, and payroll suite (ALAS Software), completed P2P accounting tool, and business websites at AlGio tech Group.',
        },
      },
    ],
  },

  education: [
    {
      degree: { es: 'TSU en Informática', en: 'Associate Degree in Computer Science (TSU Informática)' },
      institution: 'Instituto Universitario de Tecnología Industrial "Rodolfo Loero Arismendi" (IUTIRLA)',
      period: '2010 — 2013',
    },
    {
      degree: { es: 'EFSET Quick English Check (CEFR B1/B2)', en: 'EFSET Quick English Check (CEFR B1/B2)' },
      institution: 'EF Education First · Español Nativo · Inglés B2',
      period: 'Certificación de idiomas',
    },
  ],

  projects: [
    // --- Casos de estudio corporativos (del CV) ---
    {
      id: 'avior-baggage-tracking',
      name: 'Plataforma de Trazabilidad Logística de Equipaje',
      status: 'corporate',
      category: 'enterprise',
      year: '2016–2020',
      clientOrOrg: 'Avior Airlines C.A.',
      summary: {
        es: 'Sistema integral web y móvil para el monitoreo y gestión logística del equipaje de pasajeros, auditando la cadena de custodia desde check-in hasta la entrega en destino.',
        en: 'End-to-end web and mobile platform for passenger baggage tracking and logistics, auditing chain of custody from check-in through destination delivery.',
      },
      highlights: {
        es: [
          'Reducción de incidencias por pérdida de equipaje y mejora operativa en rampa y terminales.',
          'Arquitectura ASP.NET MVC Razor con SQL Server e integración de servicios con Sabre Airlines Solutions.',
        ],
        en: [
          'Reduced lost-luggage incidents and improved ramp and terminal operational efficiency.',
          'Built with ASP.NET MVC Razor and SQL Server, integrating services with Sabre Airlines Solutions.',
        ],
      },
      stack: ['.NET', 'ASP.NET MVC Razor', 'SQL Server', 'Sabre API'],
      isPrivateRepo: true,
    },
    {
      id: 'oil-debt-management',
      name: 'Sistema de Gestión de Deudas y Recobrables',
      status: 'corporate',
      category: 'enterprise',
      year: '2023–2026',
      clientOrOrg: 'Sector Petrolero · Solintec / Chevron',
      summary: {
        es: 'Solución corporativa para digitalizar, centralizar y controlar cuentas por pagar y saldos recobrables de proveedores tras la reactivación de deudas en empresa mixta.',
        en: 'Corporate platform to digitize, centralize, and control vendor accounts payable and recoverable balances for joint-venture oil & gas operations.',
      },
      highlights: {
        es: [
          'Flujos automatizados con notificaciones de vencimiento y recopilación de datos en parámetros auditables.',
          'Tableros directivos en Power BI para monitoreo de deuda y flujo de caja en tiempo real.',
        ],
        en: [
          'Automated workflows with due-date notifications and auditable financial data collection.',
          'Executive Power BI dashboards for real-time debt tracking and cash-flow risk mitigation.',
        ],
      },
      stack: ['Power Apps', 'Power Automate', 'Power BI', 'SQL Server'],
      isPrivateRepo: true,
    },
    {
      id: 'hr-saas-talent',
      name: 'Plataforma SaaS B2B para Evaluación de Talento',
      status: 'corporate',
      category: 'enterprise',
      year: '2020–2023',
      clientOrOrg: 'Inversiones Reltech Servicios SAS · Colombia',
      summary: {
        es: 'Solución en la nube para automatizar y optimizar el reclutamiento de empresas, permitiendo evaluar competencias de aspirantes con pruebas adaptables por vacante.',
        en: 'Cloud SaaS platform automating corporate recruitment by evaluating candidate competencies through customizable, role-specific assessments.',
      },
      highlights: {
        es: [
          'Reducción del tiempo de contratación y mayor precisión en la selección de candidatos para RRHH.',
          'Single Page Application (SPA) en Angular comunicada con API RESTful en .NET Core 3.1 y SQL Server.',
        ],
        en: [
          'Shortened hiring cycles and improved candidate selection accuracy for HR teams.',
          'Scalable Angular SPA connected to a .NET Core 3.1 RESTful API and SQL Server.',
        ],
      },
      stack: ['Angular', '.NET Core 3.1', 'REST API', 'SQL Server'],
      isPrivateRepo: true,
    },
    {
      id: 'corporate-leave-management',
      name: 'Plataforma Corporativa de Ausentismo y Permisos',
      status: 'corporate',
      category: 'enterprise',
      year: '2023–2026',
      clientOrOrg: 'RRHH Corporativo · Sector Petrolero',
      summary: {
        es: 'Aplicación web centralizada para gestionar el ciclo completo de vacaciones, bono vacacional y permisos personales con motor de aprobación en dos niveles.',
        en: 'Centralized web application managing employee vacations, vacation bonus payments, and personal leave with a two-level approval workflow.',
      },
      highlights: {
        es: [
          'Eliminación de procesos manuales entre supervisores directos y Recursos Humanos.',
          'Despliegues continuos (CI/CD) configurados con Azure Pipelines y reportería en Power BI.',
        ],
        en: [
          'Eliminated manual paperwork between direct supervisors and Human Resources.',
          'Configured CI/CD pipelines via Azure Pipelines with operational reporting in Power BI.',
        ],
      },
      stack: ['.NET', 'Angular / AngularJS', 'SQL Server', 'Power BI', 'Azure Pipelines'],
      isPrivateRepo: true,
    },

    // --- Proyectos propios y clientes (GitHub activo) ---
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
    'Corporación Solintec · Chevron (2023–2026)',
    'ALMIVYCA (2026)',
    'Reltech Colombia (2020–2023)',
    'Global Advisor (2020–2023)',
    'Avior Airlines (2016–2020)',
    'Supéra-T / Optimus (2013–2016)',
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
        es: 'Desarrollo de productos propios y proyectos web a petición de clientes, combinando experiencia en sistemas administrativos con desarrollo web moderno.',
        en: 'Building proprietary products and client web projects, combining enterprise administrative software experience with modern web development.',
      },
      highlights: {
        es: [
          'Desarrollo de una suite administrativa, contable y de nómina (ALAS Software) para PyMEs y grandes empresas.',
          'Aplicación finalizada para apoyar a contadores en conciliación y balances de actividad económica P2P.',
          'Desarrollo de sitios web profesionales a medida para clientes.',
        ],
        en: [
          'Building an administrative, accounting, and payroll suite (ALAS Software) for SMBs and enterprises.',
          'Delivered a completed application helping accountants prepare P2P economic activity balances.',
          'Built custom websites for professional and business clients.',
        ],
      },
    },
    {
      role: {
        es: 'Coordinador de Proyectos TI',
        en: 'IT Project Coordinator',
      },
      organization: 'ALMIVYCA c.a. · Venezuela',
      period: { es: '07/2026 — 2026', en: '07/2026 — 2026' },
      summary: {
        es: 'Liderazgo técnico de reingeniería ERP, administración de bases de datos corporativas, infraestructura de red y control de acceso biométrico.',
        en: 'Led ERP reengineering, corporate database administration, network infrastructure optimization, and biometric access control architecture.',
      },
      highlights: {
        es: [
          'Reingeniería de SAP Business One y generación de reportes personalizados para SAP y Saint Enterprise.',
          'Administración de bases de datos corporativas y optimización de infraestructura de red.',
          'Gestión de arquitectura de control de acceso biométrico con hardware Dahua.',
        ],
        en: [
          'Led SAP Business One reengineering and built custom reports for SAP and Saint Enterprise.',
          'Administered corporate databases and optimized internal network infrastructure.',
          'Managed biometric access control architecture integrated with Dahua hardware.',
        ],
      },
    },
    {
      role: {
        es: 'Ingeniero de Software (Tercero para Chevron)',
        en: 'Software Engineer (Chevron Contractor)',
      },
      organization: 'CORPORACIÓN SOLINTEC · Venezuela',
      period: { es: '02/2023 — 06/2026', en: '02/2023 — 06/2026' },
      summary: {
        es: 'Desarrollo de aplicaciones empresariales en Angular y C#, automatización con Microsoft Power Platform y gestión cloud con Azure y Azure DevOps.',
        en: 'Developed enterprise applications in Angular and C#, corporate automations with Microsoft Power Platform, and cloud CI/CD with Azure DevOps.',
      },
      highlights: {
        es: [
          'Automatización de solicitud de vacaciones, permisos y pago de bono vacacional en C# y Angular con aprobaciones en dos niveles.',
          'Solución en Power Apps y Power Automate para solicitudes de pago de deuda de empresa mixta a proveedores bajo parámetros auditables.',
          'Reportes en Power BI sobre datos de pozos petroleros y despliegues CI/CD con Azure y Azure DevOps.',
        ],
        en: [
          'Built employee vacation, leave, and vacation bonus automation in C# and Angular with two-level approvals.',
          'Engineered Power Apps and Power Automate workflows for joint-venture vendor debt payment requests under auditable parameters.',
          'Created Power BI oil well reports and managed CI/CD deployments on Azure and Azure DevOps.',
        ],
      },
    },
    {
      role: {
        es: 'Desarrollador de Software .NET (Remoto)',
        en: '.NET Software Developer (Remote)',
      },
      organization: 'Inversiones Reltech Servicios SAS · Colombia',
      period: { es: '10/2020 — 02/2023', en: '10/2020 — 02/2023' },
      summary: {
        es: 'Desarrollo autónomo de software web a la medida gestionando el ciclo de vida completo con Angular en frontend y C#/.NET en backend.',
        en: 'Autonomous full-lifecycle development of custom web software using Angular on the frontend and C#/.NET on the backend.',
      },
      highlights: {
        es: [
          'Desarrollo de plataforma SaaS B2B para evaluación de talento y selección de personal (Angular, .NET Core 3.1 y SQL Server).',
          'Diseño de interfaces dinámicas y APIs RESTful con lógica de negocio robusta.',
        ],
        en: [
          'Built a B2B SaaS platform for talent assessment and recruitment (Angular, .NET Core 3.1, SQL Server).',
          'Designed dynamic interfaces and RESTful APIs backed by solid business logic.',
        ],
      },
    },
    {
      role: {
        es: 'Coordinador de Soporte',
        en: 'Support Coordinator',
      },
      organization: 'Global Advisor Consultores · Venezuela',
      period: { es: '02/2020 — 02/2023', en: '02/2020 — 02/2023' },
      summary: {
        es: 'Coordinación y ejecución de soporte técnico directo para clientes de Saint Administrativo, administración de SQL Server y reportes personalizados.',
        en: 'Coordinated and delivered direct technical support for Saint ERP clients, SQL Server administration, and custom reporting.',
      },
      highlights: {
        es: [
          'Administración de bases de datos SQL Server y creación de reportes personalizados en Saint Administrativo.',
          'Resolución de fallas operativas, mantenimiento de hardware e impresoras fiscales.',
        ],
        en: [
          'Administered SQL Server databases and built custom reports in Saint Administrativo.',
          'Resolved production user incidents and maintained fiscal printer and hardware environments.',
        ],
      },
    },
    {
      role: {
        es: 'Desarrollador de Aplicaciones Web y Desktop .NET',
        en: '.NET Web & Desktop Application Developer',
      },
      organization: 'Avior Airlines C.A. · Venezuela',
      period: { es: '06/2016 — 10/2020', en: '06/2016 — 10/2020' },
      summary: {
        es: 'Desarrollo de aplicaciones web (ASP.NET MVC 5 / Razor) y de escritorio (C# y VB.NET) con SQL Server e integración de APIs con Sabre Airlines Solutions.',
        en: 'Built web (ASP.NET MVC 5 / Razor) and desktop (C# and VB.NET) applications with SQL Server and API integrations with Sabre Airlines Solutions.',
      },
      highlights: {
        es: [
          'Plataforma de trazabilidad logística de equipaje desde check-in hasta entrega en destino.',
          'Sistema interno de solicitud de vacaciones y beneficios para el personal de la aerolínea.',
          'Integración de APIs y Web Services con la plataforma Sabre Airlines Solutions.',
        ],
        en: [
          'Built passenger baggage logistics tracking from check-in through destination delivery.',
          'Developed an internal employee vacation and benefits management portal.',
          'Integrated APIs and Web Services with Sabre Airlines Solutions.',
        ],
      },
    },
    {
      role: {
        es: 'Coordinador de Soporte Técnico & Programador .NET',
        en: 'Technical Support Coordinator & .NET Programmer',
      },
      organization: 'Supéra-T, C.A. & Optimus Group C.A. · Venezuela',
      period: { es: '01/2013 — 06/2016', en: '01/2013 — 06/2016' },
      summary: {
        es: 'Desarrollo de aplicaciones web (ASP.NET MVC, PHP) y de escritorio (C#, VB.NET) con bases de datos relacionales, integración de periféricos y liderazgo de equipos técnicos.',
        en: 'Built web (ASP.NET MVC, PHP) and desktop (C#, VB.NET) software with relational databases, peripheral hardware integrations, and technical team leadership.',
      },
      highlights: {
        es: [
          'Supéra-T (02/2016–06/2016): Coordinador liderando equipos de 3 a 5 personas, implantación de Saint y soporte técnico.',
          'Optimus Group (04/2015–02/2016) & Supéra-T (01/2013–04/2015): Programador .NET conectando software con lectores de huellas, escáneres e impresoras vía APIs.',
          'Manejo de SQL Server, PostgreSQL y MySQL en soluciones empresariales a la medida.',
        ],
        en: [
          'Supéra-T (02/2016–06/2016): Led technical teams of 3–5 people on Saint ERP deployments and support.',
          'Optimus Group (04/2015–02/2016) & Supéra-T (01/2013–04/2015): .NET developer integrating fingerprint readers, scanners, and printers via APIs.',
          'Worked across SQL Server, PostgreSQL, and MySQL for custom business applications.',
        ],
      },
    },
  ] as ExperienceItem[],

  skillGroups: [
    {
      title: { es: 'Dominio principal (Hands-on)', en: 'Core Stack (Hands-on)' },
      items: ['C# / .NET / .NET Core', 'ASP.NET MVC / Razor', 'Angular', 'TypeScript', 'VB.NET', 'PHP', 'HTML / CSS / jQuery'],
    },
    {
      title: { es: 'Bases de datos, BI & ERP', en: 'Databases, BI & ERP' },
      items: ['SQL Server', 'PostgreSQL', 'MySQL', 'Power BI', 'SAP Business One', 'Saint Enterprise / Admin'],
    },
    {
      title: { es: 'Cloud, Automatización & Integraciones', en: 'Cloud, Automation & Integrations' },
      items: ['Azure & Azure DevOps', 'Power Apps', 'Power Automate', 'REST APIs', 'Sabre Airlines API', 'Scrum'],
    },
    {
      title: { es: 'Herramientas & Stack asistido', en: 'Tooling & Assisted Stack' },
      items: ['Git & GitHub', 'Cloudflare Pages', 'Node.js', 'React (asistido / auditoría)', 'Python (asistido / auditoría)'],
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
    eyebrow: { es: 'CASOS CORPORATIVOS Y PROYECTOS', en: 'ENTERPRISE & PERSONAL WORK' },
    title: { es: 'Proyectos corporativos y desarrollos propios', en: 'Corporate case studies & active projects' },
    subtitle: {
      es: 'Sistemas entregados en producción para empresas y proyectos propios desarrollados en paralelo.',
      en: 'Production systems delivered for enterprises alongside proprietary and client projects.',
    },
    filters: {
      all: { es: 'Todos', en: 'All' },
      corporate: { es: 'Corporativos', en: 'Enterprise' },
      production: { es: 'En producción', en: 'In production' },
      in_development: { es: 'En desarrollo', en: 'In development' },
    },
    statusLabels: {
      corporate: { es: 'Caso corporativo', en: 'Enterprise case' },
      production: { es: 'En producción', en: 'In production' },
      in_development: { es: 'En desarrollo', en: 'In development' },
    },
    liveDemo: { es: 'Ver sitio', en: 'Live site' },
    viewRepo: { es: 'Repositorio', en: 'Repository' },
    privateRepoNote: { es: 'Proyecto corporativo / privado · Detalles bajo solicitud', en: 'Corporate / private project · Details on request' },
  },
  about: {
    eyebrow: { es: 'SOBRE MÍ', en: 'ABOUT ME' },
    stackTitle: { es: 'Stack técnico y herramientas', en: 'Technical stack & tools' },
    educationTitle: { es: 'Educación e idiomas', en: 'Education & languages' },
  },
  experience: {
    eyebrow: { es: 'TRAYECTORIA (2013 — 2026)', en: 'EXPERIENCE (2013 — 2026)' },
    title: { es: 'Experiencia laboral', en: 'Work experience' },
    cvCardTitle: { es: '¿Necesitas mi currículum en PDF?', en: 'Need my resume in PDF?' },
    cvCardText: {
      es: 'Descarga mi currículum en PDF o escríbeme directamente por correo o WhatsApp.',
      en: 'Download my PDF resume or reach out directly via email or WhatsApp.',
    },
  },
  contact: {
    eyebrow: { es: 'CONTACTO', en: 'CONTACT' },
    title: { es: '¿Tienes una oportunidad laboral o un proyecto?', en: 'Have a role or project in mind?' },
    subtitle: {
      es: 'Puedes escribirme directamente por correo, WhatsApp, LinkedIn o mediante este formulario.',
      en: 'Feel free to reach out via email, WhatsApp, LinkedIn, or the form below.',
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
