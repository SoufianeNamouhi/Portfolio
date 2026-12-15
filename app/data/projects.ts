import type { Project } from '~/types/content'

export const projects: Project[] = [
  {
    slug: 'metaphore',
    name: 'Metaphore',
    category: 'Enterprise Management Software',
    tagline: 'Enterprise Management Software',
    description:
      'Contributed to modernizing enterprise interfaces and developing complex business modules using modern front-end technologies.',
    featured: true,
    professional: true,
    draft: false,
    year: null,
    role: 'Front-End Developer — KAY Technology',
    stack: ['Vue.js', 'TypeScript', 'Vuetify', 'Pinia', 'REST APIs'],
    highlights: ['Enterprise workflows', 'Complex business interfaces', 'UI modernization'],
    responsibilities: [
      'Developed complex, data-dense business interfaces used in daily operations.',
      'Built reusable Vue.js components that keep modules consistent and maintainable.',
      'Integrated front-end views with REST APIs across multiple business workflows.',
      'Improved responsiveness, usability and performance of existing production screens.',
    ],
    sections: [
      {
        label: '// CONTEXT',
        title: 'A platform at the center of daily operations',
        body: [
          'Metaphore is an enterprise management platform used to run daily business operations. Work on it spans many modules, each with its own workflows, permissions and data requirements.',
          'My contribution focused on the front end: making complex operational screens reliable, consistent and maintainable for the people who use them every day.',
        ],
      },
      {
        label: '// APPROACH',
        title: 'Maintain first, improve continuously',
        body: [
          'Most of the work happens inside a living production system: understanding existing behavior before changing it, keeping interfaces consistent, and making each change safe to ship.',
          'New features are built as reusable components wired to well-defined API contracts, so the same patterns hold across modules.',
        ],
      },
    ],
    challenges: [
      {
        title: 'Complex business workflows',
        body: 'Operational modules combine many states, roles and validation rules. The interface has to keep that complexity understandable without hiding required control.',
      },
      {
        title: 'Data-dense screens',
        body: 'Tables, filters and forms carry large amounts of operational data. Keeping them fast and readable on everyday hardware is a constant concern.',
      },
      {
        title: 'Evolving a production UI',
        body: 'Changes must respect established behavior and design conventions, so improvements land without disrupting the people who rely on the system daily.',
      },
    ],
    imageUrl: '/images/projects/metaphore-login.jpg',
    visual: 'dashboard',
  },
  {
    slug: 'metaphore-client',
    name: 'Metaphore Client',
    category: 'Enterprise Client Portal',
    tagline: 'Enterprise Client Portal',
    description:
      'Contributed to building responsive, intuitive customer-facing interfaces and improving the overall user experience of the client portal.',
    featured: false,
    professional: true,
    draft: false,
    year: null,
    role: 'Front-End Developer — KAY Technology',
    stack: ['Vue.js', 'Vuetify', 'Pinia', 'Axios', 'REST APIs'],
    highlights: ['Responsive UI', 'User experience', 'Role-based permissions'],
    responsibilities: [
      'Built responsive, customer-facing views designed for non-technical users.',
      'Turned multi-step business workflows into clear, guided interfaces.',
      'Applied role-based permissions consistently across the portal UI.',
      'Composed every screen mobile-first — customers use phones as much as desktops.',
    ],
    sections: [
      {
        label: '// CONTEXT',
        title: 'Opening the platform to customers',
        body: [
          'Metaphore Client gives customers direct access to the platform through a focused, responsive portal — without going through internal teams.',
          'The portal presents complex operations through an interface designed for people who have never seen the internal system.',
        ],
      },
      {
        label: '// APPROACH',
        title: 'Complex operations, simple screens',
        body: [
          'Each workflow is broken into clear steps with explicit states, so customers always know where things stand.',
          'Role-based permissions shape what each account can see and do, enforced in the interface in step with the backend.',
        ],
      },
    ],
    challenges: [
      {
        title: 'Permissions in the UI',
        body: 'Different customer roles see different data and actions. The interface derives its behavior from permissions consistently across every screen.',
      },
      {
        title: 'Responsive by default',
        body: 'Customers use the portal on phones as much as desktops, so every view is composed mobile-first.',
      },
      {
        title: 'Clarity for non-technical users',
        body: 'Customer-facing screens must explain themselves: labels, states and feedback designed so nobody needs a manual.',
      },
    ],
    imageUrl: '/images/projects/metaphore-client-login.jpg',
    visual: 'portal',
  },
  {
    slug: 'custom-enterprise-applications',
    name: 'Custom Enterprise Applications',
    category: 'Tailored Business Software',
    tagline: 'Tailored Business Software',
    description:
      'Custom applications built for specific clients: DeliveryPro and MyLynx — delivery applications tailored to each company’s operations — and a custom application developed specifically for Aginode.',
    featured: false,
    professional: true,
    draft: false,
    year: null,
    role: 'Front-End Developer — KAY Technology',
    stack: ['Vue.js', 'Vuetify', 'REST APIs'],
    highlights: ['Custom interfaces', 'Business workflows', 'Responsive design'],
    responsibilities: [
      'Built custom front-end interfaces tailored to each application’s workflows.',
      'Integrated REST APIs and kept the UI consistent across products.',
      'Adapted shared component patterns to different business requirements.',
    ],
    sections: [
      {
        label: '// OVERVIEW',
        title: 'Focused tools for specific workflows',
        body: [
          'Alongside the main platform, I contributed front-end work to custom applications built for specific clients: DeliveryPro and MyLynx, two delivery applications tailored to each company’s operations, and a custom application developed specifically for Aginode.',
          'Each application serves one client’s workflow; these are private products, so details stay intentionally high-level.',
        ],
      },
    ],
    challenges: [
      {
        title: 'Consistency across products',
        body: 'Different applications, same standard: shared patterns keep the interfaces predictable without forcing identical screens.',
      },
    ],
    imageUrl: '/images/projects/custom-apps-login.jpg',
    visual: 'operations',
  },
  {
    slug: 'fuelms',
    name: 'FuelMS',
    category: 'Fuel Management System',
    tagline: 'Fuel Management System',
    description:
      'Decision-support system for fuel procurement: tender preparation and planning, stock optimization, purchase cost control and maintenance inventory for fuel operations.',
    featured: false,
    professional: true,
    draft: false,
    year: null,
    role: 'Front-End Developer — KAY Technology',
    stack: ['Vue.js', 'TypeScript', 'Vuetify', 'REST APIs'],
    highlights: ['Procurement workflows', 'Stock optimization', 'Reporting & archiving'],
    responsibilities: [
      'Built front-end views for fuel procurement workflows: tenders, planning and budgets.',
      'Developed stock management interfaces balancing availability against inventory value.',
      'Implemented reporting and document archiving flows for procurement records.',
      'Integrated maintenance inventory tracking within the management screens.',
    ],
    sections: [
      {
        label: '// CONTEXT',
        title: 'Managing fuel procurement end to end',
        body: [
          'FuelMS is a decision-support system for fuel purchasing: it tracks and plans the technical, budgetary and organizational sides of fuel procurement operations.',
          'The system covers tender preparation and cost planning, stock optimization while keeping availability high, purchase cost control, and the archiving of procurement and stock documents.',
        ],
      },
      {
        label: '// APPROACH',
        title: 'Decision support, not just screens',
        body: [
          'The interface is built as a decision-support tool: clear states, cost visibility and reporting flows that surface what matters to the service and its hierarchy.',
          'Maintenance inventory and its documentation are inventoried and tracked inside the same operational screens.',
        ],
      },
    ],
    challenges: [
      {
        title: 'Budget and stock balance',
        body: 'Optimizing stock value while maintaining satisfactory fuel availability requires interfaces that make costs, quantities and forecasts readable at a glance.',
      },
      {
        title: 'Document discipline',
        body: 'Every procurement and stock record must be kept and archived correctly, so document flows are explicit and traceable in the UI.',
      },
      {
        title: 'Regular reporting',
        body: 'Activity reporting to hierarchy is part of the workflow, so reporting screens are first-class, not an afterthought.',
      },
    ],
    imageUrl: '/images/projects/fuelms-home.jpg',
    visual: 'reporting',
  },
  {
    slug: 'liftmad',
    name: 'LiftMad',
    category: 'Mobile Application',
    tagline: 'Mobile Application',
    description:
      'Personal mobile application built with Flutter: one Dart codebase shipping a native experience on both iOS and Android.',
    featured: false,
    professional: false,
    draft: false,
    year: null,
    role: 'Mobile Developer',
    stack: ['Flutter', 'Dart', 'iOS', 'Android'],
    highlights: ['Cross-platform', 'Flutter UI', 'iOS & Android'],
    responsibilities: [
      'Designed and built the app interface with Flutter widgets: layouts, navigation and state.',
      'Maintained a single Dart codebase targeting both iOS and Android.',
      'Handled builds and testing across both mobile ecosystems.',
    ],
    sections: [
      {
        label: '// OVERVIEW',
        title: 'One codebase, two platforms',
        body: [
          'LiftMad is a personal mobile project built with Flutter. The point of the exercise: a native-feeling application on iOS and Android without maintaining two separate codebases.',
          'Mobile development complements my web work — same care for interfaces, different constraints: touch input, small screens and platform conventions.',
        ],
      },
    ],
    challenges: [
      {
        title: 'Two platforms, one UI',
        body: 'iOS and Android carry different conventions. The interface has to feel at home on both while sharing a single widget tree.',
      },
      {
        title: 'Mobile constraints',
        body: 'Small screens and touch input demand different layout, spacing and performance decisions than desktop web applications.',
      },
    ],
    imageUrl: '/images/projects/liftmad.jpg',
    visual: 'portal',
  },
  {
    slug: 'unity-game-development',
    name: 'Game Development',
    category: 'Game Development',
    tagline: 'Game Development',
    description:
      'Personal game development with the Unity engine: gameplay prototypes written in C#, built with AI-assisted development workflows to iterate faster.',
    featured: false,
    professional: false,
    draft: false,
    year: null,
    role: 'Game Developer — personal projects',
    stack: ['Unity', 'C#', 'AI-assisted development'],
    highlights: ['Unity engine', 'C# scripting', 'AI-assisted workflow'],
    responsibilities: [
      'Build gameplay prototypes and mechanics in Unity with C# scripts.',
      'Use AI coding tools to accelerate prototyping, API exploration and debugging.',
      'Work with game loops, physics and input systems — a different discipline from web development.',
    ],
    sections: [
      {
        label: '// OVERVIEW',
        title: 'A different kind of engineering',
        body: [
          'Outside of enterprise work, I develop games with the Unity engine. Game development exercises a different muscle: real-time loops, physics, animation and player experience instead of forms and business workflows.',
          'AI-assisted development is part of the workflow — AI tools help prototype faster and explore the engine, while design and architecture decisions stay human.',
        ],
      },
    ],
    challenges: [
      {
        title: 'Real-time thinking',
        body: 'A game loop runs every frame, not per request. State, timing and performance have to be reasoned about continuously.',
      },
      {
        title: 'AI as a multiplier, not a crutch',
        body: 'AI tools speed up boilerplate and exploration, but generated code still needs review, testing and integration discipline to become reliable gameplay.',
      },
    ],
    imageUrl: '/images/projects/red-creek.jpg',
    visual: 'dashboard',
  },
]

