export type Lang = "fr" | "en";

export interface Translations {
  meta: { title: string };
  nav: {
    about: string;
    skills: string;
    experience: string;
    projects: string;
    education: string;
    contact: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    badge: string;
    ctaPrimary: string;
    ctaSecondary: string;
    location: string;
  };
  about: {
    title: string;
    text1: string;
    text2: string;
    text3: string;
    stats: {
      experience: string;
      experienceLabel: string;
      dashboards: string;
      dashboardsLabel: string;
      graduation: string;
      graduationLabel: string;
    };
  };
  skills: {
    title: string;
    subtitle: string;
    categories: {
      databi: string;
      etl: string;
      db: string;
      dev: string;
      cloud: string;
      tools: string;
    };
    languages: string;
    langList: { name: string; level: string }[];
    soft: string;
    softList: string[];
  };
  experience: {
    title: string;
    subtitle: string;
    items: {
      role: string;
      company: string;
      location: string;
      date: string;
      points: string[];
    }[];
  };
  projects: {
    title: string;
    subtitle: string;
    confidential: string;
    items: {
      title: string;
      tag: string;
      description: string;
      tech: string[];
      link: string | null;
      discord?: string;
    }[];
  };
  education: {
    title: string;
    items: { degree: string; school: string; date: string }[];
  };
  contact: {
    title: string;
    subtitle: string;
    emailLabel: string;
    phoneLabel: string;
    locationLabel: string;
    form: { name: string; email: string; message: string; send: string };
  };
  footer: { rights: string; madeWith: string };
}

