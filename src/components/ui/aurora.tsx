"use client";

import { motion } from "framer-motion";

export default function Aurora({ speed = 0.5 }: { speed?: number }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Rose Gold sweeping wave */}
      <motion.div
        animate={{
          transform: [
            "translate(0%, 0%) rotate(0deg) scale(1)",
            "translate(-5%, 5%) rotate(5deg) scale(1.1)",
            "translate(0%, 0%) rotate(0deg) scale(1)",
          ],
        }}
        transition={{ duration: 15 / speed, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-50%] left-[-20%] w-[140vw] h-[140vh] rounded-[100%] bg-gradient-to-br from-[#B76E79]/20 via-transparent to-transparent blur-[120px] mix-blend-screen"
      />
      
      {/* Royal Blue deep wave */}
      <motion.div
        animate={{
          transform: [
            "translate(0%, 0%) rotate(0deg) scale(1)",
            "translate(5%, -5%) rotate(-5deg) scale(1.1)",
            "translate(0%, 0%) rotate(0deg) scale(1)",
          ],
        }}
        transition={{ duration: 20 / speed, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-50%] right-[-20%] w-[140vw] h-[140vh] rounded-[100%] bg-gradient-to-tl from-[#002366]/20 via-transparent to-transparent blur-[120px] mix-blend-screen"
      />

      {/* Burning Gold subtle core */}
      <motion.div
        animate={{
          transform: [
            "translate(0%, 0%) scale(1)",
            "translate(-2%, 2%) scale(1.05)",
            "translate(0%, 0%) scale(1)",
          ],
        }}
        transition={{ duration: 12 / speed, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[30%] left-[30%] w-[40vw] h-[40vh] rounded-full bg-[#FFDF00]/5 blur-[150px] mix-blend-screen"
      />
    </div>
  );
}