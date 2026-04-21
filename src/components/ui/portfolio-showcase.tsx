"use client";

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface ProjectCard {
  title: string;
  description: string;
  category: string;
  outcome: string;
}

interface PortfolioShowcaseProps {
  projects: ProjectCard[];
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  }
};

const cardVariants = {
  hidden: { 
    opacity: 0, 
    y: 40,
    scale: 0.95
  },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1] as const
    }
  }
};

const headingVariants = {
  hidden: { 
    opacity: 0, 
    y: 30 
  },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1] as const
    }
  }
};

export function PortfolioShowcase({ projects }: PortfolioShowcaseProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="portfolio" ref={ref} className="py-24 md:py-32 px-6 md:px-12 bg-gradient-to-br from-[#001133] to-[#000a1a] relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#B76E79]/5 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div 
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-20"
          variants={headingVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <div>
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#D4AF37] mb-4 block">
              Portfolio
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white leading-tight">
              Results That <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#F0D060]">Matter</span>
            </h2>
          </div>
          <div className="mt-6 md:mt-0">
            <div className="h-1 w-24 bg-gradient-to-r from-[#D4AF37] to-[#B76E79] rounded-full" />
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="group relative bg-white/5 backdrop-blur-md rounded-xl border border-white/10 p-6 md:p-8 hover:border-[#D4AF37]/40 transition-all duration-500 hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)] hover:-translate-y-2"
              variants={cardVariants}
              whileHover={{ 
                boxShadow: "0 25px 50px rgba(212,175,55,0.1)",
                borderColor: "rgba(212,175,55,0.4)"
              }}
            >
              {/* Card Header with Category */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-bold tracking-[0.15em] uppercase text-[#B76E79]/80">
                  {project.category}
                </span>
                <div className="w-8 h-8 rounded-full bg-[#D4AF37]/10 flex items-center justify-center group-hover:bg-[#D4AF37]/20 transition-colors duration-300">
                  <svg 
                    className="w-4 h-4 text-[#D4AF37]" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M5 13l4 4L19 7" 
                    />
                  </svg>
                </div>
              </div>

              {/* Project Title */}
              <h3 className="font-serif text-xl md:text-2xl text-white mb-4 group-hover:text-[#D4AF37] transition-colors duration-300">
                {project.title}
              </h3>

              {/* Project Description */}
              <p className="text-sm text-white/70 font-medium leading-relaxed mb-6">
                {project.description}
              </p>

              {/* Outcome Badge */}
              <div className="flex items-center gap-2 pt-4 border-t border-white/10">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold tracking-[0.1em] uppercase bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/25">
                  <svg 
                    className="w-3 h-3 mr-1.5" 
                    fill="currentColor" 
                    viewBox="0 0 20 20"
                  >
                    <path 
                      fillRule="evenodd" 
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" 
                      clipRule="evenodd" 
                    />
                  </svg>
                  Outcome
                </span>
                <span className="text-xs text-white/60 font-medium">
                  {project.outcome}
                </span>
              </div>

              {/* Decorative corner accent */}
              <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden rounded-tr-xl">
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-[#D4AF37]/20 to-transparent rounded-full blur-sm group-hover:from-[#D4AF37]/30 transition-all duration-500" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}