"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}

export function MagneticButton({ 
  children, 
  className = "", 
  onClick, 
  disabled = false,
  type = "button"
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || disabled) return;
    
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    
    // Calculate distance from the exact center of the button
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    
    // Multiplier determines magnetic strength (0.3 is optimal for heavy corporate feel)
    setPosition({ x: middleX * 0.3, y: middleY * 0.3 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  const { x, y } = position;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x, y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className="relative inline-block w-full md:w-auto" // Ensures it behaves well on mobile grids
    >
      <button 
        type={type}
        className={className} 
        onClick={onClick}
        disabled={disabled}
      >
        <motion.div
          animate={{ x: x * 0.4, y: y * 0.4 }} // The text moves slightly more (parallax)
          transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
          className="w-full h-full flex items-center justify-center gap-3"
        >
          {children}
        </motion.div>
      </button>
    </motion.div>
  );
}