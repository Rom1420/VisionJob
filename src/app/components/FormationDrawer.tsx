import { motion, AnimatePresence } from "motion/react";
import { X, ExternalLink, Clock, CheckCircle } from "lucide-react";

interface FormationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  jobTitle: string;
}

const formations = [
  {
    id: 1,
    title: "Data Analysis avec Python",
    platform: "France Travail",
    platformLogo: "FT",
    duration: "3 mois",
    cpfEligible: true,
    description: "Formation complète en analyse de données avec Python, pandas et visualisation.",
  },
  {
    id: 2,
    title: "Fondamentaux du Product Management",
    platform: "LinkedIn Learning",
    platformLogo: "LI",
    duration: "6 semaines",
    cpfEligible: false,
    description: "Apprenez les bases de la gestion de produit digital et les méthodologies agiles.",
  },
  {
    id: 3,
    title: "UX Design Professional Certificate",
    platform: "OpenClassrooms",
    platformLogo: "OC",
    duration: "4 mois",
    cpfEligible: true,
    description: "Parcours certifiant en conception UX avec projets pratiques.",
  },
  {
    id: 4,
    title: "DevOps Engineering on AWS",
    platform: "Coursera",
    platformLogo: "CO",
    duration: "2 mois",
    cpfEligible: false,
    description: "Maîtrisez les outils DevOps et l'automatisation sur AWS.",
  },
  {
    id: 5,
    title: "Stratégie de transformation digitale",
    platform: "Mon Compte Formation",
    platformLogo: "MC",
    duration: "5 semaines",
    cpfEligible: true,
    description: "Accompagnez les entreprises dans leur mutation numérique.",
  },
];

export function FormationDrawer({ isOpen, onClose, jobTitle }: FormationDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full sm:w-[500px] bg-white shadow-2xl z-50 overflow-y-auto"
          >
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl">Formations recommandées</h2>
                <p className="text-gray-600 text-sm mt-1">{jobTitle}</p>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {formations.map((formation) => (
                <div
                  key={formation.id}
                  className="bg-white border border-gray-200 rounded-xl p-5 hover:border-[#3B82F6] transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-[#3B82F6] text-white rounded-lg flex items-center justify-center">
                        <span className="text-sm">{formation.platformLogo}</span>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">{formation.platform}</div>
                        <h3 className="font-medium">{formation.title}</h3>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 mb-4">{formation.description}</p>

                  <div className="flex items-center gap-4 mb-4 text-sm">
                    <div className="flex items-center gap-1 text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>{formation.duration}</span>
                    </div>
                    {formation.cpfEligible && (
                      <div className="flex items-center gap-1 text-[#10B981]">
                        <CheckCircle className="w-4 h-4" />
                        <span>Éligible CPF</span>
                      </div>
                    )}
                  </div>

                  <button className="w-full h-[44px] bg-[#3B82F6] text-white rounded-lg hover:bg-[#2563EB] transition-colors flex items-center justify-center gap-2">
                    Voir la formation
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="p-6 bg-gray-50 border-t border-gray-200">
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <h4 className="font-medium mb-2">Besoin d'aide ?</h4>
                <p className="text-sm text-gray-600 mb-4">
                  Nos conseillers peuvent vous aider à choisir la formation la plus adaptée à
                  votre projet professionnel.
                </p>
                <button className="w-full h-[44px] border border-[#3B82F6] text-[#3B82F6] rounded-lg hover:bg-[#3B82F6]/5 transition-colors">
                  Contacter un conseiller
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
