import { useNavigate } from "react-router";
import { Upload, FileText, TrendingUp, BarChart3, Users, Target } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";

export function Landing() {
  const navigate = useNavigate();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    // Create animated network graph background
    const nodes: { x: number; y: number; vx: number; vy: number }[] = [];
    for (let i = 0; i < 50; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
      });
    }

    function animate() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw nodes
      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1;

        // Draw connections
        nodes.forEach((otherNode) => {
          const dx = node.x - otherNode.x;
          const dy = node.y - otherNode.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) {
            ctx.strokeStyle = `rgba(59, 130, 246, ${0.15 * (1 - distance / 150)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(otherNode.x, otherNode.y);
            ctx.stroke();
          }
        });

        // Draw node
        ctx.fillStyle = "rgba(59, 130, 246, 0.4)";
        ctx.beginPath();
        ctx.arc(node.x, node.y, 3, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(animate);
    }

    animate();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-[#0F172A] text-white overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full opacity-30"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="mb-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl mb-4">
                Votre carrière face à l'IA :<br />
                anticipez, adaptez, évoluez.
              </h1>
              <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto">
                Analysez votre profil en 2 minutes.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
              <button
                onClick={() => navigate("/upload")}
                className="px-8 h-[44px] bg-[#3B82F6] text-white rounded-lg hover:bg-[#2563EB] transition-colors flex items-center gap-2"
              >
                <Upload className="w-5 h-5" />
                Importer mon CV
              </button>
              <button
                onClick={() => navigate("/upload?mode=manual")}
                className="px-8 h-[44px] border-2 border-white text-white rounded-lg hover:bg-white/10 transition-colors"
              >
                Créer mon profil
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white rounded-xl p-8 shadow-sm border border-gray-100"
          >
            <div className="w-12 h-12 bg-[#3B82F6]/10 rounded-lg flex items-center justify-center mb-4">
              <FileText className="w-6 h-6 text-[#3B82F6]" />
            </div>
            <h3 className="text-xl mb-2">Analyse IA de votre CV</h3>
            <p className="text-gray-600">
              Notre intelligence artificielle extrait et analyse vos compétences pour évaluer
              leur résilience face à l'automatisation.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-xl p-8 shadow-sm border border-gray-100"
          >
            <div className="w-12 h-12 bg-[#F59E0B]/10 rounded-lg flex items-center justify-center mb-4">
              <BarChart3 className="w-6 h-6 text-[#F59E0B]" />
            </div>
            <h3 className="text-xl mb-2">Score de risque personnalisé</h3>
            <p className="text-gray-600">
              Obtenez une évaluation claire et précise du niveau d'automatisation de votre
              métier dans les 5 à 10 prochaines années.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white rounded-xl p-8 shadow-sm border border-gray-100"
          >
            <div className="w-12 h-12 bg-[#10B981]/10 rounded-lg flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-[#10B981]" />
            </div>
            <h3 className="text-xl mb-2">Passerelles de reconversion</h3>
            <p className="text-gray-600">
              Découvrez les métiers d'avenir compatibles avec votre profil et les formations
              pour y accéder rapidement.
            </p>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 bg-[#0F172A] rounded-2xl p-8 sm:p-12"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center text-white">
            <div>
              <div className="text-4xl sm:text-5xl mb-2 text-[#3B82F6]">12,000+</div>
              <p className="text-gray-300">Profils analysés</p>
            </div>
            <div>
              <div className="text-4xl sm:text-5xl mb-2 text-[#10B981]">850+</div>
              <p className="text-gray-300">Métiers référencés</p>
            </div>
            <div>
              <div className="text-4xl sm:text-5xl mb-2 text-[#F59E0B]">94%</div>
              <p className="text-gray-300">Taux de satisfaction</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
