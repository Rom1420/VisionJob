export type RiskLevel = "low" | "medium" | "high" | "transferable";

export interface SkillDef {
  id: string;
  label: string;
  risk: RiskLevel;
}

export interface Task {
  name: string;
  time: string;
  risk: "low" | "medium" | "high";
  status: string;
}

export interface Recommendation {
  id: number;
  title: string;
  risk: number;
  compatibility: number;
  growth: "low" | "medium" | "high";
  skills: string[];
  description: string;
}

export interface JobProfile {
  keywords: string[];
  label: string;
  baseRisk: number;
  /** Source: scores.json exposure field (1–10 scale) */
  exposureSource?: { slug: string; exposure: number }[];
  tasks: Task[];
  skills: SkillDef[];
  transferableSkillsCount: number;
  accessibleJobsCount: number;
  recommendations: Recommendation[];
}

const profiles: JobProfile[] = [
  // ─── DÉVELOPPEUR ──────────────────────────────────────────────────────────
  // software-developers: 9, computer-programmers: 9, web-developers: 9
  {
    keywords: [
      "développeur", "developpeur", "dev", "programmeur",
      "ingénieur logiciel", "software", "fullstack", "frontend", "backend",
      "web developer", "coder", "informaticien",
    ],
    label: "Développeur",
    baseRisk: 88,
    exposureSource: [
      { slug: "software-developers", exposure: 9 },
      { slug: "computer-programmers", exposure: 9 },
      { slug: "web-developers", exposure: 9 },
    ],
    tasks: [
      { name: "Écrire du code", time: "35%", risk: "high", status: "IA capable" },
      { name: "Résoudre des bugs", time: "20%", risk: "high", status: "IA capable" },
      { name: "Design UI/UX", time: "15%", risk: "low", status: "Humain requis" },
      { name: "Réunions client", time: "10%", risk: "low", status: "Humain requis" },
      { name: "Code review", time: "8%", risk: "high", status: "IA capable" },
      { name: "Documentation", time: "7%", risk: "high", status: "IA capable" },
      { name: "Tests unitaires", time: "5%", risk: "high", status: "IA capable" },
    ],
    skills: [
      { id: "js", label: "JavaScript", risk: "transferable" },
      { id: "react", label: "Framework JS", risk: "transferable" },
      { id: "api", label: "API Design", risk: "low" },
      { id: "ui", label: "UI/UX", risk: "low" },
      { id: "problem", label: "Résolution problèmes", risk: "low" },
      { id: "arch", label: "Architecture", risk: "transferable" },
      { id: "debug", label: "Debugging", risk: "high" },
      { id: "test", label: "Tests unitaires", risk: "high" },
      { id: "doc", label: "Documentation", risk: "high" },
    ],
    transferableSkillsCount: 12,
    accessibleJobsCount: 24,
    recommendations: [
      { id: 1, title: "AI/ML Engineer", risk: 30, compatibility: 82, growth: "high", skills: ["Python", "ML", "Données"], description: "Conception et déploiement de modèles d'intelligence artificielle." },
      { id: 2, title: "Product Manager Tech", risk: 18, compatibility: 78, growth: "high", skills: ["Product design", "Agile", "Communication"], description: "Gestion de produits technologiques et coordination d'équipes de développement." },
      { id: 3, title: "DevOps / SRE", risk: 22, compatibility: 81, growth: "high", skills: ["CI/CD", "Cloud", "Docker"], description: "Fiabilité et automatisation des systèmes en production." },
      { id: 4, title: "Architecte Cloud", risk: 16, compatibility: 79, growth: "high", skills: ["AWS", "Architecture", "Sécurité"], description: "Conception d'architectures cloud scalables et sécurisées." },
      { id: 5, title: "UX Designer", risk: 15, compatibility: 76, growth: "medium", skills: ["UI/UX", "Figma", "Empathie"], description: "Conception d'expériences utilisateur centrées sur l'humain." },
      { id: 6, title: "Consultant Digital", risk: 10, compatibility: 72, growth: "high", skills: ["Stratégie", "Conseil", "Tech"], description: "Accompagnement des entreprises dans leur transformation numérique." },
    ],
  },

  // ─── COMPTABLE / FINANCE ──────────────────────────────────────────────────
  // accountants-and-auditors: 8, bookkeeping-accounting-and-auditing-clerks: 9, financial-managers: 7
  {
    keywords: [
      "comptable", "finance", "financier", "contrôleur", "controleur",
      "audit", "analyste financier", "expert-comptable", "trésorier",
    ],
    label: "Comptable / Finance",
    baseRisk: 82,
    exposureSource: [
      { slug: "accountants-and-auditors", exposure: 8 },
      { slug: "bookkeeping-accounting-and-auditing-clerks", exposure: 9 },
      { slug: "financial-managers", exposure: 7 },
    ],
    tasks: [
      { name: "Saisie comptable", time: "30%", risk: "high", status: "IA capable" },
      { name: "Rapports financiers", time: "25%", risk: "high", status: "IA capable" },
      { name: "Conseil client", time: "20%", risk: "low", status: "Humain requis" },
      { name: "Audit interne", time: "10%", risk: "medium", status: "Automatisable" },
      { name: "Gestion de trésorerie", time: "8%", risk: "medium", status: "Automatisable" },
      { name: "Conformité réglementaire", time: "7%", risk: "low", status: "Humain requis" },
    ],
    skills: [
      { id: "excel", label: "Excel / ERP", risk: "transferable" },
      { id: "analyse", label: "Analyse financière", risk: "transferable" },
      { id: "fiscalite", label: "Fiscalité", risk: "low" },
      { id: "conseil", label: "Conseil", risk: "low" },
      { id: "gestion", label: "Gestion de risques", risk: "low" },
      { id: "audit", label: "Audit", risk: "medium" },
      { id: "saisie", label: "Saisie de données", risk: "high" },
      { id: "reporting", label: "Reporting", risk: "high" },
    ],
    transferableSkillsCount: 9,
    accessibleJobsCount: 18,
    recommendations: [
      { id: 1, title: "Contrôleur de gestion", risk: 30, compatibility: 82, growth: "medium", skills: ["Analyse", "Pilotage", "Excel"], description: "Pilotage de la performance financière et aide à la décision." },
      { id: 2, title: "Data Analyst Financier", risk: 18, compatibility: 76, growth: "high", skills: ["Python", "SQL", "Finance"], description: "Analyse de données financières pour optimiser les décisions stratégiques." },
      { id: 3, title: "Consultant Finance", risk: 14, compatibility: 80, growth: "high", skills: ["Conseil", "Finance", "Stratégie"], description: "Accompagnement des entreprises sur leurs enjeux financiers." },
      { id: 4, title: "Compliance Officer", risk: 20, compatibility: 72, growth: "high", skills: ["Réglementation", "Audit", "Risques"], description: "Veille et conformité aux réglementations financières." },
      { id: 5, title: "Expert-Comptable", risk: 35, compatibility: 88, growth: "medium", skills: ["Comptabilité", "Conseil", "Fiscalité"], description: "Accompagnement comptable et fiscal des entreprises." },
      { id: 6, title: "Gestionnaire de patrimoine", risk: 22, compatibility: 70, growth: "high", skills: ["Placement", "Conseil", "Droit"], description: "Conseil en investissement et gestion de patrimoine personnalisée." },
    ],
  },

  // ─── ASSISTANT(E) ADMINISTRATIF ───────────────────────────────────────────
  // secretaries-and-administrative-assistants: 8, general-office-clerks: 9
  {
    keywords: [
      "assistant", "secrétaire", "secretaire", "administratif", "administration",
      "office manager", "assistante de direction", "chargé d'administration",
    ],
    label: "Assistant(e) Administratif",
    baseRisk: 85,
    exposureSource: [
      { slug: "secretaries-and-administrative-assistants", exposure: 8 },
      { slug: "general-office-clerks", exposure: 9 },
    ],
    tasks: [
      { name: "Gestion des emails", time: "25%", risk: "high", status: "IA capable" },
      { name: "Saisie de données", time: "20%", risk: "high", status: "IA capable" },
      { name: "Planning & agenda", time: "20%", risk: "medium", status: "Automatisable" },
      { name: "Accueil & communication", time: "15%", risk: "low", status: "Humain requis" },
      { name: "Archivage", time: "10%", risk: "high", status: "IA capable" },
      { name: "Coordination interne", time: "10%", risk: "low", status: "Humain requis" },
    ],
    skills: [
      { id: "org", label: "Organisation", risk: "transferable" },
      { id: "comm", label: "Communication", risk: "low" },
      { id: "office", label: "Pack Office", risk: "transferable" },
      { id: "relation", label: "Relationnel", risk: "low" },
      { id: "multi", label: "Multitâche", risk: "transferable" },
      { id: "saisie", label: "Saisie de données", risk: "high" },
      { id: "planning", label: "Gestion agenda", risk: "medium" },
    ],
    transferableSkillsCount: 7,
    accessibleJobsCount: 15,
    recommendations: [
      { id: 1, title: "Office Manager", risk: 32, compatibility: 85, growth: "medium", skills: ["Organisation", "Leadership", "Communication"], description: "Coordination générale des opérations d'une entreprise." },
      { id: 2, title: "Chef de Projet Junior", risk: 25, compatibility: 74, growth: "high", skills: ["Coordination", "Planification", "Agile"], description: "Gestion de projets transverses au sein d'une équipe." },
      { id: 3, title: "Chargé(e) de Communication", risk: 28, compatibility: 70, growth: "medium", skills: ["Rédaction", "Réseaux sociaux", "Événementiel"], description: "Développement de la communication interne et externe." },
      { id: 4, title: "Coordinateur RH", risk: 35, compatibility: 72, growth: "medium", skills: ["RH", "Organisation", "SIRH"], description: "Support aux processus RH : recrutement, formation, paie." },
      { id: 5, title: "Consultant en organisation", risk: 18, compatibility: 68, growth: "high", skills: ["Processus", "Conseil", "Optimisation"], description: "Amélioration des processus organisationnels en entreprise." },
      { id: 6, title: "Assistant(e) de direction", risk: 40, compatibility: 90, growth: "low", skills: ["Agenda", "Confidentialité", "Synthèse"], description: "Support stratégique à la direction générale." },
    ],
  },

  // ─── COMMERCIAL(E) ────────────────────────────────────────────────────────
  // advertising-sales-agents: 7, sales-managers: 7, wholesale-sales: 7
  {
    keywords: [
      "commercial", "vendeur", "vendeuse", "business developer", "sales",
      "vente", "account manager", "chargé de vente", "business development",
      "représentant commercial",
    ],
    label: "Commercial(e)",
    baseRisk: 68,
    exposureSource: [
      { slug: "advertising-sales-agents", exposure: 7 },
      { slug: "sales-managers", exposure: 7 },
      { slug: "wholesale-and-manufacturing-sales-representatives", exposure: 7 },
    ],
    tasks: [
      { name: "Prospection", time: "25%", risk: "medium", status: "Automatisable" },
      { name: "Négociation", time: "25%", risk: "low", status: "Humain requis" },
      { name: "Suivi clients", time: "20%", risk: "medium", status: "Automatisable" },
      { name: "Présentation commerciale", time: "15%", risk: "low", status: "Humain requis" },
      { name: "Reporting CRM", time: "10%", risk: "high", status: "IA capable" },
      { name: "Veille marché", time: "5%", risk: "high", status: "IA capable" },
    ],
    skills: [
      { id: "nego", label: "Négociation", risk: "low" },
      { id: "relation", label: "Relationnel", risk: "low" },
      { id: "ecoute", label: "Écoute active", risk: "low" },
      { id: "crm", label: "CRM", risk: "transferable" },
      { id: "strategie", label: "Stratégie commerciale", risk: "transferable" },
      { id: "presentation", label: "Présentation", risk: "low" },
      { id: "reporting", label: "Reporting", risk: "high" },
      { id: "prospection", label: "Prospection", risk: "medium" },
    ],
    transferableSkillsCount: 10,
    accessibleJobsCount: 22,
    recommendations: [
      { id: 1, title: "Business Developer", risk: 20, compatibility: 88, growth: "high", skills: ["Développement", "Partenariats", "Stratégie"], description: "Développement de nouveaux marchés et partenariats stratégiques." },
      { id: 2, title: "Account Manager", risk: 18, compatibility: 85, growth: "high", skills: ["Fidélisation", "Upsell", "Relation client"], description: "Gestion et développement d'un portefeuille clients existant." },
      { id: 3, title: "Chef de Produit", risk: 15, compatibility: 72, growth: "high", skills: ["Marché", "Stratégie", "Pricing"], description: "Pilotage de l'offre produit et de la stratégie commerciale." },
      { id: 4, title: "Consultant commercial", risk: 12, compatibility: 78, growth: "high", skills: ["Conseil", "Formation", "Processus"], description: "Amélioration des performances commerciales des équipes." },
      { id: 5, title: "Directeur Commercial", risk: 10, compatibility: 70, growth: "medium", skills: ["Leadership", "Stratégie", "P&L"], description: "Pilotage de l'équipe commerciale et des objectifs de vente." },
      { id: 6, title: "Sales Ops Analyst", risk: 22, compatibility: 74, growth: "high", skills: ["Data", "CRM", "Process"], description: "Optimisation des processus et outils commerciaux par la donnée." },
    ],
  },

  // ─── PROFESSIONNEL DE SANTÉ ───────────────────────────────────────────────
  // registered-nurses: 4, licensed-practical-nurses: 4, medical-assistants: 4
  {
    keywords: [
      "infirmier", "infirmière", "aide-soignant", "soignant",
      "médecin", "docteur", "pharmacien", "kiné", "orthophoniste",
      "sage-femme", "manipulateur radio", "préparateur en pharmacie",
    ],
    label: "Professionnel de Santé",
    baseRisk: 40,
    exposureSource: [
      { slug: "registered-nurses", exposure: 4 },
      { slug: "licensed-practical-and-licensed-vocational-nurses", exposure: 4 },
      { slug: "medical-assistants", exposure: 4 },
    ],
    tasks: [
      { name: "Soins aux patients", time: "40%", risk: "low", status: "Humain requis" },
      { name: "Diagnostic & évaluation", time: "20%", risk: "low", status: "Humain requis" },
      { name: "Communication patients/famille", time: "15%", risk: "low", status: "Humain requis" },
      { name: "Documentation médicale", time: "15%", risk: "medium", status: "Automatisable" },
      { name: "Coordination d'équipe", time: "10%", risk: "low", status: "Humain requis" },
    ],
    skills: [
      { id: "soins", label: "Soins cliniques", risk: "low" },
      { id: "empathie", label: "Empathie", risk: "low" },
      { id: "comm", label: "Communication", risk: "low" },
      { id: "diagnostic", label: "Évaluation clinique", risk: "low" },
      { id: "coord", label: "Coordination", risk: "transferable" },
      { id: "urgence", label: "Gestion urgences", risk: "low" },
      { id: "doc", label: "Documentation", risk: "medium" },
    ],
    transferableSkillsCount: 14,
    accessibleJobsCount: 12,
    recommendations: [
      { id: 1, title: "Coordinateur de Soins", risk: 8, compatibility: 90, growth: "high", skills: ["Management", "Soins", "Organisation"], description: "Coordination et supervision des équipes de soins." },
      { id: 2, title: "Formateur en Santé", risk: 10, compatibility: 82, growth: "high", skills: ["Pédagogie", "Expertise", "Communication"], description: "Formation des futurs professionnels de santé." },
      { id: 3, title: "Consultant E-santé", risk: 14, compatibility: 70, growth: "high", skills: ["Digital", "Santé", "Projet"], description: "Déploiement de solutions numériques dans les établissements de santé." },
      { id: 4, title: "Responsable Qualité Santé", risk: 12, compatibility: 76, growth: "medium", skills: ["Qualité", "Réglementation", "Process"], description: "Gestion de la qualité et conformité dans les établissements de santé." },
      { id: 5, title: "Infirmier en pratique avancée", risk: 5, compatibility: 92, growth: "high", skills: ["Expertise clinique", "Autonomie", "Recherche"], description: "Exercice avancé et autonome de la pratique infirmière." },
      { id: 6, title: "Manager d'établissement", risk: 9, compatibility: 68, growth: "medium", skills: ["Gestion", "Leadership", "Budget"], description: "Direction et gestion d'un établissement de santé." },
    ],
  },

  // ─── DESIGNER / CRÉATIF ───────────────────────────────────────────────────
  // graphic-designers: 9, art-directors: 8, craft-and-fine-artists: 6
  {
    keywords: [
      "designer", "graphiste", "ux", "ui", "créatif", "creatif",
      "webdesigner", "directeur artistique", "motion designer", "illustrateur",
      "infographiste", "brand designer",
    ],
    label: "Designer / Créatif",
    baseRisk: 78,
    exposureSource: [
      { slug: "graphic-designers", exposure: 9 },
      { slug: "art-directors", exposure: 8 },
      { slug: "craft-and-fine-artists", exposure: 6 },
    ],
    tasks: [
      { name: "Création graphique", time: "35%", risk: "high", status: "IA capable" },
      { name: "Recueil des besoins client", time: "20%", risk: "low", status: "Humain requis" },
      { name: "Prototypage", time: "20%", risk: "medium", status: "Automatisable" },
      { name: "Direction artistique", time: "15%", risk: "low", status: "Humain requis" },
      { name: "Veille créative", time: "10%", risk: "high", status: "IA capable" },
    ],
    skills: [
      { id: "figma", label: "Figma / Adobe", risk: "transferable" },
      { id: "creativite", label: "Créativité", risk: "low" },
      { id: "ux", label: "UX Research", risk: "low" },
      { id: "story", label: "Storytelling", risk: "low" },
      { id: "ui", label: "Design système", risk: "transferable" },
      { id: "proto", label: "Prototypage", risk: "medium" },
      { id: "veille", label: "Veille", risk: "high" },
    ],
    transferableSkillsCount: 11,
    accessibleJobsCount: 20,
    recommendations: [
      { id: 1, title: "UX Researcher", risk: 12, compatibility: 85, growth: "high", skills: ["Recherche utilisateur", "Tests", "Insight"], description: "Compréhension des besoins utilisateurs par la recherche qualitative et quantitative." },
      { id: 2, title: "Product Designer", risk: 15, compatibility: 88, growth: "high", skills: ["Design système", "Produit", "Agile"], description: "Conception de produits numériques centrés utilisateur." },
      { id: 3, title: "Directeur Artistique", risk: 14, compatibility: 82, growth: "medium", skills: ["Direction créative", "Management", "Brand"], description: "Supervision de la cohérence visuelle et créative d'une marque." },
      { id: 4, title: "Brand Designer", risk: 18, compatibility: 80, growth: "medium", skills: ["Identité visuelle", "Stratégie", "Communication"], description: "Création et gestion de l'identité visuelle des marques." },
      { id: 5, title: "Consultant UX", risk: 10, compatibility: 76, growth: "high", skills: ["Audit UX", "Conseil", "Accessibilité"], description: "Audit et amélioration de l'expérience utilisateur." },
      { id: 6, title: "Artiste / Illustrateur indépendant", risk: 8, compatibility: 70, growth: "medium", skills: ["Dessin", "Peinture", "Artisanat"], description: "Création artistique originale hors circuits numériques." },
    ],
  },

  // ─── JOURNALISTE / RÉDACTEUR ──────────────────────────────────────────────
  // writers-and-authors: 9, editors: 9, technical-writers: 9
  {
    keywords: [
      "journaliste", "rédacteur", "redacteur", "content", "communication",
      "attaché de presse", "copywriter", "auteur", "écrivain", "éditeur",
      "chargé de contenu", "content manager",
    ],
    label: "Journaliste / Rédacteur",
    baseRisk: 88,
    exposureSource: [
      { slug: "writers-and-authors", exposure: 9 },
      { slug: "editors", exposure: 9 },
      { slug: "technical-writers", exposure: 9 },
    ],
    tasks: [
      { name: "Rédaction d'articles", time: "40%", risk: "high", status: "IA capable" },
      { name: "Recherche & investigation", time: "25%", risk: "low", status: "Humain requis" },
      { name: "Interviews", time: "15%", risk: "low", status: "Humain requis" },
      { name: "Édition & révision", time: "10%", risk: "high", status: "IA capable" },
      { name: "Réseaux sociaux", time: "10%", risk: "medium", status: "Automatisable" },
    ],
    skills: [
      { id: "ecriture", label: "Écriture", risk: "transferable" },
      { id: "recherche", label: "Recherche", risk: "low" },
      { id: "curiosite", label: "Curiosité", risk: "low" },
      { id: "seo", label: "SEO / Digital", risk: "transferable" },
      { id: "interview", label: "Interview", risk: "low" },
      { id: "reseaux", label: "Réseaux sociaux", risk: "medium" },
      { id: "redaction", label: "Rédaction auto", risk: "high" },
    ],
    transferableSkillsCount: 8,
    accessibleJobsCount: 16,
    recommendations: [
      { id: 1, title: "Content Strategist", risk: 20, compatibility: 82, growth: "high", skills: ["Stratégie contenu", "SEO", "Audience"], description: "Définition et pilotage de la stratégie de contenu d'une marque." },
      { id: 2, title: "Journaliste d'investigation", risk: 15, compatibility: 80, growth: "medium", skills: ["Investigation", "Sources", "Terrain"], description: "Reportages de fond nécessitant présence humaine et sources exclusives." },
      { id: 3, title: "Brand Content Manager", risk: 18, compatibility: 80, growth: "high", skills: ["Brand", "Storytelling", "Production"], description: "Création de contenus de marque à fort impact." },
      { id: 4, title: "Chargé(e) de communication", risk: 25, compatibility: 85, growth: "medium", skills: ["RP", "Événementiel", "Médias"], description: "Développement des relations presse et de la communication externe." },
      { id: 5, title: "Formateur en communication", risk: 15, compatibility: 72, growth: "medium", skills: ["Pédagogie", "Expression", "Média"], description: "Formation aux techniques de communication et d'expression." },
      { id: 6, title: "Consultant en communication", risk: 12, compatibility: 70, growth: "high", skills: ["Stratégie", "Conseil", "Crise"], description: "Conseil en stratégie de communication et gestion de crise." },
    ],
  },

  // ─── CHEF DE PROJET / MANAGER ─────────────────────────────────────────────
  // project-management-specialists: 7, management-analysts: 7, top-executives: 6
  {
    keywords: [
      "chef de projet", "manager", "coordinateur", "directeur de projet",
      "project manager", "scrum master", "responsable", "directeur",
      "agile coach", "programme manager",
    ],
    label: "Chef de Projet / Manager",
    baseRisk: 68,
    exposureSource: [
      { slug: "project-management-specialists", exposure: 7 },
      { slug: "management-analysts", exposure: 7 },
      { slug: "top-executives", exposure: 6 },
    ],
    tasks: [
      { name: "Planification de projet", time: "25%", risk: "medium", status: "Automatisable" },
      { name: "Coordination équipes", time: "25%", risk: "low", status: "Humain requis" },
      { name: "Gestion des risques", time: "20%", risk: "low", status: "Humain requis" },
      { name: "Reporting & suivi", time: "15%", risk: "high", status: "IA capable" },
      { name: "Gestion budget", time: "10%", risk: "high", status: "IA capable" },
      { name: "Communication parties prenantes", time: "5%", risk: "low", status: "Humain requis" },
    ],
    skills: [
      { id: "leadership", label: "Leadership", risk: "low" },
      { id: "organisation", label: "Organisation", risk: "transferable" },
      { id: "comm", label: "Communication", risk: "low" },
      { id: "risques", label: "Gestion des risques", risk: "low" },
      { id: "agile", label: "Agile / Scrum", risk: "transferable" },
      { id: "reporting", label: "Reporting", risk: "medium" },
      { id: "budget", label: "Gestion budget", risk: "high" },
    ],
    transferableSkillsCount: 13,
    accessibleJobsCount: 28,
    recommendations: [
      { id: 1, title: "Product Manager", risk: 15, compatibility: 86, growth: "high", skills: ["Vision produit", "Agile", "Data"], description: "Pilotage stratégique et opérationnel d'un produit digital." },
      { id: 2, title: "Programme Manager", risk: 18, compatibility: 82, growth: "high", skills: ["Multi-projets", "Gouvernance", "Budget"], description: "Coordination de programmes complexes et multi-équipes." },
      { id: 3, title: "Consultant en organisation", risk: 12, compatibility: 78, growth: "high", skills: ["Process", "Change Management", "Conseil"], description: "Accompagnement des transformations organisationnelles." },
      { id: 4, title: "Scrum Master / Agile Coach", risk: 14, compatibility: 80, growth: "high", skills: ["Agilité", "Coaching", "Facilitation"], description: "Animation des pratiques agiles et accompagnement des équipes." },
      { id: 5, title: "Directeur des Opérations", risk: 10, compatibility: 72, growth: "medium", skills: ["Stratégie", "Opérations", "P&L"], description: "Supervision de l'ensemble des opérations d'une entreprise." },
      { id: 6, title: "Entrepreneur / Intrapreneur", risk: 8, compatibility: 68, growth: "high", skills: ["Vision", "Initiative", "Polyvalence"], description: "Développement de nouveaux projets ou ventures." },
    ],
  },

  // ─── ENSEIGNANT / FORMATEUR ───────────────────────────────────────────────
  // high-school-teachers: 7, postsecondary-teachers: 7, instructional-coordinators: 7
  {
    keywords: [
      "enseignant", "professeur", "formateur", "pédagogie", "enseignement",
      "éducation", "educateur", "instructeur", "coach pédagogique",
      "concepteur e-learning", "ingénieur pédagogique",
    ],
    label: "Enseignant / Formateur",
    baseRisk: 68,
    exposureSource: [
      { slug: "high-school-teachers", exposure: 7 },
      { slug: "postsecondary-teachers", exposure: 7 },
      { slug: "instructional-coordinators", exposure: 7 },
    ],
    tasks: [
      { name: "Animation de cours", time: "40%", risk: "low", status: "Humain requis" },
      { name: "Préparation de contenu", time: "25%", risk: "high", status: "IA capable" },
      { name: "Suivi et évaluation", time: "15%", risk: "low", status: "Humain requis" },
      { name: "Accompagnement individuel", time: "10%", risk: "low", status: "Humain requis" },
      { name: "Tâches administratives", time: "10%", risk: "high", status: "IA capable" },
    ],
    skills: [
      { id: "peda", label: "Pédagogie", risk: "low" },
      { id: "comm", label: "Communication", risk: "low" },
      { id: "empathie", label: "Empathie", risk: "low" },
      { id: "adapt", label: "Adaptabilité", risk: "transferable" },
      { id: "eval", label: "Évaluation", risk: "transferable" },
      { id: "contenu", label: "Création contenu", risk: "high" },
      { id: "admin", label: "Administration", risk: "high" },
    ],
    transferableSkillsCount: 10,
    accessibleJobsCount: 19,
    recommendations: [
      { id: 1, title: "Concepteur E-learning", risk: 14, compatibility: 82, growth: "high", skills: ["Pédagogie digitale", "LMS", "Design formation"], description: "Conception de parcours de formation en ligne innovants." },
      { id: 2, title: "Formateur en entreprise", risk: 16, compatibility: 88, growth: "high", skills: ["Formation adultes", "Animation", "Évaluation"], description: "Animation de formations professionnelles en entreprise." },
      { id: 3, title: "Consultant EdTech", risk: 10, compatibility: 72, growth: "high", skills: ["Digital", "Pédagogie", "Projet"], description: "Déploiement et accompagnement de solutions éducatives numériques." },
      { id: 4, title: "Coach professionnel", risk: 8, compatibility: 78, growth: "high", skills: ["Coaching", "Écoute", "Développement personnel"], description: "Accompagnement des individus dans leur développement professionnel." },
      { id: 5, title: "Responsable formation", risk: 18, compatibility: 80, growth: "medium", skills: ["Ingénierie formation", "Budget", "Management"], description: "Pilotage du plan de formation d'une organisation." },
      { id: 6, title: "Chargé de mission RH", risk: 25, compatibility: 70, growth: "medium", skills: ["RH", "Formation", "Compétences"], description: "Développement des compétences et gestion des talents." },
    ],
  },

  // ─── RH / RECRUTEUR ───────────────────────────────────────────────────────
  // human-resources-managers: 7, human-resources-specialists: 7, compensation-and-benefits-managers: 7
  {
    keywords: [
      "rh", "recruteur", "recrutement", "ressources humaines", "talent",
      "drh", "gestionnaire rh", "people ops", "talent acquisition",
      "responsable rh", "chargé de recrutement",
    ],
    label: "RH / Recruteur",
    baseRisk: 68,
    exposureSource: [
      { slug: "human-resources-managers", exposure: 7 },
      { slug: "human-resources-specialists", exposure: 7 },
      { slug: "compensation-and-benefits-managers", exposure: 7 },
    ],
    tasks: [
      { name: "Recrutement", time: "30%", risk: "medium", status: "Automatisable" },
      { name: "Entretiens", time: "20%", risk: "low", status: "Humain requis" },
      { name: "Gestion de la paie", time: "20%", risk: "high", status: "IA capable" },
      { name: "Formation & développement", time: "15%", risk: "low", status: "Humain requis" },
      { name: "Relations sociales", time: "10%", risk: "low", status: "Humain requis" },
      { name: "Administration RH", time: "5%", risk: "high", status: "IA capable" },
    ],
    skills: [
      { id: "recrutement", label: "Recrutement", risk: "transferable" },
      { id: "empathie", label: "Empathie", risk: "low" },
      { id: "comm", label: "Communication", risk: "low" },
      { id: "droit", label: "Droit du travail", risk: "transferable" },
      { id: "management", label: "Management", risk: "low" },
      { id: "sirh", label: "SIRH", risk: "medium" },
      { id: "paie", label: "Gestion de la paie", risk: "high" },
    ],
    transferableSkillsCount: 9,
    accessibleJobsCount: 17,
    recommendations: [
      { id: 1, title: "HRBP (Business Partner)", risk: 18, compatibility: 85, growth: "high", skills: ["Stratégie RH", "Conseil", "Data RH"], description: "Partenaire stratégique des managers sur tous les sujets RH." },
      { id: 2, title: "Talent Acquisition Specialist", risk: 22, compatibility: 88, growth: "high", skills: ["Sourcing", "Employer brand", "ATS"], description: "Attraction et acquisition des talents pour l'entreprise." },
      { id: 3, title: "People Analytics Manager", risk: 15, compatibility: 72, growth: "high", skills: ["Data", "RH", "Python"], description: "Exploitation des données RH pour améliorer les décisions." },
      { id: 4, title: "Consultant RH", risk: 12, compatibility: 78, growth: "high", skills: ["Conseil", "Transformation", "Conduite du changement"], description: "Accompagnement des transformations RH et organisationnelles." },
      { id: 5, title: "Responsable Diversité & Inclusion", risk: 8, compatibility: 74, growth: "high", skills: ["D&I", "Stratégie", "Communication"], description: "Pilotage des politiques diversité, équité et inclusion." },
      { id: 6, title: "Gestionnaire de carrières", risk: 20, compatibility: 80, growth: "medium", skills: ["Coaching", "Mobilité", "Compétences"], description: "Accompagnement des salariés dans leur évolution professionnelle." },
    ],
  },

  // ─── JURISTE / AVOCAT ─────────────────────────────────────────────────────
  // lawyers: 8, paralegals-and-legal-assistants: 9, compliance-officers: 8
  {
    keywords: [
      "juriste", "avocat", "avocate", "droit", "légal", "legal",
      "paralegal", "notaire", "magistrat", "juge", "conseil juridique",
      "responsable juridique", "compliance",
    ],
    label: "Juriste / Avocat",
    baseRisk: 82,
    exposureSource: [
      { slug: "lawyers", exposure: 8 },
      { slug: "paralegals-and-legal-assistants", exposure: 9 },
      { slug: "compliance-officers", exposure: 8 },
    ],
    tasks: [
      { name: "Recherche juridique", time: "30%", risk: "high", status: "IA capable" },
      { name: "Rédaction de contrats", time: "25%", risk: "high", status: "IA capable" },
      { name: "Conseil client", time: "20%", risk: "low", status: "Humain requis" },
      { name: "Plaidoirie / Négociation", time: "15%", risk: "low", status: "Humain requis" },
      { name: "Veille réglementaire", time: "10%", risk: "high", status: "IA capable" },
    ],
    skills: [
      { id: "recherche", label: "Recherche juridique", risk: "high" },
      { id: "redaction", label: "Rédaction", risk: "high" },
      { id: "conseil", label: "Conseil", risk: "low" },
      { id: "nego", label: "Négociation", risk: "low" },
      { id: "droit", label: "Connaissance du droit", risk: "transferable" },
      { id: "analyse", label: "Analyse de textes", risk: "medium" },
      { id: "conformite", label: "Conformité", risk: "high" },
    ],
    transferableSkillsCount: 10,
    accessibleJobsCount: 20,
    recommendations: [
      { id: 1, title: "Compliance Officer", risk: 20, compatibility: 82, growth: "high", skills: ["Réglementation", "Audit", "Risques"], description: "Veille et conformité aux réglementations internes et externes." },
      { id: 2, title: "LegalTech Consultant", risk: 14, compatibility: 78, growth: "high", skills: ["IA juridique", "Conseil", "Digital"], description: "Déploiement d'outils d'IA dans les cabinets et départements juridiques." },
      { id: 3, title: "DPO (Data Protection Officer)", risk: 12, compatibility: 80, growth: "high", skills: ["RGPD", "Droit numérique", "Audit"], description: "Responsable de la protection des données personnelles en entreprise." },
      { id: 4, title: "Médiateur / Arbitre", risk: 8, compatibility: 74, growth: "medium", skills: ["Médiation", "Écoute", "Droit"], description: "Résolution alternative des conflits par la négociation assistée." },
      { id: 5, title: "Risk Manager", risk: 18, compatibility: 76, growth: "high", skills: ["Gestion des risques", "Finance", "Droit"], description: "Identification et gestion des risques opérationnels et juridiques." },
      { id: 6, title: "Responsable Affaires Publiques", risk: 10, compatibility: 68, growth: "medium", skills: ["Lobbying", "Politique", "Réglementation"], description: "Représentation des intérêts d'une organisation auprès des institutions." },
    ],
  },

  // ─── DATA SCIENTIST / ANALYSTE DE DONNÉES ─────────────────────────────────
  // data-scientists: 9, market-research-analysts: 9, operations-research-analysts: 9
  {
    keywords: [
      "data scientist", "data analyst", "analyste données", "machine learning",
      "ia", "intelligence artificielle", "data engineer", "statisticien",
      "business intelligence", "bi analyst", "big data", "data",
    ],
    label: "Data Scientist / Analyste",
    baseRisk: 90,
    exposureSource: [
      { slug: "data-scientists", exposure: 9 },
      { slug: "market-research-analysts", exposure: 9 },
      { slug: "operations-research-analysts", exposure: 9 },
    ],
    tasks: [
      { name: "Modélisation & Machine Learning", time: "35%", risk: "high", status: "IA capable" },
      { name: "Analyse de données", time: "30%", risk: "high", status: "IA capable" },
      { name: "Visualisation & dashboards", time: "15%", risk: "medium", status: "Automatisable" },
      { name: "Communication des résultats", time: "12%", risk: "low", status: "Humain requis" },
      { name: "Collecte & nettoyage données", time: "8%", risk: "high", status: "IA capable" },
    ],
    skills: [
      { id: "python", label: "Python / R", risk: "high" },
      { id: "ml", label: "Machine Learning", risk: "high" },
      { id: "sql", label: "SQL", risk: "transferable" },
      { id: "stats", label: "Statistiques", risk: "transferable" },
      { id: "viz", label: "Visualisation", risk: "medium" },
      { id: "comm", label: "Communication", risk: "low" },
      { id: "bi", label: "Business Intelligence", risk: "transferable" },
    ],
    transferableSkillsCount: 11,
    accessibleJobsCount: 22,
    recommendations: [
      { id: 1, title: "AI/ML Engineer", risk: 28, compatibility: 85, growth: "high", skills: ["PyTorch", "MLOps", "Cloud"], description: "Déploiement de modèles d'IA en production à grande échelle." },
      { id: 2, title: "Data Product Manager", risk: 15, compatibility: 80, growth: "high", skills: ["Produit", "Données", "Stratégie"], description: "Gestion de produits à forte composante data." },
      { id: 3, title: "Chief Data Officer (CDO)", risk: 10, compatibility: 72, growth: "high", skills: ["Gouvernance données", "Leadership", "IA"], description: "Pilotage de la stratégie data d'une organisation." },
      { id: 4, title: "Consultant Analytics", risk: 18, compatibility: 78, growth: "high", skills: ["Conseil", "Analyse", "Secteurs variés"], description: "Accompagnement des entreprises dans l'exploitation de leurs données." },
      { id: 5, title: "Entrepreneur Tech / DeepTech", risk: 8, compatibility: 70, growth: "high", skills: ["Innovation", "IA", "Business"], description: "Création de start-ups à fort potentiel technologique." },
      { id: 6, title: "Research Scientist", risk: 22, compatibility: 74, growth: "high", skills: ["Recherche", "Publications", "Laboratoire"], description: "Recherche en IA au sein de laboratoires académiques ou industriels." },
    ],
  },

  // ─── INGÉNIEUR ────────────────────────────────────────────────────────────
  // mechanical-engineers: 7, civil-engineers: 6, industrial-engineers: 7
  {
    keywords: [
      "ingénieur", "ingenieur", "engineer", "technicien", "conception",
      "mécanique", "génie civil", "génie industriel", "bureau d'études",
      "r&d", "recherche et développement", "calcul", "simulation",
    ],
    label: "Ingénieur / Technicien",
    baseRisk: 65,
    exposureSource: [
      { slug: "mechanical-engineers", exposure: 7 },
      { slug: "civil-engineers", exposure: 6 },
      { slug: "industrial-engineers", exposure: 7 },
    ],
    tasks: [
      { name: "Conception & modélisation CAO", time: "35%", risk: "high", status: "IA capable" },
      { name: "Tests & validation terrain", time: "20%", risk: "low", status: "Humain requis" },
      { name: "Réunions projets & clients", time: "15%", risk: "low", status: "Humain requis" },
      { name: "Documentation technique", time: "15%", risk: "high", status: "IA capable" },
      { name: "Recherche & innovation", time: "15%", risk: "medium", status: "Automatisable" },
    ],
    skills: [
      { id: "cad", label: "CAO / Simulation", risk: "high" },
      { id: "maths", label: "Mathématiques appliquées", risk: "transferable" },
      { id: "gestion", label: "Gestion de projet", risk: "low" },
      { id: "comm", label: "Communication technique", risk: "low" },
      { id: "resolution", label: "Résolution de problèmes", risk: "low" },
      { id: "doc", label: "Documentation technique", risk: "high" },
      { id: "code", label: "Programmation", risk: "transferable" },
    ],
    transferableSkillsCount: 13,
    accessibleJobsCount: 25,
    recommendations: [
      { id: 1, title: "Chef de Projet Technique", risk: 16, compatibility: 84, growth: "high", skills: ["Management", "Technique", "Agile"], description: "Coordination de projets d'ingénierie complexes." },
      { id: 2, title: "Architecte Solutions", risk: 18, compatibility: 80, growth: "high", skills: ["Architecture", "Cloud", "Systèmes"], description: "Conception d'architectures systèmes et logicielles intégrées." },
      { id: 3, title: "Consultant en ingénierie", risk: 12, compatibility: 76, growth: "high", skills: ["Conseil", "Expertise", "Secteurs variés"], description: "Accompagnement technique des entreprises sur des projets complexes." },
      { id: 4, title: "Manager R&D", risk: 10, compatibility: 74, growth: "high", skills: ["Innovation", "Budget", "Leadership"], description: "Direction des équipes de recherche et développement." },
      { id: 5, title: "Entrepreneur Industriel", risk: 8, compatibility: 68, growth: "high", skills: ["Vision", "Technique", "Business"], description: "Création d'entreprises à base technologique ou industrielle." },
      { id: 6, title: "Expert en sécurité industrielle", risk: 6, compatibility: 72, growth: "medium", skills: ["Sécurité", "Réglementation", "Audit"], description: "Évaluation et conformité des systèmes industriels critiques." },
    ],
  },

  // ─── OUVRIER / ARTISAN ────────────────────────────────────────────────────
  // electricians: 2, carpenters: 2, plumbers: 2, construction-laborers: 1
  {
    keywords: [
      "ouvrier", "artisan", "électricien", "electricien", "plombier",
      "charpentier", "menuisier", "maçon", "carreleur", "peintre bâtiment",
      "couvreur", "chauffagiste", "soudeur", "mécanicien", "technicien terrain",
    ],
    label: "Ouvrier / Artisan",
    baseRisk: 20,
    exposureSource: [
      { slug: "electricians", exposure: 2 },
      { slug: "carpenters", exposure: 2 },
      { slug: "plumbers-pipefitters-and-steamfitters", exposure: 2 },
    ],
    tasks: [
      { name: "Travaux manuels & installation", time: "60%", risk: "low", status: "Humain requis" },
      { name: "Diagnostic & réparation", time: "20%", risk: "low", status: "Humain requis" },
      { name: "Lecture de plans", time: "10%", risk: "medium", status: "Automatisable" },
      { name: "Gestion des matériaux", time: "7%", risk: "medium", status: "Automatisable" },
      { name: "Reporting & facturation", time: "3%", risk: "high", status: "IA capable" },
    ],
    skills: [
      { id: "manuel", label: "Habiletés manuelles", risk: "low" },
      { id: "resolution", label: "Résolution de problèmes", risk: "low" },
      { id: "plans", label: "Lecture de plans", risk: "transferable" },
      { id: "securite", label: "Sécurité au travail", risk: "low" },
      { id: "coord", label: "Coordination chantier", risk: "transferable" },
      { id: "stock", label: "Gestion des stocks", risk: "medium" },
      { id: "reporting", label: "Reporting", risk: "high" },
    ],
    transferableSkillsCount: 9,
    accessibleJobsCount: 16,
    recommendations: [
      { id: 1, title: "Chef d'équipe / Conducteur de travaux", risk: 12, compatibility: 85, growth: "medium", skills: ["Leadership", "Planification", "Sécurité"], description: "Supervision d'équipes et coordination de chantiers." },
      { id: 2, title: "Formateur métier", risk: 10, compatibility: 80, growth: "medium", skills: ["Pédagogie", "Expertise terrain", "Transmission"], description: "Formation des apprentis et professionnels aux métiers manuels." },
      { id: 3, title: "Technicien de maintenance", risk: 25, compatibility: 78, growth: "medium", skills: ["Maintenance", "Diagnostic", "Électronique"], description: "Maintenance préventive et curative d'équipements industriels." },
      { id: 4, title: "Contrôleur qualité", risk: 20, compatibility: 74, growth: "medium", skills: ["Contrôle", "Normes", "Rigueur"], description: "Vérification de la conformité des ouvrages et produits." },
      { id: 5, title: "Gérant artisanal indépendant", risk: 8, compatibility: 72, growth: "medium", skills: ["Gestion", "Commercial", "Expertise"], description: "Direction d'une entreprise artisanale en propre compte." },
      { id: 6, title: "Inspecteur sécurité bâtiment", risk: 6, compatibility: 70, growth: "medium", skills: ["Réglementation", "Inspection", "Risques"], description: "Contrôle du respect des normes de sécurité sur les chantiers." },
    ],
  },

  // ─── ANALYSTE FINANCIER / TRADER ─────────────────────────────────────────
  // financial-analysts: 9, securities-commodities-sales: 8, actuaries: 8
  {
    keywords: [
      "analyste financier", "trader", "gestionnaire de portefeuille",
      "asset manager", "gérant", "analyste crédit", "risk manager",
      "actuaire", "quant", "analyste actions", "equity research",
      "trésorier d'entreprise",
    ],
    label: "Analyste Financier / Trader",
    baseRisk: 87,
    exposureSource: [
      { slug: "financial-analysts", exposure: 9 },
      { slug: "securities-commodities-and-financial-services-sales-agents", exposure: 8 },
      { slug: "actuaries", exposure: 8 },
    ],
    tasks: [
      { name: "Analyse financière & modélisation", time: "40%", risk: "high", status: "IA capable" },
      { name: "Suivi des marchés", time: "25%", risk: "high", status: "IA capable" },
      { name: "Veille sectorielle", time: "15%", risk: "high", status: "IA capable" },
      { name: "Présentation & recommandations", time: "12%", risk: "low", status: "Humain requis" },
      { name: "Conformité & reporting", time: "8%", risk: "medium", status: "Automatisable" },
    ],
    skills: [
      { id: "analyse", label: "Analyse financière", risk: "transferable" },
      { id: "model", label: "Modélisation Excel/Python", risk: "high" },
      { id: "marches", label: "Marchés financiers", risk: "high" },
      { id: "comm", label: "Communication", risk: "low" },
      { id: "risque", label: "Gestion du risque", risk: "low" },
      { id: "bloomberg", label: "Bloomberg / Reuters", risk: "high" },
      { id: "compta", label: "Comptabilité", risk: "transferable" },
    ],
    transferableSkillsCount: 10,
    accessibleJobsCount: 19,
    recommendations: [
      { id: 1, title: "Gestionnaire de patrimoine", risk: 22, compatibility: 80, growth: "high", skills: ["Placement", "Conseil", "Droit"], description: "Conseil en investissement et gestion patrimoniale personnalisée." },
      { id: 2, title: "ESG / Finance responsable", risk: 14, compatibility: 78, growth: "high", skills: ["ESG", "Impact", "Reporting"], description: "Intégration des critères environnementaux, sociaux et de gouvernance." },
      { id: 3, title: "Fintech Entrepreneur", risk: 8, compatibility: 72, growth: "high", skills: ["Finance", "Tech", "Innovation"], description: "Création de solutions financières innovantes." },
      { id: 4, title: "CFO / Directeur Financier", risk: 10, compatibility: 70, growth: "medium", skills: ["Leadership", "Stratégie", "Finance"], description: "Pilotage financier et stratégique d'une organisation." },
      { id: 5, title: "Consultant stratégie financière", risk: 12, compatibility: 76, growth: "high", skills: ["Conseil", "M&A", "Valorisation"], description: "Conseil en acquisitions, levées de fonds et optimisation financière." },
      { id: 6, title: "Compliance & Risk Officer", risk: 18, compatibility: 74, growth: "high", skills: ["Réglementation", "Risques", "Audit"], description: "Gestion des risques réglementaires et opérationnels." },
    ],
  },

  // ─── SERVICE CLIENT / SUPPORT ─────────────────────────────────────────────
  // customer-service-representatives: 9, receptionists: 7, information-clerks: 7
  {
    keywords: [
      "service client", "support client", "hotliner", "téléconseiller",
      "customer service", "customer success", "réceptionniste", "accueil",
      "chargé de clientèle", "conseiller clientèle", "help desk",
    ],
    label: "Service Client / Support",
    baseRisk: 85,
    exposureSource: [
      { slug: "customer-service-representatives", exposure: 9 },
      { slug: "receptionists", exposure: 7 },
      { slug: "information-clerks", exposure: 7 },
    ],
    tasks: [
      { name: "Réponse aux demandes clients", time: "40%", risk: "high", status: "IA capable" },
      { name: "Résolution d'incidents", time: "25%", risk: "high", status: "IA capable" },
      { name: "Suivi et relance clients", time: "15%", risk: "medium", status: "Automatisable" },
      { name: "Relation commerciale", time: "12%", risk: "low", status: "Humain requis" },
      { name: "Reporting & CRM", time: "8%", risk: "high", status: "IA capable" },
    ],
    skills: [
      { id: "comm", label: "Communication", risk: "low" },
      { id: "empathie", label: "Empathie", risk: "low" },
      { id: "crm", label: "CRM", risk: "transferable" },
      { id: "resolution", label: "Résolution de problèmes", risk: "transferable" },
      { id: "patience", label: "Patience", risk: "low" },
      { id: "saisie", label: "Saisie de données", risk: "high" },
      { id: "langues", label: "Langues étrangères", risk: "transferable" },
    ],
    transferableSkillsCount: 9,
    accessibleJobsCount: 18,
    recommendations: [
      { id: 1, title: "Customer Success Manager", risk: 18, compatibility: 85, growth: "high", skills: ["Fidélisation", "Onboarding", "Upsell"], description: "Accompagnement des clients dans l'adoption et le succès d'une solution." },
      { id: 2, title: "Community Manager", risk: 28, compatibility: 78, growth: "medium", skills: ["Réseaux sociaux", "Engagement", "Créativité"], description: "Animation des communautés en ligne et modération." },
      { id: 3, title: "Responsable Expérience Client", risk: 14, compatibility: 80, growth: "high", skills: ["CX", "Analyse", "Processus"], description: "Pilotage de la satisfaction et du parcours client." },
      { id: 4, title: "Commercial sédentaire", risk: 22, compatibility: 76, growth: "medium", skills: ["Négociation", "Prospection", "CRM"], description: "Développement commercial par téléphone et email." },
      { id: 5, title: "Formateur service client", risk: 12, compatibility: 72, growth: "medium", skills: ["Pédagogie", "Communication", "Process"], description: "Formation des équipes aux meilleures pratiques relationnelles." },
      { id: 6, title: "Coordinateur qualité", risk: 16, compatibility: 70, growth: "medium", skills: ["Qualité", "Process", "Satisfaction"], description: "Amélioration continue des processus de service." },
    ],
  },
];

