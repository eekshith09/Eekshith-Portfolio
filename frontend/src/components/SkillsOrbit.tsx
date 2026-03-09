import { motion } from "motion/react";
import { Brain, Code, Database, Globe, Cpu, Layers, Terminal, Zap } from "lucide-react";

const skills = [
  { icon: <Code size={24} />, label: "Python", color: "text-clay" },
  { icon: <Database size={24} />, label: "SQL", color: "text-sage" },
  { icon: <Globe size={24} />, label: "Web", color: "text-clay" },
  { icon: <Cpu size={24} />, label: "AI", color: "text-sage" },
  { icon: <Layers size={24} />, label: "DL", color: "text-clay" },
  { icon: <Terminal size={24} />, label: "Git", color: "text-sage" },
  { icon: <Zap size={24} />, label: "FastAPI", color: "text-clay" },
];

export default function SkillsOrbit() {
  return (
    <div className="relative w-full h-[400px] flex items-center justify-center">
      {/* Central Brain */}
      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 p-8 bg-white rounded-full shadow-2xl doodle-border text-clay"
      >
        <Brain size={64} />
      </motion.div>

      {/* Orbiting Icons */}
      {skills.map((skill, index) => {
        const angle = (index / skills.length) * Math.PI * 2;
        const radius = 140;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;

        return (
          <motion.div
            key={skill.label}
            className={`absolute flex flex-col items-center justify-center p-3 bg-white rounded-full shadow-lg doodle-border ${skill.color}`}
            initial={{ x: 0, y: 0, opacity: 0 }}
            animate={{ 
              x, 
              y, 
              opacity: 1,
              rotate: [0, 360] 
            }}
            transition={{ 
              x: { type: "spring", stiffness: 100, damping: 10, delay: index * 0.1 },
              y: { type: "spring", stiffness: 100, damping: 10, delay: index * 0.1 },
              rotate: { duration: 20, repeat: Infinity, ease: "linear" }
            }}
            whileHover={{ scale: 1.2, rotate: 0 }}
          >
            {skill.icon}
            <span className="absolute -bottom-6 text-[10px] font-mono font-bold uppercase tracking-widest whitespace-nowrap">
              {skill.label}
            </span>
          </motion.div>
        );
      })}

      {/* Orbit Circles */}
      <div className="absolute w-[280px] h-[280px] border-2 border-dashed border-ink/10 rounded-full" />
      <div className="absolute w-[360px] h-[360px] border border-dashed border-ink/5 rounded-full" />
    </div>
  );
}