export const translations: Record<Lang, Translations> = {
  fr: {
    meta: {
      title: "Charaf Essayah — Data Analyst / Data Engineer",
    },
    nav: {
      about: "À propos",
      skills: "Compétences",
      experience: "Expérience",
      projects: "Projets",
      education: "Formation",
      contact: "Contact",
    },
    hero: {
      kicker: "Data Analyst · Data Engineer",
      title: "Charaf Essayah",
      subtitle:
        "Je transforme des données brutes en décisions : dashboards Power BI, pipelines SQL et flux d'intégration ETL.",
      badge: "Recherche un CDI — disponible début octobre 2026",
      ctaPrimary: "Voir mes projets",
      ctaSecondary: "Me contacter",
      location: "Vauréal (95)",
    },
    about: {
      title: "À propos",
      text1:
        "Bientôt diplômé d'un Master Data Engineer à l'ENSITECH, je termine actuellement 18 mois d'alternance chez Plasseraud IP, cabinet de conseil en propriété intellectuelle, en tant que Data Scientist / Data Analyst.",
      text2:
        "Au quotidien : conception de tableaux de bord Power BI, requêtage sous SQL Server et Oracle, et développement de flux d'intégration de données avec Talend. J'aime transformer des besoins métier flous en indicateurs clairs et fiables.",
      text3:
        "Curieux et autonome, je code aussi pour le plaisir : scripts Lua pour un serveur de jeu communautaire, projets de scraping et de data visualisation, petites applications web.",
      stats: {
        experience: "18 mois",
        experienceLabel: "d'alternance data",
        dashboards: "4 pôles",
        dashboardsLabel: "Finance, RH, Annuités, BDCOM",
        graduation: "2026",
        graduationLabel: "Master Data Engineer",
      },
    },
    skills: {
      title: "Compétences",
      subtitle: "Un profil hybride entre analyse de données, ingénierie et développement.",
      categories: {
        databi: "Data & BI",
        etl: "ETL & Intégration",
        db: "Bases de données",
        dev: "Développement",
        cloud: "Cloud & Systèmes",
        tools: "Méthodes & Outils",
      },
      languages: "Langues",
      langList: [
        { name: "Français", level: "Natif" },
        { name: "Anglais", level: "Professionnel" },
        { name: "Arabe", level: "Notions" },
      ],
      soft: "Atouts",
      softList: ["Travail en équipe", "Rigueur", "Gestion du stress", "Autonomie"],
    },
    experience: {
      title: "Expérience",
      subtitle: "Parcours professionnel",
      items: [
        {
          role: "Data Scientist / Data Analyst — Alternance",
          company: "Plasseraud IP",
          location: "Cabinet de conseil en propriété intellectuelle",
          date: "Mars 2025 – Sept. 2026",
          points: [
            "Conception et maintenance de tableaux de bord Power BI pour les pôles Finance, RH, Annuités et BDCOM : indicateurs clés, suivi d'activité et aide à la décision.",
            "Extraction, modélisation et analyse de données sous Microsoft SQL Server et Oracle (requêtes complexes, vues, optimisation).",
            "Développement et supervision de flux d'intégration de données (ETL) avec Talend et Talend ESB : alimentation des bases, échanges inter-applications, fiabilisation des données.",
            "Collaboration avec les équipes métier pour recueillir les besoins et livrer des rapports adaptés.",
          ],
        },
        {
          role: "Développeur web & back-end — Stage",
          company: "Equinox",
          location: "Chamalières (63)",
          date: "Mars – Juin 2024",
          points: [
            "Implémentation d'interfaces web en Angular et développement back-end en Rust.",
            "Traitement du signal appliqué aux données audio.",
          ],
        },
        {
          role: "Développeur web — Stage",
          company: "CY Cergy Paris Université",
          location: "Cergy (95)",
          date: "Avril – Juin 2023",
          points: [
            "Développement d'une application web de bout en bout : cahier des charges, gestion de base de données.",
          ],
        },
        {
          role: "Sapeur-pompier volontaire",
          company: "SDIS 95",
          location: "Centre de secours de Vigny (95)",
          date: "Juil. 2022 – Janv. 2023",
          points: [
            "Secours à la victime et interventions incendie : sang-froid, réactivité, esprit d'équipe.",
          ],
        },
      ],
    },
    projects: {
      title: "Projets",
      subtitle: "Une sélection de projets professionnels et personnels.",
      confidential: "Confidentiel — projet client",
      items: [
        {
          title: "Dashboards Power BI — Plasseraud IP",
          tag: "Professionnel",
          description:
            "Conception de tableaux de bord décisionnels pour 4 pôles métier (Finance, RH, Annuités, BDCOM), alimentés par des flux ETL Talend et des requêtes SQL Server / Oracle optimisées.",
          tech: ["Power BI", "SQL Server", "Oracle", "Talend"],
          link: null,
        },
        {
          title: "Analyse des médailles olympiques",
          tag: "Data · Python",
          description:
            "Scraping de données (athlètes, pays, sports) via Python, structuration en JSON puis génération de visualisations pour analyser la répartition des médailles.",
          tech: ["Python", "Web Scraping", "Data Viz"],
          link: "https://github.com/charaaff/projetDataViz",
        },
        {
          title: "Serveur communautaire GTA RP (FiveM)",
          tag: "Full-stack · Communauté",
          description:
            "Conception du site du serveur, développement de scripts Lua et gestion de la base SQL du serveur. Animation d'une communauté de joueurs : recrutement, modération, organisation d'événements.",
          tech: ["Lua", "SQL", "HTML/CSS", "JavaScript"],
          link: "https://github.com/charaaff/hypewl-rp",
          discord: "https://discord.gg/yd9MgENF8m",
        },
        {
          title: "Application web avec spatialisation de personnages",
          tag: "Projet universitaire",
          description:
            "Forum web développé en équipe avec un système de spatialisation des personnages inspiré du jeu vidéo, en collaboration via GitHub et Discord.",
          tech: ["Phaser.js", "JavaScript", "Git"],
          link: "https://github.com/charaaff/Universite",
        },
      ],
    },
    education: {
      title: "Formation",
      items: [
        {
          degree: "Master (M1/M2) Data Engineer — en alternance",
          school: "ENSITECH, Cergy (95)",
          date: "2024 – 2026",
        },
        {
          degree: "BUT Informatique",
          school: "Université Sorbonne Paris Nord (93)",
          date: "2021 – 2024",
        },
        {
          degree: "Baccalauréat STI2D — option SIN",
          school: "Lycée Jules Verne, Cergy (95)",
          date: "2021",
        },
      ],
    },
    contact: {
      title: "Contact",
      subtitle: "Une opportunité, une question ? N'hésitez pas à me contacter.",
      emailLabel: "Email",
      phoneLabel: "Téléphone",
      locationLabel: "Localisation",
      form: {
        name: "Nom",
        email: "Email",
        message: "Message",
        send: "Envoyer",
      },
    },
    footer: {
      rights: "Tous droits réservés.",
      madeWith: "Conçu et développé par Charaf Essayah",
    },
  },
  en: {
    meta: {
      title: "Charaf Essayah — Data Analyst / Data Engineer",
    },
    nav: {
      about: "About",
      skills: "Skills",
      experience: "Experience",
      projects: "Projects",
      education: "Education",
      contact: "Contact",
    },
    hero: {
      kicker: "Data Analyst · Data Engineer",
      title: "Charaf Essayah",
      subtitle:
        "I turn raw data into decisions: Power BI dashboards, SQL pipelines and ETL integration flows.",
      badge: "Looking for a full-time role — available from early October 2026",
      ctaPrimary: "View my projects",
      ctaSecondary: "Get in touch",
      location: "Vauréal, France",
    },
    about: {
      title: "About",
      text1:
        "Soon to graduate with a Master's in Data Engineering from ENSITECH, I'm finishing up 18 months as a Data Scientist / Data Analyst apprentice at Plasseraud IP, an intellectual property consulting firm.",
      text2:
        "Day to day: building Power BI dashboards, querying SQL Server and Oracle, and developing data integration flows with Talend. I enjoy turning fuzzy business needs into clear, reliable metrics.",
      text3:
        "Curious and autonomous, I also code for fun: Lua scripts for a community gaming server, scraping and data visualization projects, small web apps.",
      stats: {
        experience: "18 months",
        experienceLabel: "of data apprenticeship",
        dashboards: "4 teams",
        dashboardsLabel: "Finance, HR, Renewals, BDCOM",
        graduation: "2026",
        graduationLabel: "Data Engineer Master's",
      },
    },
    skills: {
      title: "Skills",
      subtitle: "A hybrid profile between data analysis, engineering and development.",
      categories: {
        databi: "Data & BI",
        etl: "ETL & Integration",
        db: "Databases",
        dev: "Development",
        cloud: "Cloud & Systems",
        tools: "Methods & Tools",
      },
      languages: "Languages",
      langList: [
        { name: "French", level: "Native" },
        { name: "English", level: "Professional" },
        { name: "Arabic", level: "Basic" },
      ],
      soft: "Strengths",
      softList: ["Teamwork", "Rigor", "Stress management", "Autonomy"],
    },
    experience: {
      title: "Experience",
      subtitle: "Professional background",
      items: [
        {
          role: "Data Scientist / Data Analyst — Apprenticeship",
          company: "Plasseraud IP",
          location: "Intellectual property consulting firm",
          date: "Mar 2025 – Sept 2026",
          points: [
            "Design and maintenance of Power BI dashboards for the Finance, HR, Renewals and BDCOM teams: key metrics, activity tracking and decision support.",
            "Extraction, modeling and analysis of data on Microsoft SQL Server and Oracle (complex queries, views, optimization).",
            "Development and supervision of ETL data integration flows with Talend and Talend ESB: database feeding, inter-application exchanges, data reliability.",
            "Collaboration with business teams to gather requirements and deliver tailored reports.",
          ],
        },
        {
          role: "Web & Backend Developer — Internship",
          company: "Equinox",
          location: "Chamalières, France",
          date: "Mar – Jun 2024",
          points: [
            "Implementation of web interfaces in Angular and backend development in Rust.",
            "Signal processing applied to audio data.",
          ],
        },
        {
          role: "Web Developer — Internship",
          company: "CY Cergy Paris University",
          location: "Cergy, France",
          date: "Apr – Jun 2023",
          points: [
            "End-to-end web application development: specifications, database management.",
          ],
        },
        {
          role: "Volunteer Firefighter",
          company: "SDIS 95",
          location: "Vigny Fire Station, France",
          date: "Jul 2022 – Jan 2023",
          points: [
            "Victim rescue and fire response: composure, reactivity, teamwork.",
          ],
        },
      ],
    },
    projects: {
      title: "Projects",
      subtitle: "A selection of professional and personal projects.",
      confidential: "Confidential — client project",
      items: [
        {
          title: "Power BI Dashboards — Plasseraud IP",
          tag: "Professional",
          description:
            "Design of decision-support dashboards for 4 business teams (Finance, HR, Renewals, BDCOM), fed by Talend ETL flows and optimized SQL Server / Oracle queries.",
          tech: ["Power BI", "SQL Server", "Oracle", "Talend"],
          link: null,
        },
        {
          title: "Olympic Medals Analysis",
          tag: "Data · Python",
          description:
            "Scraped data (athletes, countries, sports) with Python, structured into JSON, then generated visualizations to analyze medal distribution.",
          tech: ["Python", "Web Scraping", "Data Viz"],
          link: "https://github.com/charaaff/projetDataViz",
        },
        {
          title: "GTA RP Community Server (FiveM)",
          tag: "Full-stack · Community",
          description:
            "Built the server website, developed Lua scripts and manage the server's SQL database. Grew and animated a player community: recruitment, moderation, event organization.",
          tech: ["Lua", "SQL", "HTML/CSS", "JavaScript"],
          link: "https://github.com/charaaff/hypewl-rp",
          discord: "https://discord.gg/yd9MgENF8m",
        },
        {
          title: "Web App with Character Spatialization",
          tag: "University project",
          description:
            "Web forum built as a team with a character spatialization system inspired by video games, collaborating via GitHub and Discord.",
          tech: ["Phaser.js", "JavaScript", "Git"],
          link: "https://github.com/charaaff/Universite",
        },
      ],
    },
    education: {
      title: "Education",
      items: [
        {
          degree: "Master's (M1/M2) Data Engineering — apprenticeship",
          school: "ENSITECH, Cergy, France",
          date: "2024 – 2026",
        },
        {
          degree: "BUT Computer Science",
          school: "Sorbonne Paris Nord University, France",
          date: "2021 – 2024",
        },
        {
          degree: "STI2D High School Diploma — SIN option",
          school: "Lycée Jules Verne, Cergy, France",
          date: "2021",
        },
      ],
    },
    contact: {
      title: "Contact",
      subtitle: "An opportunity, a question? Feel free to reach out.",
      emailLabel: "Email",
      phoneLabel: "Phone",
      locationLabel: "Location",
      form: {
        name: "Name",
        email: "Email",
        message: "Message",
        send: "Send",
      },
    },
    footer: {
      rights: "All rights reserved.",
      madeWith: "Designed and built by Charaf Essayah",
    },
  },
};
