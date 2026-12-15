import type { ExperienceEntry, Project } from '~/types/content'

export const frenchProjects: Record<
  string,
  Partial<
    Pick<
      Project,
      | 'category'
      | 'tagline'
      | 'description'
      | 'role'
      | 'highlights'
      | 'responsibilities'
      | 'sections'
      | 'challenges'
    >
  >
> = {
  metaphore: {
    category: 'Logiciel de gestion d’entreprise',
    tagline: 'Plateforme d’opérations d’entreprise',
    description:
      'Contribution à la modernisation des interfaces d’entreprise et au développement de modules métier complexes avec des technologies front-end modernes.',
    role: 'Développeur Front-End — KAY Technology',
    highlights: ['Workflows d’entreprise', 'Interfaces métier complexes', 'Modernisation de l’UI'],
    responsibilities: [
      'Développement d’interfaces métier complexes et denses en données, utilisées dans les opérations quotidiennes.',
      'Création de composants Vue.js réutilisables qui gardent les modules cohérents et maintenables.',
      'Intégration des vues front-end avec des API REST à travers de multiples workflows métier.',
      'Amélioration de la responsivité, de l’ergonomie et des performances des écrans en production.',
    ],
    sections: [
      {
        label: '// CONTEXTE',
        title: 'Une plateforme au cœur des opérations quotidiennes',
        body: [
          'Metaphore est une plateforme de gestion d’entreprise utilisée pour piloter les opérations quotidiennes. Le travail couvre de nombreux modules, chacun avec ses workflows, permissions et exigences de données.',
          'Ma contribution s’est concentrée sur le front-end : rendre des écrans opérationnels complexes fiables, cohérents et maintenables pour les personnes qui les utilisent chaque jour.',
        ],
      },
      {
        label: '// APPROCHE',
        title: 'Maintenir d’abord, améliorer en continu',
        body: [
          'L’essentiel du travail se déroule dans un système en production vivant : comprendre le comportement existant avant de le modifier, garder les interfaces cohérentes et rendre chaque changement sûr à livrer.',
          'Les nouvelles fonctionnalités sont construites comme des composants réutilisables reliés à des contrats d’API bien définis, pour que les mêmes patterns tiennent sur tous les modules.',
        ],
      },
    ],
    challenges: [
      {
        title: 'Workflows métier complexes',
        body: 'Les modules opérationnels combinent de nombreux états, rôles et règles de validation. L’interface doit garder cette complexité compréhensible sans masquer le contrôle nécessaire.',
      },
      {
        title: 'Écrans denses en données',
        body: 'Tableaux, filtres et formulaires transportent de grandes quantités de données opérationnelles. Les garder rapides et lisibles sur du matériel courant est une préoccupation constante.',
      },
      {
        title: 'Faire évoluer une UI en production',
        body: 'Les changements doivent respecter le comportement établi et les conventions de design, pour que les améliorations arrivent sans perturber ceux qui dépendent du système chaque jour.',
      },
    ],
  },
  'metaphore-client': {
    category: 'Portail client d’entreprise',
    tagline: 'Portail orienté client',
    description:
      'Contribution à la création d’interfaces client responsives et intuitives et à l’amélioration de l’expérience utilisateur globale du portail client.',
    role: 'Développeur Front-End — KAY Technology',
    highlights: ['UI responsive', 'Expérience utilisateur', 'Permissions par rôle'],
    responsibilities: [
      'Création de vues orientées client, responsives, pensées pour des utilisateurs non techniques.',
      'Transformation de workflows métier multi-étapes en interfaces claires et guidées.',
      'Application cohérente des permissions par rôle dans toute l’UI du portail.',
      'Composition de chaque écran en mobile-first — les clients utilisent autant le téléphone que l’ordinateur.',
    ],
    sections: [
      {
        label: '// CONTEXTE',
        title: 'Ouvrir la plateforme aux clients',
        body: [
          'Metaphore Client donne aux clients un accès direct à la plateforme via un portail ciblé et responsive — sans passer par les équipes internes.',
          'Le portail présente des opérations complexes à travers une interface conçue pour des personnes qui n’ont jamais vu le système interne.',
        ],
      },
      {
        label: '// APPROCHE',
        title: 'Opérations complexes, écrans simples',
        body: [
          'Chaque workflow est découpé en étapes claires avec des états explicites, pour que les clients sachent toujours où en sont les choses.',
          'Les permissions par rôle définissent ce que chaque compte peut voir et faire, appliquées dans l’interface au même rythme que le back-end.',
        ],
      },
    ],
    challenges: [
      {
        title: 'Les permissions dans l’UI',
        body: 'Différents rôles clients voient différentes données et actions. L’interface dérive son comportement des permissions de façon cohérente sur chaque écran.',
      },
      {
        title: 'Responsive par défaut',
        body: 'Les clients utilisent le portail autant sur téléphone que sur ordinateur : chaque vue est composée mobile-first.',
      },
      {
        title: 'Clarté pour utilisateurs non techniques',
        body: 'Les écrans orientés client doivent s’expliquer d’eux-mêmes : libellés, états et retours conçus pour qu’aucun manuel ne soit nécessaire.',
      },
    ],
  },
  'custom-enterprise-applications': {
    category: 'Logiciels métier sur mesure',
    tagline: 'DeliveryPro · MyLynx · Aginode',
    description:
      'Applications sur mesure construites pour des clients spécifiques : DeliveryPro et MyLynx — des applications de livraison adaptées aux opérations de chaque entreprise — et une application personnalisée développée spécialement pour Aginode.',
    role: 'Développeur Front-End — KAY Technology',
    highlights: ['Interfaces sur mesure', 'Workflows métier', 'Design responsive'],
    responsibilities: [
      'Création d’interfaces front-end sur mesure adaptées aux workflows de chaque application.',
      'Intégration d’API REST et maintien de la cohérence de l’UI entre les produits.',
      'Adaptation de patterns de composants partagés à des besoins métier différents.',
    ],
    sections: [
      {
        label: '// VUE D’ENSEMBLE',
        title: 'Des outils ciblés pour des workflows spécifiques',
        body: [
          'Aux côtés de la plateforme principale, j’ai contribué au front-end d’applications sur mesure construites pour des clients spécifiques : DeliveryPro et MyLynx, deux applications de livraison adaptées aux opérations de chaque entreprise, et une application personnalisée développée spécialement pour Aginode.',
          'Chaque application sert le workflow d’un client ; ce sont des produits privés, les détails restent donc volontairement généraux.',
        ],
      },
    ],
    challenges: [
      {
        title: 'Cohérence entre produits',
        body: 'Des applications différentes, le même standard : des patterns partagés gardent les interfaces prévisibles sans imposer des écrans identiques.',
      },
    ],
  },
  fuelms: {
    category: 'Système de gestion des carburants',
    tagline: 'Approvisionnement & gestion des stocks de combustibles',
    description:
      'Outil d’aide à la décision pour l’achat de combustibles : préparation et planification des appels d’offres, optimisation des stocks, maîtrise des coûts d’achat et inventaire des maintenances.',
    role: 'Développeur Front-End — KAY Technology',
    highlights: [
      'Workflows d’approvisionnement',
      'Optimisation des stocks',
      'Reporting & archivage',
    ],
    responsibilities: [
      'Création des vues front-end pour les workflows d’approvisionnement en carburant : appels d’offres, planification et budgets.',
      'Développement d’interfaces de gestion des stocks équilibrant disponibilité et valeur d’inventaire.',
      'Mise en place des flux de reporting et d’archivage des dossiers d’approvisionnement.',
      'Intégration du suivi et de la documentation des maintenances dans les écrans de gestion.',
    ],
    sections: [
      {
        label: '// CONTEXTE',
        title: 'Gérer l’achat de combustibles de bout en bout',
        body: [
          'FuelMS est un système de management et de gestion de l’achat de combustibles : il permet de suivre et programmer les aspects techniques, budgétaires et organisationnels des opérations d’approvisionnement.',
          'Le système couvre la préparation et la planification des appels d’offres avec leurs coûts, l’optimisation du stock en maintenant une disponibilité satisfaisante, la maîtrise des coûts d’achat, et la bonne tenue et l’archivage des dossiers d’approvisionnements et de gestion des stocks.',
        ],
      },
      {
        label: '// APPROCHE',
        title: 'Une aide à la décision, pas juste des écrans',
        body: [
          'L’interface est conçue comme un outil d’aide à la décision : états clairs, visibilité des coûts et flux de reporting qui remontent l’essentiel au service et à sa hiérarchie.',
          'L’inventaire et la documentation des maintenances sont intégrés dans les mêmes écrans opérationnels.',
        ],
      },
    ],
    challenges: [
      {
        title: 'Équilibre budget / stock',
        body: 'Diminuer la valeur du stock tout en maintenant une disponibilité satisfaisante exige des interfaces qui rendent coûts, quantités et prévisions lisibles d’un coup d’œil.',
      },
      {
        title: 'Discipline documentaire',
        body: 'Chaque dossier d’approvisionnement et de gestion des stocks doit être tenu et archivé correctement : les flux documentaires sont explicites et traçables dans l’UI.',
      },
      {
        title: 'Reporting régulier',
        body: 'Le reporting régulier des activités à la hiérarchie fait partie du workflow : les écrans de reporting sont traités en priorité, pas comme un ajout.',
      },
    ],
  },
  liftmad: {
    category: 'Application mobile',
    tagline: 'Application cross-platform — iOS & Android',
    description:
      'Application mobile personnelle construite avec Flutter : une seule codebase Dart qui livre une expérience native sur iOS et Android.',
    role: 'Développeur mobile',
    highlights: ['Cross-platform', 'UI Flutter', 'iOS & Android'],
    responsibilities: [
      'Conception et construction de l’interface de l’application avec les widgets Flutter : layouts, navigation et état.',
      'Maintien d’une seule codebase Dart ciblant iOS et Android.',
      'Gestion des builds et des tests sur les deux écosystèmes mobiles.',
    ],
    sections: [
      {
        label: '// VUE D’ENSEMBLE',
        title: 'Une codebase, deux plateformes',
        body: [
          'LiftMad est un projet mobile personnel construit avec Flutter. L’objectif de l’exercice : une application au feeling natif sur iOS et Android sans maintenir deux codebases séparées.',
          'Le développement mobile complète mon travail web — même exigence sur les interfaces, contraintes différentes : saisie tactile, petits écrans et conventions de plateforme.',
        ],
      },
    ],
    challenges: [
      {
        title: 'Deux plateformes, une UI',
        body: 'iOS et Android portent des conventions différentes. L’interface doit se sentir chez elle sur les deux tout en partageant un seul arbre de widgets.',
      },
      {
        title: 'Contraintes mobiles',
        body: 'Petits écrans et saisie tactile exigent des décisions de layout, d’espacement et de performance différentes des applications web desktop.',
      },
    ],
  },
  'unity-game-development': {
    category: 'Développement de jeux',
    tagline: 'Moteur Unity & C#',
    description:
      'Développement de jeux personnel avec le moteur Unity : prototypes de gameplay écrits en C#, construits avec des workflows de développement assistés par IA pour itérer plus vite.',
    role: 'Développeur de jeux — projets personnels',
    highlights: ['Moteur Unity', 'Scripting C#', 'Workflow assisté par IA'],
    responsibilities: [
      'Construction de prototypes et mécaniques de gameplay dans Unity avec des scripts C#.',
      'Utilisation d’outils de code IA pour accélérer le prototypage, l’exploration des API et le débogage.',
      'Travail avec les game loops, la physique et les systèmes d’input — une discipline différente du développement web.',
    ],
    sections: [
      {
        label: '// VUE D’ENSEMBLE',
        title: 'Un autre type d’ingénierie',
        body: [
          'En dehors du travail d’entreprise, je développe des jeux avec le moteur Unity. Le développement de jeux exerce un autre muscle : boucles temps réel, physique, animation et expérience joueur au lieu de formulaires et workflows métier.',
          'Le développement assisté par IA fait partie du workflow — les outils IA aident à prototyper plus vite et à explorer le moteur, tandis que les décisions de design et d’architecture restent humaines.',
        ],
      },
    ],
    challenges: [
      {
        title: 'Penser en temps réel',
        body: 'Une game loop tourne à chaque frame, pas à chaque requête. L’état, le timing et la performance doivent être raisonnés en continu.',
      },
      {
        title: 'L’IA comme multiplicateur, pas comme béquille',
        body: 'Les outils IA accélèrent le boilerplate et l’exploration, mais le code généré exige toujours relecture, tests et discipline d’intégration pour devenir un gameplay fiable.',
      },
    ],
  },
}

