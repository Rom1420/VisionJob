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
  tasks: Task[];
  skills: SkillDef[];
  transferableSkillsCount: number;
  accessibleJobsCount: number;
  recommendations: Recommendation[];
}

const profiles: JobProfile[] = [
  {
    keywords: ["développeur", "developpeur", "dev", "programmeur", "ingénieur logiciel", "software"],
    label: "Développeur",
    baseRisk: 55,
    tasks: [
      { name: "Écrire du code", time: "35%", risk: "medium", status: "Automatisable" },
      { name: "Résoudre des bugs", time: "20%", risk: "medium", status: "Automatisable" },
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
      { id: "debug", label: "Debugging", risk: "medium" },
      { id: "test", label: "Tests unitaires", risk: "high" },
      { id: "doc", label: "Documentation", risk: "high" },
    ],
    transferableSkillsCount: 12,
    accessibleJobsCount: 24,
    recommendations: [
      { id: 1, title: "Data Analyst", risk: 12, compatibility: 84, growth: "high", skills: ["Python", "SQL", "Statistiques"], description: "Analyste de données spécialisé dans l'extraction et l'interprétation de données complexes." },
      { id: 2, title: "Product Manager Tech", risk: 18, compatibility: 78, growth: "high", skills: ["Product design", "Agile", "Communication"], description: "Gestion de produits technologiques et coordination d'équipes de développement." },
      { id: 3, title: "DevOps Engineer", risk: 22, compatibility: 81, growth: "high", skills: ["CI/CD", "Cloud", "Docker"], description: "Optimisation et automatisation des processus de déploiement." },
      { id: 4, title: "UX Designer", risk: 15, compatibility: 76, growth: "medium", skills: ["UI/UX", "Figma", "Empathie"], description: "Conception d'expériences utilisateur centrées sur l'humain." },
      { id: 5, title: "Architecte Cloud", risk: 16, compatibility: 79, growth: "high", skills: ["AWS", "Architecture", "Sécurité"], description: "Conception d'architectures cloud scalables et sécurisées." },
      { id: 6, title: "Consultant Digital", risk: 10, compatibility: 72, growth: "high", skills: ["Stratégie", "Conseil", "Tech"], description: "Accompagnement des entreprises dans leur transformation numérique." },
    ],
  },
  {
    keywords: ["comptable", "finance", "financier", "contrôleur", "controleur", "audit", "analyste financier"],
    label: "Comptable / Finance",
    baseRisk: 72,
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
  {
    keywords: ["assistant", "secrétaire", "secretaire", "administratif", "administration", "office manager"],
    label: "Assistant(e) Administratif",
    baseRisk: 78,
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
  {
    keywords: ["commercial", "vendeur", "vendeuse", "business developer", "sales", "vente", "account manager"],
    label: "Commercial(e)",
    baseRisk: 38,
    tasks: [
      { name: "Prospection", time: "25%", risk: "medium", status: "Automatisable" },
      { name: "Négociation", time: "25%", risk: "low", status: "Humain requis" },
      { name: "Suivi clients", time: "20%", risk: "medium", status: "Automatisable" },
      { name: "Présentation commerciale", time: "15%", risk: "low", status: "Humain requis" },
      { name: "Reporting CRM", time: "10%", risk: "high", status: "IA capable" },
      { name: "Veille marché", time: "5%", risk: "medium", status: "Automatisable" },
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
  {
    keywords: ["infirmier", "infirmière", "aide-soignant", "soignant", "santé", "médecin", "docteur", "pharmacien"],
    label: "Professionnel de Santé",
    baseRisk: 15,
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
  {
    keywords: ["designer", "graphiste", "ux", "ui", "créatif", "creatif", "webdesigner", "directeur artistique"],
    label: "Designer / Créatif",
    baseRisk: 38,
    tasks: [
      { name: "Création graphique", time: "35%", risk: "medium", status: "Automatisable" },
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
      { id: 3, title: "Motion Designer", risk: 28, compatibility: 78, growth: "medium", skills: ["Animation", "After Effects", "Storytelling"], description: "Création de contenus animés et visuels en mouvement." },
      { id: 4, title: "Brand Designer", risk: 18, compatibility: 80, growth: "medium", skills: ["Identité visuelle", "Stratégie", "Communication"], description: "Création et gestion de l'identité visuelle des marques." },
      { id: 5, title: "Consultant UX", risk: 10, compatibility: 76, growth: "high", skills: ["Audit UX", "Conseil", "Accessibilité"], description: "Audit et amélioration de l'expérience utilisateur." },
      { id: 6, title: "Directeur Artistique", risk: 14, compatibility: 82, growth: "medium", skills: ["Direction créative", "Management", "Brand"], description: "Supervision de la cohérence visuelle et créative d'une marque." },
    ],
  },
  {
    keywords: ["journaliste", "rédacteur", "redacteur", "content", "communication", "attaché de presse", "copywriter"],
    label: "Journaliste / Rédacteur",
    baseRisk: 62,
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
      { id: 2, title: "Community Manager", risk: 30, compatibility: 78, growth: "medium", skills: ["Réseaux sociaux", "Engagement", "Créativité"], description: "Animation et développement des communautés en ligne." },
      { id: 3, title: "Brand Content Manager", risk: 18, compatibility: 80, growth: "high", skills: ["Brand", "Storytelling", "Production"], description: "Création de contenus de marque à fort impact." },
      { id: 4, title: "Chargé(e) de communication", risk: 25, compatibility: 85, growth: "medium", skills: ["RP", "Événementiel", "Médias"], description: "Développement des relations presse et de la communication externe." },
      { id: 5, title: "Formateur en communication", risk: 15, compatibility: 72, growth: "medium", skills: ["Pédagogie", "Expression", "Média"], description: "Formation aux techniques de communication et d'expression." },
      { id: 6, title: "Consultant en communication", risk: 12, compatibility: 70, growth: "high", skills: ["Stratégie", "Conseil", "Crise"], description: "Conseil en stratégie de communication et gestion de crise." },
    ],
  },
  {
    keywords: ["chef de projet", "manager", "coordinateur", "directeur de projet", "project manager", "scrum master"],
    label: "Chef de Projet / Manager",
    baseRisk: 28,
    tasks: [
      { name: "Planification de projet", time: "25%", risk: "medium", status: "Automatisable" },
      { name: "Coordination équipes", time: "25%", risk: "low", status: "Humain requis" },
      { name: "Gestion des risques", time: "20%", risk: "low", status: "Humain requis" },
      { name: "Reporting & suivi", time: "15%", risk: "medium", status: "Automatisable" },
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
  {
    keywords: ["enseignant", "professeur", "formateur", "pédagogie", "enseignement", "éducation", "educateur"],
    label: "Enseignant / Formateur",
    baseRisk: 22,
    tasks: [
      { name: "Animation de cours", time: "40%", risk: "low", status: "Humain requis" },
      { name: "Préparation de contenu", time: "25%", risk: "medium", status: "Automatisable" },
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
      { id: "contenu", label: "Création contenu", risk: "medium" },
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
  {
    keywords: ["rh", "recruteur", "recrutement", "ressources humaines", "talent", "drh", "gestionnaire rh"],
    label: "RH / Recruteur",
    baseRisk: 48,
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
