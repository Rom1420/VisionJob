import { useEffect, useState } from "react";
import { motion } from "motion/react";

interface RiskGaugeProps {
  riskPercent: number;
}

export function RiskGauge({ riskPercent }: RiskGaugeProps) {
  const [animatedPercent, setAnimatedPercent] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedPercent(riskPercent);
    }, 300);
    return () => clearTimeout(timer);
  }, [riskPercent]);

  const getColor = (percent: number) => {
    if (percent < 35) return "#10B981"; // green
    if (percent < 65) return "#F59E0B"; // amber
    return "#EF4444"; // red
  };

  const getRiskLabel = (percent: number) => {
    if (percent < 35) return "Risque faible";
    if (percent < 65) return "Risque modéré";
    return "Risque élevé";
  };

  const color = getColor(riskPercent);
  const circumference = 2 * Math.PI * 70;
  const offset = circumference - (animatedPercent / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-48 h-48">
        <svg className="transform -rotate-90" width="192" height="192">
          {/* Background circle */}
          <circle
            cx="96"
            cy="96"
            r="70"
            stroke="#E5E7EB"
            strokeWidth="16"
            fill="none"
          />
          {/* Animated progress circle */}
          <motion.circle
            cx="96"
            cy="96"
            r="70"
            stroke={color}
            strokeWidth="16"
            fill="none"
            strokeLinecap="round"
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            style={{
              strokeDasharray: circumference,
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="text-4xl"
            style={{ color }}
          >
            {animatedPercent}%
          </motion.div>
          <div className="text-sm text-gray-600 mt-1">{getRiskLabel(riskPercent)}</div>
        </div>
      </div>
    </div>
  );
}
