export interface Formation {
  id: number;
  title: string;
  platform: string;
  platformLogo: string;
  duration: string;
  cpfEligible: boolean;
  description: string;
  jobKeywords: string[]; // mots-clés du titre du métier cible
}

const allFormations: Formation[] = [
  {
    id: 1,
    title: "Data Analysis avec Python",
    platform: "France Travail",
    platformLogo: "FT",
    duration: "3 mois",
    cpfEligible: true,
    description: "Formation complète en analyse de données avec Python, pandas et visualisation.",
    jobKeywords: ["data analyst", "data", "analyste"],
  },
  {
    id: 2,
    title: "Fondamentaux du Product Management",
    platform: "LinkedIn Learning",
    platformLogo: "LI",
    duration: "6 semaines",
    cpfEligible: false,
    description: "Apprenez les bases de la gestion de produit digital et les méthodologies agiles.",
    jobKeywords: ["product manager", "product", "chef de produit"],
  },
  {
    id: 3,
    title: "UX Design Professional Certificate",
    platform: "OpenClassrooms",
    platformLogo: "OC",
    duration: "4 mois",
    cpfEligible: true,
    description: "Parcours certifiant en conception UX avec projets pratiques.",
    jobKeywords: ["ux", "designer", "design"],
  },
  {
    id: 4,
    title: "DevOps Engineering on AWS",
    platform: "Coursera",
    platformLogo: "CO",
    duration: "2 mois",
    cpfEligible: false,
    description: "Maîtrisez les outils DevOps et l'automatisation sur AWS.",
    jobKeywords: ["devops", "cloud", "architecte", "aws"],
  },
  {
    id: 5,
    title: "Stratégie de transformation digitale",
    platform: "Mon Compte Formation",
    platformLogo: "MC",
    duration: "5 semaines",
    cpfEligible: true,
    description: "Accompagnez les entreprises dans leur mutation numérique.",
    jobKeywords: ["consultant", "transformation", "digital", "manager"],
  },
  {
    id: 6,
    title: "Certification Scrum Master",
    platform: "Agile Alliance",
    platformLogo: "AA",
    duration: "3 semaines",
    cpfEligible: true,
    description: "Certification internationale pour animer des équipes agiles.",
    jobKeywords: ["scrum", "agile", "chef de projet", "product", "manager"],
  },
  {
    id: 7,
    title: "Excel & Power BI pour la finance",
    platform: "OpenClassrooms",
    platformLogo: "OC",
    duration: "6 semaines",
    cpfEligible: true,
    description: "Maîtrisez les outils d'analyse financière et de reporting.",
    jobKeywords: ["financier", "comptable", "contrôleur", "analyste financier"],
  },
  {
    id: 8,
    title: "Compliance & Réglementation financière",
    platform: "CEGOS",
    platformLogo: "CG",
    duration: "4 semaines",
    cpfEligible: true,
    description: "Comprendre et appliquer les réglementations financières (MiFID, RGPD, DORA).",
    jobKeywords: ["compliance", "juridique", "legal", "audit"],
  },
  {
    id: 9,
    title: "Adobe Creative Suite — Maîtrise complète",
    platform: "LinkedIn Learning",
    platformLogo: "LI",
    duration: "8 semaines",
    cpfEligible: false,
    description: "Photoshop, Illustrator, InDesign : maîtrisez la suite Adobe.",
    jobKeywords: ["designer", "graphiste", "brand", "directeur artistique"],
  },
  {
    id: 10,
    title: "SEO & Stratégie de contenu",
    platform: "Google Activate",
    platformLogo: "GA",
    duration: "4 semaines",
    cpfEligible: false,
    description: "Optimisation SEO et création de stratégies de contenu performantes.",
    jobKeywords: ["content", "seo", "communication", "journaliste", "rédacteur"],
  },
  {
    id: 11,
    title: "Management d'équipe — Leadership",
    platform: "CEGOS",
    platformLogo: "CG",
    duration: "5 jours",
    cpfEligible: true,
    description: "Développez vos compétences managériales et de leadership.",
    jobKeywords: ["manager", "directeur", "responsable", "coordinateur", "rh"],
  },
  {
    id: 12,
    title: "Prise en charge avancée — DU IPA",
    platform: "Université de Médecine",
    platformLogo: "UM",
    duration: "2 ans",
    cpfEligible: true,
    description: "Diplôme universitaire Infirmier en Pratique Avancée.",
    jobKeywords: ["infirmier", "soins", "santé", "coordinateur de soins"],
  },
  {
    id: 13,
    title: "E-learning et conception pédagogique",
    platform: "France Compétences",
    platformLogo: "FC",
    duration: "6 semaines",
    cpfEligible: true,
    description: "Concevoir des formations digitales engageantes avec les outils LMS modernes.",
    jobKeywords: ["formateur", "e-learning", "enseignant", "pédagogie"],
  },
  {
    id: 14,
    title: "People Analytics & SIRH",
    platform: "Coursera",
    platformLogo: "CO",
    duration: "5 semaines",
    cpfEligible: false,
    description: "Exploiter la data RH pour des décisions stratégiques et améliorer l'expérience collaborateur.",
    jobKeywords: ["rh", "people analytics", "hrbp", "talent"],
  },
  {
    id: 15,
    title: "Développement Full Stack JavaScript",
    platform: "OpenClassrooms",
    platformLogo: "OC",
    duration: "12 mois",
    cpfEligible: true,
    description: "Devenez développeur Full Stack avec React, Node.js et les bases de données.",
    jobKeywords: ["développeur", "dev", "full stack", "javascript"],
  },
];

export function getFormationsForJob(jobTitle: string): Formation[] {
  const lower = jobTitle.toLowerCase();
  const matched = allFormations.filter((f) =>
    f.jobKeywords.some((kw) => lower.includes(kw))
  );
  // Si aucune correspondance, retourner les 3 premières formations génériques
  return matched.length > 0 ? matched.slice(0, 4) : allFormations.slice(0, 3);
}
