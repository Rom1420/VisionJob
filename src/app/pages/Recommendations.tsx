import { useState } from "react";
import { useNavigate } from "react-router";
import { Navbar } from "../components/Navbar";
import { FormationDrawer } from "../components/FormationDrawer";
import { ArrowRight } from "lucide-react";
import { useUser } from "../context/UserContext";
import { findProfile, type Recommendation } from "../../data/jobProfiles";

export function Recommendations() {
  const navigate = useNavigate();
  const { state } = useUser();
  const profile = findProfile(state.profile?.job ?? "");
  const jobs = profile.recommendations;

  const [activeFilter, setActiveFilter] = useState<"all" | "low-risk" | "high-match" | "growing">("all");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Recommendation | null>(null);

  const filters = [
    { id: "all", label: "Tous" },
    { id: "low-risk", label: "Risque faible" },
    { id: "high-match", label: "Proche de mon profil" },
    { id: "growing", label: "En croissance" },
  ];

  const filteredJobs = jobs.filter((job) => {
    if (activeFilter === "low-risk") return job.risk < 20;
    if (activeFilter === "high-match") return job.compatibility > 75;
    if (activeFilter === "growing") return job.growth === "high";
    return true;
  });

  const handleFindTraining = (job: Recommendation) => {
    setSelectedJob(job);
    setIsDrawerOpen(true);
  };

  const getRiskBadgeColor = (risk: number) => {
    if (risk < 20) return "bg-[#10B981] text-white";
    if (risk < 40) return "bg-[#F59E0B] text-white";
    return "bg-[#EF4444] text-white";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl mb-2">Métiers recommandés pour vous</h1>
          <p className="text-gray-600">
            Découvrez les carrières qui correspondent à votre profil et offrent une résilience face à l'automatisation.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-8">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id as typeof activeFilter)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                activeFilter === filter.id
                  ? "bg-[#3B82F6] text-white"
                  : "bg-white text-gray-700 border border-gray-300 hover:border-[#3B82F6]"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Job Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col"
            >
              <div className="flex items-start justify-between gap-3 mb-4">
                <h3 className="text-xl leading-tight">{job.title}</h3>
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm whitespace-nowrap flex-shrink-0 ${getRiskBadgeColor(job.risk)}`}>
                  Risque {job.risk}%
                </span>
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-600">Compatibilité</span>
                  <span className="text-[#3B82F6]">{job.compatibility}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-[#3B82F6] h-2 rounded-full transition-all"
                    style={{ width: `${job.compatibility}%` }}
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {job.skills.map((skill, index) => (
                  <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>

              <p className="text-sm text-gray-600 mb-4 flex-1">{job.description}</p>

              <div className="flex gap-2 mt-auto">
                <button
                  onClick={() => navigate(`/recommendations/${job.id}`)}
                  className="flex-1 h-[44px] border border-[#3B82F6] text-[#3B82F6] rounded-lg hover:bg-[#3B82F6]/5 transition-colors"
                >
                  En savoir plus
                </button>
                <button
                  onClick={() => handleFindTraining(job)}
                  className="flex-1 h-[44px] bg-[#3B82F6] text-white rounded-lg hover:bg-[#2563EB] transition-colors flex items-center justify-center gap-2"
                >
                  Formation
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <div className="text-center py-16 text-gray-500">
            Aucun métier ne correspond à ce filtre. Essayez un autre filtre.
          </div>
        )}
      </div>

      <FormationDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        jobTitle={selectedJob?.title || ""}
      />
    </div>
  );
}
