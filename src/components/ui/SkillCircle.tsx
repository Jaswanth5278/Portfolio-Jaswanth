import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

interface SkillCircleProps {
  name: string;
  level: number;
  color?: string;
  size?: number;
  delay?: number;
  image?: string;
}

export default function SkillCircle({ 
  name, 
  level, 
  color = 'hsl(28, 45%, 37%)', 
  size = 120,
  delay = 0,
  image
}: SkillCircleProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  const radius = (size - 12) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (level / 100) * circumference;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.05, rotateY: 10 }}
      className="flex flex-col items-center gap-3 cursor-pointer"
    >
      <div className="skill-circle relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90">
          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            className="text-border"
          />
          {/* Progress circle */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={isInView ? { strokeDashoffset } : {}}
            transition={{ duration: 1.5, delay: delay + 0.3, ease: "easeOut" }}
          />
        </svg>
        {/* Center content - Image or percentage */}
        <div className="absolute inset-0 flex items-center justify-center">
          {image ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: delay + 0.5 }}
              className="w-[60%] h-[60%] rounded-full overflow-hidden bg-card flex items-center justify-center p-2"
            >
              <img 
                src={image} 
                alt={name}
                className="w-full h-full object-contain"
              />
            </motion.div>
          ) : (
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: delay + 0.8 }}
              className="text-lg font-bold text-foreground"
            >
              {level}%
            </motion.span>
          )}
        </div>
      </div>
      <span className="text-sm font-medium text-foreground text-center">{name}</span>
    </motion.div>
  );
}
