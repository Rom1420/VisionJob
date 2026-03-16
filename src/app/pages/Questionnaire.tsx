import { useState } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Navbar } from "../components/Navbar";
import { useUser } from "../context/UserContext";
import { findProfile, calculateRiskScore } from "../../data/jobProfiles";

const questions = [
  {
    id: 1,
    question: "Quelle part de votre travail est répétitive ?",
    answers: [
      "Moins de 25% - Mon travail est très varié",
      "Entre 25% et 50% - Quelques tâches routinières",
      "Entre 50% et 75% - La majorité est répétitive",
      "Plus de 75% - Presque tout est routinier",
    ],
  },
  {
    id: 2,
    question: "À quelle fréquence prenez-vous des décisions complexes nécessitant du jugement humain ?",
    answers: [
      "Plusieurs fois par jour",
      "Une fois par jour",
      "Quelques fois par semaine",
      "Rarement ou jamais",
    ],
  },
  {
    id: 3,
    question: "Votre travail nécessite-t-il des interactions humaines importantes ?",
    answers: [
      "Oui, c'est essentiel à mon métier",
      "Oui, mais pas systématiquement",
      "Parfois, selon les projets",
      "Non, je travaille principalement seul(e)",
    ],
  },
  {
    id: 4,
    question: "Utilisez-vous déjà des outils d'automatisation ou d'IA dans votre travail ?",
    answers: [
      "Oui, quotidiennement",
      "Oui, occasionnellement",
      "Non, mais je pourrais",
      "Non, pas applicable à mon métier",
    ],
  },
];

export function Questionnaire() {
  const navigate = useNavigate();
  const { state, setAnswersAndScore } = useUser();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);

    setTimeout(() => {
      const newAnswers = [...answers, answerIndex];
      setAnswers(newAnswers);

      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
      } else {
        // Calcul du score final
        const jobTitle = state.profile?.job ?? "";
        const profile = findProfile(jobTitle);
        const score = calculateRiskScore(profile.baseRisk, newAnswers);
        setAnswersAndScore(newAnswers, score);
        navigate("/dashboard");
      }
    }, 300);
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Progress Bar */}
      <div className="w-full h-2 bg-gray-200">
        <motion.div
          className="h-full bg-[#3B82F6]"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      <div className="max-w-3xl mx-auto px-4 py-16">
        <div className="text-center mb-4 text-sm text-gray-500">
          Question {currentQuestion + 1} sur {questions.length}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <h2 className="text-3xl text-center mb-12 text-gray-900">
              {questions[currentQuestion].question}
            </h2>

            <div className="grid gap-4">
              {questions[currentQuestion].answers.map((answer, index) => (
                <motion.button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`p-6 bg-white rounded-xl border-2 transition-all text-left ${
                    selectedAnswer === index
                      ? "border-[#3B82F6] bg-[#3B82F6]/5"
                      : "border-gray-200 hover:border-[#3B82F6]/50"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${
                        selectedAnswer === index
                          ? "border-[#3B82F6] bg-[#3B82F6]"
                          : "border-gray-300"
                      }`}
                    >
                      {selectedAnswer === index && (
                        <div className="w-2 h-2 bg-white rounded-full" />
                      )}
                    </div>
                    <span className="text-lg">{answer}</span>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
