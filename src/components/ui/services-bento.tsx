"use client";

import { motion } from "framer-motion";
import { Briefcase, Users, Target, BarChart3, LucideIcon } from "lucide-react";

interface Service {
  title: string;
  desc: string;
  icon: LucideIcon;
}

const services: Service[] = [
  { 
    title: "Project Management", 
    desc: "Structured planning, team coordination, risk management, and execution from initiation to completion.", 
    icon: Briefcase 
  },
  { 
    title: "Stakeholder Negotiation", 
    desc: "Effective communication, conflict resolution, and engagement strategies for mutually beneficial outcomes.", 
    icon: Users 
  },
  { 
    title: "Business Support", 
    desc: "Process review, workflow optimization, and operational support to create scalable systems.", 
    icon: Target 
  },
  { 
    title: "Data Insights", 
    desc: "Performance tracking and data interpretation to drive improved results and executive decision-making.", 
    icon: BarChart3 
  }
];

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

const itemVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.4, 0.25, 1] as const
    }
  }
};

export function ServicesBento() {
  return (
    <section id="services" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <motion.div 
        className="flex flex-col md:flex-row md:items-end justify-between mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <div>
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#D4AF37] mb-4 block">Services</span>
          <h2 className="font-serif text-4xl md:text-5xl text-[#001133]">Firm Services</h2>
        </div>
        <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#B76E79] mt-4 md:mt-0">What We Offer</span>
      </motion.div>

      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {services.map((service, i) => {
          const Icon = service.icon;
          return (
            <motion.div 
              key={i}
              variants={itemVariants}
              whileHover={{ 
                y: -8, 
                boxShadow: "0 25px 50px -12px rgba(183, 110, 121, 0.15)" 
              }}
              className={`bg-white/60 backdrop-blur-md p-10 rounded-xl border border-[#001133]/5 shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:border-[#D4AF37]/30 transition-all duration-500 flex flex-col justify-between group ${
                i === 0 || i === 3 ? 'lg:col-span-2' : ''
              }`}
            >
              <div>
                <div className="w-16 h-16 bg-gradient-to-br from-[#001133]/5 to-[#001133]/10 rounded-xl flex items-center justify-center mb-8 group-hover:bg-[#001133] transition-colors duration-500 shadow-inner">
                  <Icon className="text-[#001133] group-hover:text-[#D4AF37] transition-colors duration-500" size={28} />
                </div>
                <h3 className="font-serif text-2xl md:text-3xl mb-4 text-[#001133]">{service.title}</h3>
                <p className="text-[#001133]/80 font-medium leading-relaxed">{service.desc}</p>
              </div>
              <motion.div 
                className="mt-8 flex items-center gap-2 text-[#B76E79] text-sm font-bold tracking-[0.1em] uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                whileHover={{ x: 5 }}
              >
                Learn More
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}