export const defaultProfile: JobProfile = {
  keywords: [],
  label: "Professionnel",
  baseRisk: 50,
  tasks: [
    { name: "Tâches principales", time: "40%", risk: "medium", status: "Automatisable" },
    { name: "Interaction humaine", time: "30%", risk: "low", status: "Humain requis" },
    { name: "Analyse & décision", time: "20%", risk: "low", status: "Humain requis" },
    { name: "Saisie & reporting", time: "10%", risk: "high", status: "IA capable" },
  ],
  skills: [
    { id: "expertise", label: "Expertise métier", risk: "transferable" },
    { id: "comm", label: "Communication", risk: "low" },
    { id: "adapt", label: "Adaptabilité", risk: "low" },
    { id: "org", label: "Organisation", risk: "transferable" },
    { id: "analyse", label: "Analyse", risk: "medium" },
    { id: "reporting", label: "Reporting", risk: "high" },
  ],
  transferableSkillsCount: 8,
  accessibleJobsCount: 14,
  recommendations: [
    { id: 1, title: "Consultant en transformation", risk: 15, compatibility: 74, growth: "high", skills: ["Conseil", "Stratégie", "Changement"], description: "Accompagnement des entreprises dans leurs transformations." },
    { id: 2, title: "Chef de Projet", risk: 20, compatibility: 72, growth: "high", skills: ["Organisation", "Leadership", "Agile"], description: "Coordination de projets transverses et gestion d'équipes." },
    { id: 3, title: "Formateur", risk: 18, compatibility: 70, growth: "medium", skills: ["Pédagogie", "Expertise", "Communication"], description: "Transmission de votre expertise métier en formation." },
    { id: 4, title: "Data Analyst", risk: 14, compatibility: 68, growth: "high", skills: ["Analyse", "SQL", "Visualisation"], description: "Analyse de données pour améliorer les décisions." },
    { id: 5, title: "Entrepreneur", risk: 10, compatibility: 65, growth: "high", skills: ["Vision", "Gestion", "Résilience"], description: "Création ou reprise d'entreprise dans votre domaine d'expertise." },
    { id: 6, title: "Manager d'équipe", risk: 12, compatibility: 76, growth: "medium", skills: ["Leadership", "Empathie", "Organisation"], description: "Management et développement d'une équipe." },
  ],
};

