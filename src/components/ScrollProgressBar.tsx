import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 32,
    restDelta: 0.001,
  });

  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      setDisplayValue(Math.round(latest * 100));
    });
  }, [scrollYProgress]);

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[100] h-[2px] bg-transparent pointer-events-none"
      role="progressbar"
      aria-label="Reading scroll progress"
      aria-valuenow={displayValue}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <motion.div
        className="h-full bg-gradient-to-r from-[#1E293B] via-[#2B4C7E] to-[#0F766E] origin-left"
        style={{ scaleX }}
      />
    </div>
  );
};
