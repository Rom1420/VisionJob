import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { Upload, FileText, Loader2, ShieldCheck, CheckSquare, Square } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Navbar } from "../components/Navbar";
import { useUser } from "../context/UserContext";
import { findProfile } from "../../data/jobProfiles";

export function CVUpload() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isManualMode = searchParams.get("mode") === "manual";
  const { setProfile } = useUser();

  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [consentGiven, setConsentGiven] = useState(false);
  const [showConsentError, setShowConsentError] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    job: "",
    sector: "",
    experience: 5,
    education: "bachelor",
  });
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedTasks, setSelectedTasks] = useState<string[]>([]);
  const [showCVSection, setShowCVSection] = useState(false);

  const matchedProfile = formData.job.trim() ? findProfile(formData.job) : null;

  useEffect(() => {
    if (matchedProfile) {
      setSelectedSkills(matchedProfile.skills.map((s) => s.id));
      setSelectedTasks(matchedProfile.tasks.map((t) => t.name));
    } else {
      setSelectedSkills([]);
      setSelectedTasks([]);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData.job]);

  const loadingSteps = [
    "Analyse du profil...",
    "Identification des compétences...",
    "Préparation de l'évaluation...",
  ];

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && (file.type === "application/pdf" || file.name.endsWith(".docx"))) {
      if (!consentGiven) { setShowConsentError(true); return; }
      processUpload();
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!consentGiven) { setShowConsentError(true); return; }
      processUpload();
    }
  };

  const processUpload = () => {
    setProfile({
      name: formData.name || "Utilisateur",
      job: formData.job || "Professionnel",
      sector: formData.sector,
      experience: formData.experience,
      education: formData.education,
      consentGiven: true,
      selectedSkills,
      selectedTasks,
    });

    setIsLoading(true);
    setLoadingStep(0);

    const stepInterval = setInterval(() => {
      setLoadingStep((prev) => {
        if (prev >= 2) {
          clearInterval(stepInterval);
          setTimeout(() => navigate("/questionnaire"), 500);
          return prev;
        }
        return prev + 1;
      });
    }, 1200);
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consentGiven) { setShowConsentError(true); return; }
    processUpload();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 py-12">
        {/* Step Indicator */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-[#3B82F6] text-white flex items-center justify-center">1</div>
            <div className="w-16 h-0.5 bg-gray-300"></div>
          </div>
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center">2</div>
            <div className="w-16 h-0.5 bg-gray-300"></div>
          </div>
          <div className="w-8 h-8 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center">3</div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-sm p-8"
        >
          {isLoading ? (
            <div className="py-12 text-center">
              <Loader2 className="w-12 h-12 text-[#3B82F6] animate-spin mx-auto mb-4" />
              <p className="text-lg text-gray-700">{loadingSteps[loadingStep]}</p>
            </div>
          ) : (
            <>
              {/* RGPD Notice */}
              <div className="flex items-start gap-3 bg-blue-50 border border-blue-100 rounded-xl p-4 mb-8">
                <ShieldCheck className="w-5 h-5 text-[#3B82F6] flex-shrink-0 mt-0.5" />
                <div className="text-sm text-gray-700">
                  <span className="font-medium text-[#3B82F6]">Protection de vos données</span>
                  <p className="mt-1">Aucune donnée n'est envoyée à un serveur. Tout est traité localement dans votre navigateur et effacé à la fermeture de l'onglet, conformément au RGPD. Nous ne collectons ni ne stockons aucune information personnelle.</p>
                </div>
              </div>

              <h2 className="text-2xl mb-2 text-center">Votre profil</h2>
              <p className="text-gray-600 text-center mb-8">Importez votre CV ou renseignez votre profil manuellement</p>

              {/* Drag and Drop Zone */}
              <AnimatePresence initial={false}>
                {(!isManualMode || showCVSection) && (
                  <motion.div
                    key="cv-section"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      className={`border-2 border-dashed rounded-xl p-12 text-center transition-colors ${
                        isDragging ? "border-[#3B82F6] bg-[#3B82F6]/5" : "border-gray-300 hover:border-[#3B82F6]"
                      }`}
                    >
                      <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-lg mb-2">Glissez votre CV ici</p>
                      <p className="text-sm text-gray-500 mb-4">Formats acceptés : PDF, DOCX</p>
                      <label className="px-6 h-[44px] bg-[#3B82F6] text-white rounded-lg hover:bg-[#2563EB] transition-colors inline-flex items-center cursor-pointer">
                        <FileText className="w-5 h-5 mr-2" />
                        Choisir un fichier
                        <input type="file" accept=".pdf,.docx" onChange={handleFileInput} className="hidden" />
                      </label>
                    </div>

                    <div className="flex items-center gap-4 my-8">
                      <div className="flex-1 h-px bg-gray-300"></div>
                      <span className="text-gray-500">ou</span>
                      <div className="flex-1 h-px bg-gray-300"></div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {isManualMode && !showCVSection && (
                <div className="mb-8">
                  <button
                    type="button"
                    onClick={() => setShowCVSection(true)}
                    className="w-full h-[44px] border-2 border-dashed border-gray-300 text-gray-500 rounded-xl hover:border-[#3B82F6] hover:text-[#3B82F6] transition-colors flex items-center justify-center gap-2"
                  >
                    <Upload className="w-4 h-4" />
                    Importer mon CV
                  </button>
                </div>
              )}

              {/* Manual Form */}
              <form onSubmit={handleManualSubmit} className="space-y-6">
                <div>
                  <label className="block mb-2 text-gray-700">Prénom (optionnel)</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Ex: Sophie"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
                  />
                </div>

                <div>
                  <label className="block mb-2 text-gray-700">Poste actuel</label>
                  <input
                    type="text"
                    value={formData.job}
                    onChange={(e) => setFormData({ ...formData, job: e.target.value })}
                    placeholder="Ex: Développeur Full Stack, Comptable, Infirmier..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
                    required
                  />
                </div>

                {/* Skills & Tasks selection — only visible when a job is entered */}
                <AnimatePresence>
                  {matchedProfile && (
                    <motion.div
                      key="skills-tasks"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="border border-blue-100 rounded-xl bg-blue-50/40 p-5 space-y-5">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-medium text-[#3B82F6] bg-blue-100 px-2 py-0.5 rounded-full">
                            {matchedProfile.label}
                          </span>
                          <p className="text-sm text-gray-500">
                            Sélectionnez vos compétences et tâches réelles
                          </p>
                        </div>

                        {/* Skills */}
                        <div>
                          <p className="text-sm font-medium text-gray-700 mb-3">
                            Compétences
                            <span className="ml-2 text-xs text-gray-400 font-normal">
                              {selectedSkills.length}/{matchedProfile.skills.length} sélectionnées
                            </span>
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {matchedProfile.skills.map((skill) => {
                              const isSelected = selectedSkills.includes(skill.id);
                              const riskColor =
                                skill.risk === "low"
                                  ? "border-green-300 text-green-700 bg-green-50"
                                  : skill.risk === "medium"
                                  ? "border-orange-300 text-orange-700 bg-orange-50"
                                  : skill.risk === "high"
                                  ? "border-red-300 text-red-700 bg-red-50"
                                  : "border-purple-300 text-purple-700 bg-purple-50";
                              const selectedColor =
                                skill.risk === "low"
                                  ? "border-green-500 bg-green-100 text-green-800"
                                  : skill.risk === "medium"
                                  ? "border-orange-500 bg-orange-100 text-orange-800"
                                  : skill.risk === "high"
                                  ? "border-red-500 bg-red-100 text-red-800"
                                  : "border-purple-500 bg-purple-100 text-purple-800";
                              return (
                                <button
                                  key={skill.id}
                                  type="button"
                                  onClick={() =>
                                    setSelectedSkills((prev) =>
                                      isSelected
                                        ? prev.filter((id) => id !== skill.id)
                                        : [...prev, skill.id]
                                    )
                                  }
                                  className={`px-3 py-1.5 rounded-full border text-sm font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                                    isSelected ? selectedColor : `${riskColor} opacity-60`
                                  }`}
                                >
                                  {isSelected ? (
                                    <CheckSquare className="w-3.5 h-3.5" />
                                  ) : (
                                    <Square className="w-3.5 h-3.5" />
                                  )}
                                  {skill.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Tasks */}
                        <div>
                          <p className="text-sm font-medium text-gray-700 mb-3">
                            Tâches
                            <span className="ml-2 text-xs text-gray-400 font-normal">
                              {selectedTasks.length}/{matchedProfile.tasks.length} sélectionnées
                            </span>
                          </p>
                          <div className="space-y-2">
                            {matchedProfile.tasks.map((task) => {
                              const isSelected = selectedTasks.includes(task.name);
                              const riskBadge =
                                task.risk === "low"
                                  ? "bg-green-100 text-green-700"
                                  : task.risk === "medium"
                                  ? "bg-orange-100 text-orange-700"
                                  : "bg-red-100 text-red-700";
                              return (
                                <button
                                  key={task.name}
                                  type="button"
                                  onClick={() =>
                                    setSelectedTasks((prev) =>
                                      isSelected
                                        ? prev.filter((n) => n !== task.name)
                                        : [...prev, task.name]
                                    )
                                  }
                                  className={`w-full flex items-center justify-between px-4 py-2.5 rounded-lg border text-sm transition-all cursor-pointer ${
                                    isSelected
                                      ? "border-[#3B82F6] bg-white text-gray-800"
                                      : "border-gray-200 bg-white/50 text-gray-400"
                                  }`}
                                >
                                  <div className="flex items-center gap-2">
                                    {isSelected ? (
                                      <CheckSquare className="w-4 h-4 text-[#3B82F6] flex-shrink-0" />
                                    ) : (
                                      <Square className="w-4 h-4 text-gray-300 flex-shrink-0" />
                                    )}
                                    <span>{task.name}</span>
                                  </div>
                                  <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                                    <span className="text-xs text-gray-400">{task.time}</span>
                                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${riskBadge}`}>
                                      {task.status}
                                    </span>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div>
                  <label className="block mb-2 text-gray-700">Secteur d'activité</label>
                  <select
                    value={formData.sector}
                    onChange={(e) => setFormData({ ...formData, sector: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
                    required
                  >
                    <option value="">Sélectionnez un secteur</option>
                    <option value="tech">Technologies de l'information</option>
                    <option value="finance">Finance & Assurance</option>
                    <option value="health">Santé</option>
                    <option value="education">Éducation</option>
                    <option value="commerce">Commerce & Vente</option>
                    <option value="industry">Industrie</option>
                    <option value="services">Services</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-2 text-gray-700">
                    Années d'expérience : {formData.experience}
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="30"
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: parseInt(e.target.value) })}
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block mb-3 text-gray-700">Niveau d'études</label>
                  <div className="space-y-2">
                    {[
                      { value: "high-school", label: "Baccalauréat" },
                      { value: "bachelor", label: "Licence / Bachelor" },
                      { value: "master", label: "Master / Ingénieur" },
                      { value: "phd", label: "Doctorat" },
                    ].map((option) => (
                      <label key={option.value} className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="radio"
                          name="education"
                          value={option.value}
                          checked={formData.education === option.value}
                          onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                          className="w-4 h-4 text-[#3B82F6]"
                        />
                        <span>{option.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Consent */}
                <div className="border border-gray-200 rounded-xl p-4">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consentGiven}
                      onChange={(e) => {
                        setConsentGiven(e.target.checked);
                        if (e.target.checked) setShowConsentError(false);
                      }}
                      className="w-4 h-4 mt-1 text-[#3B82F6] flex-shrink-0"
                    />
                    <span className="text-sm text-gray-700">
                      Je comprends que mes informations sont traitées localement dans mon navigateur uniquement, ne sont pas transmises à des tiers, et seront supprimées à la fermeture de l'onglet.
                    </span>
                  </label>
                  <AnimatePresence>
                    {showConsentError && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="text-sm text-red-500 mt-2 ml-7"
                      >
                        Veuillez accepter les conditions pour continuer.
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <button
                  type="submit"
                  className="w-full h-[44px] bg-[#3B82F6] text-white rounded-lg hover:bg-[#2563EB] transition-colors"
                >
                  Continuer
                </button>
              </form>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}