export const frenchExperience: Record<
  string,
  Partial<Pick<ExperienceEntry, 'period' | 'title' | 'body'>>
> = {
  now: {
    period: 'Aujourd’hui',
    title: 'Développement front-end sur des systèmes d’entreprise',
    body: 'Développement et modernisation d’applications web d’entreprise chez KAY Technology : interfaces métier complexes, composants Vue.js réutilisables et intégration d’API REST sur des systèmes en production.',
  },
  growth: {
    period: 'En continu',
    title: 'Des responsabilités grandissantes sur les projets',
    body: 'De modules isolés à des contributions sur plusieurs applications d’entreprise — plateformes logistiques, portails clients, workflows de reporting — avec une ownership croissante de l’architecture front-end et de l’intégration d’API.',
  },
  start: {
    period: 'Début de carrière',
    title: 'Premier rôle professionnel en développement logiciel',
    body: 'Début du travail professionnel sur de vrais systèmes en production : apprendre comment les besoins métier deviennent des logiciels, et combien la maintenance, la fiabilité et la clarté comptent une fois que les utilisateurs dépendent de votre code.',
  },
  education: {
    period: '2021',
    title: 'Diplôme de Technicien Spécialisé (DTS), Bac+2',
    body: 'Obtention du diplôme DTS — la fondation : bases de la programmation, bases de données, technologies web et les premiers projets qui ont fait du logiciel une orientation de carrière.',
  },
}

