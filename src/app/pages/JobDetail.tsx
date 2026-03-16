import { useParams, useNavigate } from "react-router";
import { ArrowLeft, CheckCircle, Clock, ExternalLink, TrendingUp, Zap, BookOpen } from "lucide-react";
import { Navbar } from "../components/Navbar";
import { useUser } from "../context/UserContext";
import { findProfile } from "../../data/jobProfiles";
import { getFormationsForJob } from "../../data/formations";

export function JobDetail() {
  const { jobId } = useParams<{ jobId: string }>();
  const navigate = useNavigate();
  const { state } = useUser();

  const userProfile = findProfile(state.profile?.job ?? "");
  const job = userProfile.recommendations.find((r) => r.id === Number(jobId));

  if (!job) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex flex-col items-center justify-center py-32 text-gray-500">
          <p className="text-lg mb-4">Métier introuvable.</p>
          <button onClick={() => navigate("/recommendations")} className="text-[#3B82F6] underline">
            Retour aux recommandations
          </button>
        </div>
      </div>
    );
  }

  const formations = getFormationsForJob(job.title);

  // Compétences actuelles "safe" de l'utilisateur
  const userStrongSkills = userProfile.skills.filter(
    (s) => s.risk === "low" || s.risk === "transferable"
  );

  // Tâches actuelles "humain requis" = valeurs transférables
  const valuableTasks = userProfile.tasks.filter((t) => t.risk === "low");

  // Correspondances approximatives : compétences requises du métier cible vs labels utilisateur
  const userSkillLabels = userProfile.skills.map((s) => s.label.toLowerCase());
  const matchedSkills = job.skills.filter((s) =>
    userSkillLabels.some((ul) => ul.includes(s.toLowerCase()) || s.toLowerCase().includes(ul.split(" ")[0]))
  );
  const skillsToLearn = job.skills.filter((s) => !matchedSkills.includes(s));

  const growthLabel = job.growth === "high" ? "Forte croissance" : job.growth === "medium" ? "Croissance modérée" : "Marché stable";
  const growthColor = job.growth === "high" ? "bg-[#10B981]/10 text-[#10B981]" : "bg-[#F59E0B]/10 text-[#F59E0B]";
  const riskColor = job.risk < 20 ? "bg-[#10B981] text-white" : job.risk < 40 ? "bg-[#F59E0B] text-white" : "bg-[#EF4444] text-white";

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back */}
        <button
          onClick={() => navigate("/recommendations")}
          className="flex items-center gap-2 text-gray-600 hover:text-[#3B82F6] transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour aux recommandations
        </button>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* ── Main content ── */}
          <div className="flex-1 space-y-6">
            {/* Header */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <h1 className="text-3xl">{job.title}</h1>
                <div className="flex flex-wrap gap-2">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium whitespace-nowrap ${riskColor}`}>
                    Risque IA : {job.risk}%
                  </span>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium whitespace-nowrap ${growthColor}`}>
                    <TrendingUp className="w-3.5 h-3.5 mr-1" />
                    {growthLabel}
                  </span>
                </div>
              </div>

              <p className="text-gray-600 mb-5">{job.description}</p>

              {/* Compatibility bar */}
              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-600">Compatibilité avec votre profil</span>
                  <span className="text-[#3B82F6] font-medium">{job.compatibility}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-[#3B82F6] h-3 rounded-full transition-all"
                    style={{ width: `${job.compatibility}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Pourquoi ce métier vous correspond */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl mb-5 flex items-center gap-2">
                <Zap className="w-5 h-5 text-[#3B82F6]" />
                Pourquoi ce métier vous correspond
              </h2>

              {/* Compétences atouts */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                  Vos compétences valorisées
                </h3>
                <div className="flex flex-wrap gap-2">
                  {userStrongSkills.map((skill) => (
                    <span
                      key={skill.id}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm border ${
                        skill.risk === "low"
                          ? "border-[#10B981] text-[#10B981] bg-[#10B981]/5"
                          : "border-[#3B82F6] text-[#3B82F6] bg-[#3B82F6]/5"
                      }`}
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                      {skill.label}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tâches transférables */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                  Tâches de votre métier actuel valorisées
                </h3>
                <div className="space-y-2">
                  {valuableTasks.map((task, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 border border-gray-100">
                      <div className="w-2 h-2 rounded-full bg-[#10B981] flex-shrink-0" />
                      <div className="flex-1">
                        <span className="text-sm text-gray-800">{task.name}</span>
                        <span className="ml-2 text-xs text-gray-400">{task.time} de votre temps</span>
                      </div>
                      <span className="text-xs text-[#10B981] bg-[#10B981]/10 px-2 py-0.5 rounded-full whitespace-nowrap">
                        Transférable
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Compétences requises du métier cible */}
              <div className="border-t border-gray-100 pt-5">
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                  Compétences clés de ce métier
                </h3>
                <div className="flex flex-wrap gap-3">
                  {job.skills.map((skill, i) => {
                    const isMatch = matchedSkills.includes(skill);
                    return (
                      <div
                        key={i}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm border ${
                          isMatch
                            ? "border-[#10B981] bg-[#10B981]/5 text-[#10B981]"
                            : "border-gray-200 bg-white text-gray-600"
                        }`}
                      >
                        {isMatch ? (
                          <CheckCircle className="w-4 h-4 flex-shrink-0" />
                        ) : (
                          <BookOpen className="w-4 h-4 flex-shrink-0 text-gray-400" />
                        )}
                        <span>{skill}</span>
                        {isMatch ? (
                          <span className="text-xs text-[#10B981]/70">Vous l'avez</span>
                        ) : (
                          <span className="text-xs text-gray-400">À acquérir</span>
                        )}
                      </div>
                    );
                  })}
                </div>

                {skillsToLearn.length > 0 && (
                  <p className="mt-4 text-sm text-gray-500">
                    <span className="font-medium text-gray-700">{skillsToLearn.length} compétence{skillsToLearn.length > 1 ? "s" : ""} à développer</span> — les formations ci-contre vous aideront à les acquérir.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* ── Formations sidebar ── */}
          <div className="lg:w-[380px] xl:w-[420px] flex-shrink-0">
            <div className="lg:sticky lg:top-6 space-y-4">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-5 border-b border-gray-100">
                  <h2 className="text-lg font-semibold">Formations recommandées</h2>
                  <p className="text-sm text-gray-500 mt-0.5">Pour devenir {job.title}</p>
                </div>

                <div className="p-4 space-y-3 max-h-[600px] overflow-y-auto">
                  {formations.length === 0 ? (
                    <p className="text-sm text-gray-500 text-center py-6">
                      Aucune formation spécifique trouvée pour ce métier.
                    </p>
                  ) : (
                    formations.map((formation) => (
                      <div
                        key={formation.id}
                        className="border border-gray-200 rounded-xl p-4 hover:border-[#3B82F6] transition-colors"
                      >
                        <div className="flex items-start gap-3 mb-3">
                          <div className="w-10 h-10 bg-[#3B82F6] text-white rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold">
                            {formation.platformLogo}
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs text-gray-500">{formation.platform}</div>
                            <h3 className="text-sm font-medium leading-snug">{formation.title}</h3>
                          </div>
                        </div>

                        <p className="text-xs text-gray-500 mb-3">{formation.description}</p>

                        <div className="flex items-center gap-3 mb-3 text-xs">
                          <div className="flex items-center gap-1 text-gray-500">
                            <Clock className="w-3.5 h-3.5" />
                            {formation.duration}
                          </div>
                          {formation.cpfEligible && (
                            <div className="flex items-center gap-1 text-[#10B981]">
                              <CheckCircle className="w-3.5 h-3.5" />
                              Éligible CPF
                            </div>
                          )}
                        </div>

                        <button className="w-full h-9 bg-[#3B82F6] text-white rounded-lg hover:bg-[#2563EB] transition-colors flex items-center justify-center gap-1.5 text-sm">
                          Voir la formation
                          <ExternalLink className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))
                  )}
                </div>

                <div className="p-4 bg-gray-50 border-t border-gray-100">
                  <p className="text-xs text-gray-500 mb-3">Besoin d'aide pour choisir votre formation ?</p>
                  <button className="w-full h-9 border border-[#3B82F6] text-[#3B82F6] rounded-lg hover:bg-[#3B82F6]/5 transition-colors text-sm">
                    Contacter un conseiller
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
