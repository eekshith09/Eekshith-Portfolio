import { useState } from "react";
import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface ProjectCardProps {
  id: string;
  title: string;
  category?: string;
  tech: string[];
  description: string;
  github?: string;
  deployment?: string;
  linkedin?: string;
}

export default function ProjectCard({
  id,
  title,
  tech,
  description,
}: ProjectCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const navigate = useNavigate();

  return (
    <div
      className="relative w-full h-64 perspective-1000 cursor-pointer"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={() => navigate(`/projects/${id}`)}
    >
      <motion.div
        className="relative w-full h-full transition-all duration-500 transform-style-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
      >
        {/* Front Side */}
        <div className="absolute inset-0 w-full h-full backface-hidden bg-white shadow-xl doodle-border p-6 flex flex-col justify-center items-center text-center">
          <h3 className="text-2xl font-display mb-4 text-clay">
            {title}
          </h3>

          <div className="flex flex-wrap gap-2 justify-center">
            {tech.slice(0, 3).map((t) => (
              <span
                key={t}
                className="px-2 py-1 bg-sage/20 text-sage text-xs font-mono rounded-full"
              >
                {t}
              </span>
            ))}

            {tech.length > 3 && (
              <span className="text-xs text-sage font-mono">
                +{tech.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Back Side */}
        <div className="absolute inset-0 w-full h-full backface-hidden bg-clay shadow-xl doodle-border p-6 flex flex-col justify-between items-center text-center rotate-y-180">
          <div>
            <h3 className="text-xl font-display mb-3 text-white">
              {title}
            </h3>

            <p className="text-sm text-white/90 line-clamp-4">
              {description}
            </p>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/projects/${id}`);
            }}
            className="flex items-center gap-2 px-5 py-3 bg-white text-clay font-display font-bold rounded-xl hover:scale-105 transition-transform"
          >
            <ExternalLink size={18} />
            View Project
          </button>
        </div>
      </motion.div>
    </div>
  );
}