// Preserve direct links to case studies from the older portfolio.
const archivedProjects: Project[] = [
  {
    slug: 'deliverypro',
    name: 'DeliveryPro',
    category: 'Delivery Management',
    tagline: 'Delivery & logistics operations',
    description:
      'Delivery-management software for organizing and following delivery operations. Detailed feature list remains an editable placeholder pending disclosure review.',
    featured: false,
    professional: true,
    draft: true,
    year: null,
    role: 'Full-Stack Developer',
    stack: ['Vue.js', 'Java', 'Spring Boot', 'PostgreSQL'],
    highlights: ['Delivery workflows', 'Responsive UI'],
    responsibilities: [
      'Contributed to the delivery management interface and its backend integration.',
      'Further detail to be confirmed before public disclosure.',
    ],
    sections: [
      {
        label: '// OVERVIEW',
        title: 'Delivery operations, structured',
        body: [
          'DeliveryPro supports the organization and follow-up of delivery operations. This case study is a draft: responsibilities and features are documented at a high level until they are reviewed for public disclosure.',
        ],
      },
    ],
    challenges: [
      {
        title: 'Operational clarity',
        body: 'Delivery workflows involve many moving parts; the interface prioritizes clear status and quick access to the information operators need.',
      },
    ],
    visual: 'logistics',
  },
  {
    slug: 'metaphore-postgresql',
    name: 'Metaphore PostgreSQL',
    category: 'Maintenance & Data',
    tagline: 'Application maintenance & PostgreSQL integration',
    description:
      'Maintenance and evolution of enterprise application modules backed by PostgreSQL: data-layer work, query improvements and reporting support.',
    featured: false,
    professional: true,
    draft: true,
    year: null,
    role: 'Full-Stack Developer',
    stack: ['PostgreSQL', 'SQL', 'Java', 'Spring Boot', 'Vue.js'],
    highlights: ['PostgreSQL', 'Data layer', 'Maintenance'],
    responsibilities: [
      'Maintained and improved application modules backed by PostgreSQL.',
      'Worked on data-layer queries supporting operational and reporting screens.',
      'Verified scope of responsibilities to be detailed after disclosure review.',
    ],
    sections: [
      {
        label: '// OVERVIEW',
        title: 'Keeping the data layer healthy',
        body: [
          'This entry covers maintenance work on enterprise modules backed by PostgreSQL. The case study is a draft and will be expanded with verified detail.',
        ],
      },
    ],
    challenges: [
      {
        title: 'Safe evolution',
        body: 'Data-layer changes on a production system demand careful verification: every query improvement must preserve existing behavior.',
      },
    ],
    visual: 'operations',
  },
  {
    slug: 'metaphore-sdtm',
    name: 'Metaphore SDTM',
    category: 'Transport & Missions',
    tagline: 'Transport & mission management',
    description:
      'Transport and mission management within the Metaphore ecosystem. Description and assets will be completed with authorized material only.',
    featured: false,
    professional: true,
    draft: true,
    year: null,
    role: 'Full-Stack Developer',
    stack: ['Vue.js', 'Java', 'Spring Boot', 'PostgreSQL'],
    highlights: ['Mission management', 'Transport operations'],
    responsibilities: [
      'Contributed to transport and mission management features.',
      'Authorized description pending — this entry is intentionally minimal.',
    ],
    sections: [
      {
        label: '// OVERVIEW',
        title: 'Missions, planned and followed',
        body: [
          'Metaphore SDTM covers transport and mission management. This case study is a draft pending authorized descriptions and assets.',
        ],
      },
    ],
    challenges: [
      {
        title: 'Planning under constraints',
        body: 'Mission management combines schedules, resources and operational constraints; the interface keeps plans legible as conditions change.',
      },
    ],
    visual: 'reporting',
  },
]

export const featuredProjects = projects.filter((project) => project.featured)

export function getProject(slug: string): Project | undefined {
  return (
    projects.find((project) => project.slug === slug) ??
    archivedProjects.find((project) => project.slug === slug)
  )
}

export function nextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug)
  return projects[(index + 1) % projects.length] ?? projects[0]!
}
