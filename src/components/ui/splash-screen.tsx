"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import confetti from "canvas-confetti";

interface SplashScreenProps {
  onFinish: () => void;
}

export function SplashScreen({ onFinish }: SplashScreenProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isFading, setIsFading] = useState(false);
  const splashRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check if this is first or second visit
    const visits = parseInt(localStorage.getItem("pgf_visits") || "0", 10);
    const newVisits = visits + 1;
    localStorage.setItem("pgf_visits", newVisits.toString());
    
    const shouldTriggerConfetti = newVisits <= 10;

    // Shimmer animation for 2.5 seconds, then fade out
    const shimmerTimer = setTimeout(() => {
      setIsFading(true);
    }, 2500);

    // After fade out completes, trigger confetti and call onFinish
    const fadeTimer = setTimeout(() => {
      if (shouldTriggerConfetti) {
        triggerConfetti();
      }
      setIsVisible(false);
      onFinish();
    }, 3200); // 2.5s shimmer + 0.7s fade

    return () => {
      clearTimeout(shimmerTimer);
      clearTimeout(fadeTimer);
    };
  }, [onFinish]);

  const triggerConfetti = () => {
    const duration = 2000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

    const randomInRange = (min: number, max: number) =>
      Math.random() * (max - min) + min;

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      
      // Gold and Navy confetti
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ["#D4AF37", "#FFD700", "#F0D060", "#B8860B"],
        shapes: ["square", "circle"],
      });
      
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ["#001133", "#001a44", "#000d2a", "#1a3a5c"],
        shapes: ["square", "circle"],
      });
    }, 250);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          ref={splashRef}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#001133]"
          initial={{ opacity: 1 }}
          animate={{ opacity: isFading ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
        >
          {/* Shimmer glow effect */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Gold glow behind logo */}
            <motion.div
              className="absolute w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full"
              style={{
                background: "radial-gradient(circle, rgba(212,175,55,0.3) 0%, rgba(212,175,55,0.1) 40%, transparent 70%)",
              }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{
                duration: 2.5,
                repeat: 0,
                ease: "easeInOut",
              }}
            />
            
            {/* Secondary shimmer ring */}
            <motion.div
              className="absolute w-[250px] h-[250px] md:w-[400px] md:h-[400px] rounded-full border-2 border-[#D4AF37]/20"
              animate={{
                scale: [0.8, 1.3, 0.8],
                opacity: [0, 0.4, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 2.5,
                repeat: 0,
                ease: "easeInOut",
              }}
            />

            {/* Third shimmer ring */}
            <motion.div
              className="absolute w-[350px] h-[350px] md:w-[550px] md:h-[550px] rounded-full border border-[#D4AF37]/10"
              animate={{
                scale: [0.6, 1.1, 0.6],
                opacity: [0, 0.3, 0],
              }}
              transition={{
                duration: 2.5,
                repeat: 0,
                delay: 0.3,
                ease: "easeInOut",
              }}
            />
          </motion.div>

          {/* Logo container */}
          <motion.div
            className="relative z-10 flex items-center justify-center"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Using picture for better mobile rendering */}
            <div 
              className="relative"
              style={{
                width: 'clamp(192px, 48vw, 336px)',
                height: 'clamp(96px, 24vw, 168px)',
              }}
            >
              <Image
                src="/images/logo-transparent.png"
                alt="PGF Logo"
                fill
                className="object-contain drop-shadow-[0_0_20px_rgba(212,175,55,0.4)] md:drop-shadow-[0_0_30px_rgba(212,175,55,0.5)]"
                priority
                quality={100}
                sizes="(max-width: 768px) 48vw, 336px"
              />
            </div>
          </motion.div>

          {/* Tagline below logo */}
          <motion.div
            className="absolute bottom-[20%] md:bottom-[25%] text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <p className="text-[#D4AF37]/60 text-xs md:text-sm font-light tracking-[0.3em] uppercase">
              Clarity. Structure. Execution.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}