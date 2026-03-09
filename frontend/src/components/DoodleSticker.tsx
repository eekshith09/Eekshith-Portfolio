import { motion } from "motion/react";
import { ReactNode } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface DoodleStickerProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  delay?: number;
}

export default function DoodleSticker({ children, className, onClick, delay = 0 }: DoodleStickerProps) {
  return (
    <motion.div
      initial={{ scale: 0, rotate: -10 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ 
        type: "spring", 
        stiffness: 260, 
        damping: 20,
        delay 
      }}
      whileHover={{ scale: 1.1, rotate: 5 }}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      className={cn(
        "relative p-4 cursor-pointer bg-white/80 shadow-lg doodle-border animate-float",
        className
      )}
    >
      <div className="relative z-10">{children}</div>
      {/* Hand-drawn scribble background */}
      <svg className="absolute inset-0 -z-10 w-full h-full opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path 
          d="M10,10 Q30,5 50,10 T90,10 Q95,30 90,50 T90,90 Q70,95 50,90 T10,90 Q5,70 10,50 T10,10" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2"
        />
      </svg>
    </motion.div>
  );
}
