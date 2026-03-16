import { useState } from "react";
import { useNavigate } from "react-router";
import { Navbar } from "../components/Navbar";
import { RiskGauge } from "../components/RiskGauge";
import { SkillTree } from "../components/SkillTree";
import { User, TrendingUp, Target, Briefcase, Trash2 } from "lucide-react";
import { useUser } from "../context/UserContext";
import { findProfile } from "../../data/jobProfiles";

export function Dashboard() {
  const { state, clearData } = useUser();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"skills" | "tasks">("skills");

  const profile = findProfile(state.profile?.job ?? "");
  const riskScore = state.riskScore ?? profile.baseRisk;
  const userName = state.profile?.name || "Utilisateur";
  const jobTitle = state.profile?.job || profile.label;

  const getRiskColor = (risk: string) => {
    if (risk === "low") return "bg-[#10B981] text-white";
    if (risk === "medium") return "bg-[#F59E0B] text-white";
    return "bg-[#EF4444] text-white";
  };

  // Compte les tâches automatisables pour les stats
  const automatedTasks = profile.tasks.filter((t) => t.risk !== "low").length;
  const totalTasks = profile.tasks.length;

  const handleClearData = () => {
    clearData();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="flex flex-col lg:flex-row">
        {/* Sidebar */}
        <div className="lg:w-[30%] bg-white border-b lg:border-r border-gray-200 p-6 lg:min-h-[calc(100vh-64px)]">
          <div className="flex flex-col items-center mb-6">
            <div className="w-20 h-20 rounded-full bg-[#3B82F6] flex items-center justify-center mb-3">
              <User className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-xl">{userName}</h3>
            <p className="text-gray-600">{jobTitle}</p>
          </div>

          <RiskGauge riskPercent={riskScore} />

          <div className="mt-8 space-y-4">
            <div className="bg-gray-50 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#3B82F6]/10 rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-[#3B82F6]" />
                </div>
                <div>
                  <div className="text-2xl text-[#3B82F6]">{automatedTasks}/{totalTasks}</div>
                  <div className="text-sm text-gray-600">Tâches automatisables</div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#10B981]/10 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-[#10B981]" />
                </div>
                <div>
                  <div className="text-2xl text-[#10B981]">{profile.transferableSkillsCount}</div>
                  <div className="text-sm text-gray-600">Compétences transférables</div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#F59E0B]/10 rounded-lg flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-[#F59E0B]" />
                </div>
                <div>
                  <div className="text-2xl text-[#F59E0B]">{profile.accessibleJobsCount}</div>
                  <div className="text-sm text-gray-600">Métiers accessibles</div>
                </div>
              </div>
            </div>
          </div>

          {/* Supprimer les données */}
          <button
            onClick={handleClearData}
            className="mt-8 w-full flex items-center justify-center gap-2 text-sm text-gray-400 hover:text-red-500 transition-colors py-2"
          >
            <Trash2 className="w-4 h-4" />
            Supprimer mes données
          </button>
        </div>

        {/* Main Content */}
        <div className="lg:w-[70%] p-6">
          {/* Tabs */}
          <div className="flex gap-4 mb-6 border-b border-gray-200">
            <button
              onClick={() => setActiveTab("skills")}
              className={`px-4 py-3 border-b-2 transition-colors ${
                activeTab === "skills"
                  ? "border-[#3B82F6] text-[#3B82F6]"
                  : "border-transparent text-gray-600 hover:text-[#3B82F6]"
              }`}
            >
              Arbre de compétences
            </button>
            <button
              onClick={() => setActiveTab("tasks")}
              className={`px-4 py-3 border-b-2 transition-colors ${
                activeTab === "tasks"
                  ? "border-[#3B82F6] text-[#3B82F6]"
                  : "border-transparent text-gray-600 hover:text-[#3B82F6]"
              }`}
            >
              Analyse des tâches
            </button>
          </div>

          {activeTab === "skills" ? (
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-xl mb-4">Cartographie de vos compétences</h3>
              <p className="text-gray-600 mb-6">
                Explorez vos compétences et leur résilience face à l'automatisation. Survolez les nœuds pour plus d'informations.
              </p>
              <SkillTree jobLabel={jobTitle} skills={profile.skills} />
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm text-gray-700">Tâche</th>
                      <th className="px-6 py-4 text-left text-sm text-gray-700">Part du temps</th>
                      <th className="px-6 py-4 text-left text-sm text-gray-700">Risque IA</th>
                      <th className="px-6 py-4 text-left text-sm text-gray-700">Statut</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {profile.tasks.map((task, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-6 py-4">{task.name}</td>
                        <td className="px-6 py-4">{task.time}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm ${getRiskColor(task.risk)}`}>
                            {task.risk === "low" && "Faible"}
                            {task.risk === "medium" && "Moyen"}
                            {task.risk === "high" && "Élevé"}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-gray-600">{task.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