export function getAllJobSuggestions(): { label: string; keywords: string[] }[] {
  return profiles.map((p) => ({ label: p.label, keywords: p.keywords }));
}

export function getAllSkills(): SkillDef[] {
  const seen = new Set<string>();
  return profiles.flatMap((p) => p.skills).filter((s) => {
    if (seen.has(s.id)) return false;
    seen.add(s.id);
    return true;
  });
}

export function getAllTasks(): Task[] {
  const seen = new Set<string>();
  return profiles.flatMap((p) => p.tasks).filter((t) => {
    if (seen.has(t.name)) return false;
    seen.add(t.name);
    return true;
  });
}

export function findProfile(jobTitle: string): JobProfile {
  if (!jobTitle) return defaultProfile;
  const lower = jobTitle.toLowerCase();
  return profiles.find((p) => p.keywords.some((k) => lower.includes(k))) ?? defaultProfile;
}

/**
 * Calcule le score de risque final en combinant le risque de base du profil
 * et les réponses au questionnaire.
 *
 * Q1 (répétitivité) : 0→-5, 1→0, 2→+10, 3→+20
 * Q2 (décisions complexes) : 0→-15, 1→-5, 2→+5, 3→+15
 * Q3 (interaction humaine) : 0→-10, 1→-3, 2→+5, 3→+12
 * Q4 (usage IA) : 0→+5, 1→+2, 2→0, 3→-3
 */
export function calculateRiskScore(baseRisk: number, answers: number[]): number {
  const q1Adjust = [-5, 0, 10, 20][answers[0] ?? 1];
  const q2Adjust = [-15, -5, 5, 15][answers[1] ?? 1];
  const q3Adjust = [-10, -3, 5, 12][answers[2] ?? 1];
  const q4Adjust = [5, 2, 0, -3][answers[3] ?? 1];
  const total = baseRisk + q1Adjust + q2Adjust + q3Adjust + q4Adjust;
  return Math.max(5, Math.min(95, total));
}