export const frenchTechnologies: Record<string, string> = {
  vue: 'Framework front-end principal. Utilisé pour construire des applications d’entreprise, des interfaces métier complexes, des composants réutilisables et des tableaux de bord responsives.',
  javascript:
    'Langage central de chaque projet. Flux de données asynchrones, interfaces riches en DOM et la logique métier qui vit dans le navigateur.',
  typescript:
    'Le typage statique là où il paie : contrats d’API, props de composants et modèles partagés sur des codebases plus larges.',
  'html-css':
    'Structure de document sémantique, markup accessible et layouts responsives. La couche sur laquelle tout le reste repose.',
  vuetify:
    'Framework de composants utilisé sur les applications Vue d’entreprise : data tables, formulaires et patterns de navigation pensés pour des écrans opérationnels denses.',
  tailwind:
    'Styling utility-first pour des interfaces personnalisées — dont ce portfolio — avec des design tokens mappés en propriétés CSS.',
  java: 'Langage back-end des systèmes d’entreprise sur lesquels je travaille : services, règles métier et intégrations derrière le front-end.',
  'spring-boot':
    'Développement d’API REST et de services applicatifs. Endpoints consommés par les front-ends Vue, avec Hibernate/JPA pour la persistance.',
  postgresql:
    'Base de données relationnelle derrière les applications que je maintiens : schémas, requêtes et les données qui alimentent les écrans opérationnels et de reporting.',
  rest: 'Conception et consommation de contrats REST entre front-end et back-end — la couture où se déroule l’essentiel de mon travail quotidien.',
  flutter:
    'Développement mobile cross-platform — le framework derrière LiftMad, mon application mobile pour iOS et Android.',
  dart: 'Langage du travail Flutter : widgets, état et patterns d’UI mobile, utilisés dans toute la codebase LiftMad.',
  unity:
    'Moteur de jeu pour mes projets personnels : scènes, physique, animation et gameplay temps réel.',
  csharp:
    'Langage de script de mon travail Unity : logique de gameplay, mécaniques et systèmes d’interaction.',
  git: 'Contrôle de version pour chaque projet : discipline de branches, commits relisibles et un historique qui s’explique de lui-même.',
  'ai-assisted':
    'Outils de code IA dans le workflow de développement : prototypage, exploration et débogage plus rapides — avec relecture humaine de tout ce qui part en production.',
  vite: 'Outillage de build pour les applications Vue modernes — serveur de dev rapide et bundles de production légers.',
  tomcat: 'Conteneur de servlets utilisé pour déployer et exécuter les applications back-end Java.',
  jasper:
    'Moteur de reporting utilisé pour la génération de documents : rapports opérationnels et documents métier imprimables à partir des données applicatives.',
}

export const frenchTechnologyGroups: Record<string, string> = {
  frontend: 'Front-end',
  backend: 'Back-end & données',
  mobile: 'Mobile',
  gamedev: 'Développement de jeux',
  tools: 'Outils & infrastructure',
}
