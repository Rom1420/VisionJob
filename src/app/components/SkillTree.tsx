import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import type { SkillDef } from "../../data/jobProfiles";

interface Node {
  id: string;
  label: string;
  x: number;
  y: number;
  type: "job" | "skill";
  risk?: "low" | "medium" | "high" | "transferable";
}

function buildNodes(jobLabel: string, skills: SkillDef[]): { nodes: Node[]; connections: string[][] } {
  const cx = 400;
  const cy = 250;
  const radius = 170;

  const jobNode: Node = { id: "job", label: jobLabel, x: cx, y: cy, type: "job" };
  const skillNodes: Node[] = skills.map((skill, i) => {
    const angle = (i / skills.length) * Math.PI * 2 - Math.PI / 2;
    return {
      id: skill.id,
      label: skill.label,
      x: Math.round(cx + Math.cos(angle) * radius),
      y: Math.round(cy + Math.sin(angle) * radius),
      type: "skill",
      risk: skill.risk,
    };
  });

  const connections = skills.map((skill) => ["job", skill.id]);
  return { nodes: [jobNode, ...skillNodes], connections };
}

interface SkillTreeProps {
  jobLabel?: string;
  skills?: SkillDef[];
}

const defaultSkills: SkillDef[] = [
  { id: "js", label: "JavaScript", risk: "transferable" },
  { id: "react", label: "React", risk: "transferable" },
  { id: "node", label: "Node.js", risk: "transferable" },
  { id: "sql", label: "SQL", risk: "transferable" },
  { id: "api", label: "API Design", risk: "low" },
  { id: "ui", label: "UI/UX", risk: "low" },
  { id: "problem", label: "Résolution de problèmes", risk: "low" },
  { id: "debug", label: "Debugging", risk: "medium" },
  { id: "test", label: "Tests unitaires", risk: "high" },
];

export function SkillTree({ jobLabel = "Développeur Full Stack", skills = defaultSkills }: SkillTreeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hoveredNode, setHoveredNode] = useState<Node | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const { nodes, connections } = buildNodes(jobLabel, skills);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const logicalWidth = 800;
    const logicalHeight = 500;

    canvas.width = logicalWidth * dpr;
    canvas.height = logicalHeight * dpr;
    canvas.style.width = `${logicalWidth}px`;
    canvas.style.height = `${logicalHeight}px`;

    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, logicalWidth, logicalHeight);

    // Draw connections
    ctx.strokeStyle = "#CBD5E1";
    ctx.lineWidth = 2;
    connections.forEach(([from, to]) => {
      const fromNode = nodes.find((n) => n.id === from);
      const toNode = nodes.find((n) => n.id === to);
      if (fromNode && toNode) {
        ctx.beginPath();
        ctx.moveTo(fromNode.x, fromNode.y);
        ctx.lineTo(toNode.x, toNode.y);
        ctx.stroke();
      }
    });

    // Draw nodes
    nodes.forEach((node) => {
      let color = "#3B82F6";
      if (node.type === "skill") {
        if (node.risk === "low") color = "#10B981";
        else if (node.risk === "medium") color = "#F59E0B";
        else if (node.risk === "high") color = "#EF4444";
        else color = "#3B82F6";
      }

      ctx.beginPath();
      ctx.arc(node.x, node.y, node.type === "job" ? 16 : 12, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();

      if (hoveredNode?.id === node.id) {
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.type === "job" ? 20 : 16, 0, Math.PI * 2);
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.globalAlpha = 0.3;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      ctx.fillStyle = "#1F2937";
      ctx.font = node.type === "job" ? "600 14px Inter" : "500 12px Inter";
      ctx.textAlign = "center";
      ctx.fillText(node.label, node.x, node.y + (node.type === "job" ? 35 : 28));
    });
  }, [hoveredNode, nodes, connections]);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;

    setMousePos({ x: e.clientX, y: e.clientY });

    const hovered = nodes.find((node) => {
      const distance = Math.sqrt((x - node.x) ** 2 + (y - node.y) ** 2);
      return distance < (node.type === "job" ? 16 : 12);
    });
    setHoveredNode(hovered || null);
  };

  const getRiskLabel = (risk?: string) => {
    if (risk === "low") return "Compétence d'avenir";
    if (risk === "medium") return "Risque modéré";
    if (risk === "high") return "Risque élevé";
    if (risk === "transferable") return "Compétence transférable";
    return "";
  };

  return (
    <div className="relative">
      <canvas
        ref={canvasRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoveredNode(null)}
        className="bg-gray-50 rounded-lg max-w-full"
      />

      {hoveredNode && hoveredNode.type === "skill" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed z-50 bg-white px-4 py-2 rounded-lg shadow-lg border border-gray-200 pointer-events-none"
          style={{ left: mousePos.x + 10, top: mousePos.y + 10 }}
        >
          <div className="text-sm font-medium">{hoveredNode.label}</div>
          <div className="text-xs text-gray-600">{getRiskLabel(hoveredNode.risk)}</div>
        </motion.div>
      )}

      <div className="mt-4 flex flex-wrap gap-4 justify-center text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#3B82F6]"></div>
          <span>Métier actuel</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#10B981]"></div>
          <span>Compétence d'avenir</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#F59E0B]"></div>
          <span>Risque modéré</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#EF4444]"></div>
          <span>Risque élevé</span>
        </div>
      </div>
    </div>
  );
}
