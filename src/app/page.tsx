"use client"; 

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Menu, X, ArrowRight, Loader2, CheckCircle2, ChevronDown, BarChart3, Briefcase, Globe, Target, Users, MessageCircle, Link } from 'lucide-react';
import { ImageSlider } from "@/components/ui/image-slider";
import { MagneticButton } from "@/components/ui/magnetic-button";

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const containerRef = useRef<HTMLElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<number>(0);
  const [isMobile, setIsMobile] = useState(true);
  
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  // --- GSAP CORPORATE PHYSICS ---
  useGSAP(() => {
    gsap.utils.toArray('.mckinsey-reveal').forEach((text: any) => {
      gsap.fromTo(text, 
        { y: 60, opacity: 0, clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)' },
        { 
          y: 0, opacity: 1, clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)', 
          duration: 1.2, ease: "power4.out", force3D: true,
          scrollTrigger: { trigger: text.parentElement, start: "top 85%" }
        }
      );
    });

    gsap.utils.toArray('.parallax-image').forEach((img: any) => {
      gsap.fromTo(img, 
        { yPercent: -15, scale: 1.1 }, 
        { yPercent: 15, scale: 1, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } }
      );
    });

    gsap.fromTo('.bento-item',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: '.bento-grid', start: "top 80%" } }
    );
  }, { scope: containerRef });

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await fetch("https://formsubmit.co/ajax/preciousgiftfortune@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          name: formData.name, email: formData.email, company: formData.company, message: formData.message,
          _subject: `Corporate Inquiry from ${formData.name} (${formData.company})`
        })
      });
      setIsSubmitting(false); setIsSubmitted(true);
      setFormData({ name: '', email: '', company: '', message: '' }); 
    } catch (error) {
      console.error(error);
      setIsSubmitting(false);
      window.location.href = `mailto:preciousgiftfortune@gmail.com?subject=Inquiry from ${formData.name}&body=${formData.message}`;
    }
  };

  const services = [
    { title: "Project Management", desc: "Structured planning, team coordination, risk management, and execution from initiation to completion.", icon: Briefcase },
    { title: "Event Management", desc: "Flawless logistics, volunteer coordination, and seamless program structuring for high-impact experiences.", icon: Globe },
    { title: "Stakeholder Negotiation", desc: "Effective communication, conflict resolution, and engagement strategies for mutually beneficial outcomes.", icon: Users },
    { title: "Business Support", desc: "Process review, workflow optimization, and operational support to create scalable systems.", icon: Target },
    { title: "Data Insights", desc: "Performance tracking and data interpretation to drive improved results and executive decision-making.", icon: BarChart3 }
  ];

  const projects = [
    { title: "Easter Camp Project", client: "Boy Child Development Initiative", year: "2025", img: "eastercamp.jpeg", desc: "Coordinated over 40 participants and 20 facilitators. Managed logistics, planning, and stakeholder communication for a high-impact mentorship program." },
    { title: "Boys to Men Club", client: "Mentorship Initiative", year: "Ongoing", img: "boystomen.jpeg", desc: "Designed and implemented an ongoing structural framework to guide youth development through accountable, measurable milestones." },
    { title: "Kings Crown Hub", client: "Kings Crown", year: "2024", img: "kingscrown-hub.jpeg", desc: "Managed stakeholder alignment and complex logistical deployment for comprehensive skills development programs." },
    { title: "Summer Camp Programs", client: "Youth Outreach", year: "2024", img: "summercamp-1.jpeg", desc: "Comprehensive event planning, scheduling, and resource management for massive community youth initiatives." }
  ];

  return (
    <main ref={containerRef} className="min-h-screen bg-gradient-to-b from-[#F4F4F0] to-[#E9E8E3] text-[#001133] selection:bg-[#B76E79] selection:text-white font-sans overflow-x-hidden">
      
      {/* CORPORATE NAVBAR */}
      <header className="fixed top-0 w-full z-50 bg-[#F4F4F0]/80 backdrop-blur-xl py-4 border-b border-[#001133]/10 transition-all shadow-sm">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="relative w-[80px] h-[40px]">
               <Image src="/images/logo-transparent.png" alt="PGF Logo" fill className="object-contain" />
            </div>
            <span className="hidden md:inline-block w-px h-6 bg-[#001133]/20"></span>
            <span className="hidden md:inline-block text-[10px] font-bold tracking-[0.2em] uppercase text-[#B76E79]">Consulting</span>
          </div>
          
          <nav className="hidden md:flex gap-10 text-[11px] font-bold tracking-[0.15em] uppercase">
            {['About', 'Credentials', 'Services', 'Portfolio', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-[#B76E79] transition-colors relative group">
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#B76E79] transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>
          
          {/* MOBILE TOGGLE BUTTON */}
          <button aria-label="Toggle navigation menu" className="md:hidden text-[#001133]" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* MOBILE NAVIGATION DROPDOWN */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 w-full bg-[#F4F4F0]/95 backdrop-blur-xl border-b border-[#001133]/10 shadow-2xl py-6 px-6 md:hidden flex flex-col gap-6"
            >
              {['About', 'Credentials', 'Services', 'Portfolio', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  className="text-[#001133] text-xs font-bold tracking-[0.2em] uppercase border-b border-[#001133]/5 pb-4 hover:text-[#B76E79] transition-colors"
                  onClick={() => setMobileMenuOpen(false)} // Closes menu when clicked
                >
                  {item}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO: FLIPPING CARD ON TOP, TEXT CENTERED */}
      <section className="pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto min-h-[90vh] flex flex-col items-center justify-center relative z-10 text-center">
        
        <div className="relative z-20 mckinsey-reveal flex justify-center mb-12 w-full">
          <div className={`group [perspective:1200px] w-full max-w-[400px] aspect-[2/1] ${!isMobile ? 'cursor-none' : ''}`} onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
            <div className="relative w-full h-full transition-transform duration-1000 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] will-change-transform">
              
              <div className="absolute inset-0 [backface-visibility:hidden]">
                <div className="w-full h-full relative flex items-center justify-center bg-white/40 backdrop-blur-sm rounded-2xl border border-[#001133]/10 shadow-xl">
                  <Image src="/images/logo-transparent.png" alt="PGF Luxury Logo" fill priority sizes="(max-width: 768px) 300px, 400px" className="object-contain p-8 drop-shadow-xl" />
                </div>
              </div>

              <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-2xl shadow-[0_20px_50px_rgba(183,110,121,0.2)] border border-[#D4AF37]/50 flex flex-col items-center justify-center p-6 overflow-hidden bg-gradient-to-br from-[#001133] to-[#000511]">
                <Globe className="text-[#D4AF37] mb-4 opacity-90 drop-shadow-md z-10" size={40} />
                <h3 className="text-white font-serif italic text-2xl md:text-3xl font-bold z-10 text-center">Precious Gift Fortune</h3>
                <p className="text-[#B76E79] text-xs tracking-[0.3em] uppercase mt-3 font-black z-10 text-center">Consulting Firm</p>
              </div>

            </div>
          </div>
        </div>

        <div className="z-20 max-w-4xl flex flex-col items-center">
          <div className="overflow-hidden mb-6">
            <h1 className="font-serif text-5xl md:text-7xl lg:text-[4.5rem] leading-[1.05] tracking-tight text-[#001133] mckinsey-reveal">
              Clarity. Structure. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B76E79] to-[#D4AF37] italic">Execution.</span>
            </h1>
          </div>
          <div className="overflow-hidden mb-10">
            <p className="text-lg md:text-xl text-[#001133]/80 font-medium leading-relaxed mckinsey-reveal max-w-2xl text-center">
              We deliver structured, results-driven solutions that help organizations successfully plan, execute, and manage projects with absolute clarity and excellence.
            </p>
          </div>
          
          <div className="overflow-hidden p-6 -m-6 mckinsey-reveal">
            <a href="#contact" className="block">
              <MagneticButton className="group bg-gradient-to-r from-[#001133] to-[#002366] text-white px-10 py-5 text-xs font-bold tracking-[0.15em] uppercase shadow-[0_10px_30px_rgba(0,17,51,0.2)] rounded-sm">
                Work With Us <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform text-[#D4AF37]" />
              </MagneticButton>
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT & CREDENTIALS SECTION */}
      <section id="about" className="py-24 bg-gradient-to-br from-[#001133] to-[#000511] text-white px-6 md:px-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#B76E79]/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
          <div className="lg:col-span-5 overflow-hidden h-[600px] relative rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10">
            <Image src="/images/founder.jpeg" alt="Precious Gift Fortune" fill className="object-cover parallax-image opacity-90" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#001133] via-[#001133]/20 to-transparent"></div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#D4AF37] mb-6 block mckinsey-reveal">About The Firm</span>
            <h2 className="font-serif text-4xl md:text-6xl mb-8 leading-tight mckinsey-reveal text-transparent bg-clip-text bg-gradient-to-r from-white to-white/90">Precious Gift Fortune</h2>
            <div className="h-1 w-16 bg-gradient-to-r from-[#B76E79] to-[#D4AF37] mb-8 mckinsey-reveal rounded-full"></div>
            
            <div className="space-y-6 text-white/90 text-lg font-medium leading-relaxed">
              <p className="mckinsey-reveal">P.G.F is a professional services firm built on a foundation of structure, efficiency, and measurable results. We specialize in transforming ideas into well-executed outcomes.</p>
              <p className="mckinsey-reveal">Founded by a professional with a background in Economics and extensive certifications, my methodology ensures that strategic vision is paired with rigorous, data-driven execution.</p>
            </div>
            
            <div id="credentials" className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-12 pt-12 border-t border-white/20 mckinsey-reveal">
              <div>
                <span className="block text-[#D4AF37] font-serif text-3xl mb-2">01</span>
                <span className="text-[10px] font-bold tracking-[0.15em] uppercase text-white/70">Economics Degree</span>
              </div>
              <div>
                <span className="block text-[#B76E79] font-serif text-3xl mb-2">02</span>
                <span className="text-[10px] font-bold tracking-[0.15em] uppercase text-white/70">Certified PMP</span>
              </div>
              <div>
                <span className="block text-[#D4AF37] font-serif text-3xl mb-2">03</span>
                <span className="text-[10px] font-bold tracking-[0.15em] uppercase text-white/70">Event Mgt Cert</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES: THE BENTO GRID */}
      <section id="services" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 overflow-hidden">
          <h2 className="font-serif text-4xl md:text-5xl text-[#001133] mckinsey-reveal">Firm Services</h2>
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#B76E79] mt-4 md:mt-0 mckinsey-reveal">What We Offer</span>
        </div>

        <div className="bento-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div key={i} className={`bento-item bg-white/60 backdrop-blur-md p-10 rounded-xl border border-[#001133]/5 shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgba(183,110,121,0.1)] hover:border-[#B76E79]/30 transition-all duration-500 flex flex-col justify-between group ${i === 0 || i === 3 ? 'lg:col-span-2' : ''}`}>
              <div>
                <div className="w-14 h-14 bg-gradient-to-br from-[#001133]/5 to-[#001133]/10 rounded-xl flex items-center justify-center mb-8 group-hover:bg-[#001133] transition-colors duration-500 shadow-inner">
                  <service.icon className="text-[#001133] group-hover:text-[#D4AF37] transition-colors duration-500" size={28} />
                </div>
                <h3 className="font-serif text-2xl md:text-3xl mb-4 text-[#001133]">{service.title}</h3>
                <p className="text-[#001133]/80 font-medium leading-relaxed">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* VISUALS: THE AUTO-SLIDER */}
      <section className="py-24 bg-[#001133] border-y border-white/10 overflow-hidden relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-[#D4AF37]/5 rounded-full blur-[150px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12 text-center relative z-10">
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#D4AF37] mb-4 block mckinsey-reveal">Visual Execution</span>
          <h2 className="font-serif text-4xl md:text-5xl text-white mckinsey-reveal">Event & Field Logistics</h2>
        </div>
        <ImageSlider />
      </section>

      {/* PORTFOLIO: ACCORDION + DYNAMIC IMAGE REVEAL */}
      <section id="portfolio" className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 overflow-hidden">
          <h2 className="font-serif text-4xl md:text-5xl text-[#001133] mckinsey-reveal">Our Projects</h2>
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#B76E79] mt-4 md:mt-0 mckinsey-reveal">Proven Results</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-6 border-t border-[#001133]/20">
            {projects.map((study, i) => (
              <div 
                key={i} 
                className="group border-b border-[#001133]/20 py-6 cursor-pointer" 
                onClick={() => setActiveProject(i === activeProject ? i : i)}
                onMouseEnter={() => !isMobile && setActiveProject(i)}
              >
                <div className="flex justify-between items-center gap-4">
                  <h3 className={`font-serif text-2xl transition-colors duration-300 ${activeProject === i ? 'text-[#B76E79]' : 'text-[#001133] group-hover:text-[#B76E79]'}`}>
                    {study.title}
                  </h3>
                  <ChevronDown className={`text-[#001133]/60 transition-transform duration-500 ${activeProject === i ? 'rotate-180 text-[#B76E79]' : ''}`} />
                </div>
                <div className={`overflow-hidden transition-all duration-500 ease-in-out ${activeProject === i ? 'max-h-40 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
                  <p className="text-[#001133]/80 font-medium mb-3">{study.desc}</p>
                  <div className="flex gap-6 text-[10px] font-bold tracking-[0.15em] uppercase text-[#001133]/70">
                    <span>Client: {study.client}</span>
                    <span>Year: {study.year}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-6 h-[400px] md:h-[500px] rounded-2xl overflow-hidden relative shadow-2xl border border-[#001133]/10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <Image 
                  src={`/images/${projects[activeProject].img}`} 
                  alt={projects[activeProject].title} 
                  fill 
                  className="object-cover" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#001133]/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-white font-serif text-2xl font-bold drop-shadow-md">{projects[activeProject].title}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* CONTACT: CORPORATE FORM */}
      <section id="contact" className="py-24 bg-[#E9E8E3] px-6 md:px-12 border-t border-[#001133]/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#B76E79]/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 relative z-10">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-6 text-[#001133]">Let's partner to deliver <br />results that matter.</h2>
            <p className="text-[#001133]/80 text-lg font-medium mb-12">Available for projects, consulting, and strategic collaborations.</p>
            
            <div className="space-y-8 pt-8 border-t border-[#001133]/20">
              <div>
                <span className="block text-[10px] font-bold tracking-[0.15em] uppercase text-[#001133]/70 mb-2">Direct Email</span>
                <a href="mailto:preciousgiftfortune@gmail.com" className="flex items-center gap-3 text-lg font-serif text-[#001133] hover:text-[#B76E79] transition-colors">
                  <div className="w-8 h-8 rounded-full bg-[#001133]/10 flex items-center justify-center"><MessageCircle size={14} /></div>
                  preciousgiftfortune@gmail.com
                </a>
              </div>
              <div>
                <span className="block text-[10px] font-bold tracking-[0.15em] uppercase text-[#001133]/70 mb-2">WhatsApp</span>
                <a href="https://wa.me/2348056712983" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-lg font-serif text-[#001133] hover:text-[#B76E79] transition-colors">
                  <div className="w-8 h-8 rounded-full bg-[#001133]/10 flex items-center justify-center"><MessageCircle size={14} /></div>
                  +234 8056712983
                </a>
              </div>
              <div>
                <span className="block text-[10px] font-bold tracking-[0.15em] uppercase text-[#001133]/70 mb-2">Network</span>
                <a href="https://linkedin.com/in/preciousgiftfortune" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-lg font-serif text-[#001133] hover:text-[#B76E79] transition-colors">
                  <div className="w-8 h-8 rounded-full bg-[#001133]/10 flex items-center justify-center"><Link size={14} /></div>
                  Precious Gift Fortune | LinkedIn
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white p-8 md:p-12 rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.05)] border border-[#001133]/10">
            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <CheckCircle2 className="text-[#4ade80] mb-6" size={48} />
                <h3 className="text-2xl font-serif mb-3 text-[#001133]">Inquiry Logged</h3>
                <p className="text-[#001133]/80">A representative will contact you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label htmlFor="fullName" className="block text-[10px] font-bold tracking-[0.15em] uppercase text-[#001133]/70 mb-2">Full Name</label>
                    <input id="fullName" type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full bg-transparent border-b border-[#001133]/30 py-3 text-[#001133] focus:outline-none focus:border-[#B76E79] transition-colors" />
                  </div>
                  <div>
                    <label htmlFor="emailAddress" className="block text-[10px] font-bold tracking-[0.15em] uppercase text-[#001133]/70 mb-2">Corporate Email</label>
                    <input id="emailAddress" type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full bg-transparent border-b border-[#001133]/30 py-3 text-[#001133] focus:outline-none focus:border-[#B76E79] transition-colors" />
                  </div>
                </div>
                <div>
                  <label htmlFor="organization" className="block text-[10px] font-bold tracking-[0.15em] uppercase text-[#001133]/70 mb-2">Organization</label>
                  <input id="organization" type="text" value={formData.company} onChange={(e) => setFormData({...formData, company: e.target.value})} className="w-full bg-transparent border-b border-[#001133]/30 py-3 text-[#001133] focus:outline-none focus:border-[#B76E79] transition-colors" />
                </div>
                <div>
                  <label htmlFor="projectScope" className="block text-[10px] font-bold tracking-[0.15em] uppercase text-[#001133]/70 mb-2">Project Scope</label>
                  <textarea id="projectScope" rows={4} required value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} className="w-full bg-transparent border-b border-[#001133]/30 py-3 text-[#001133] focus:outline-none focus:border-[#B76E79] transition-colors resize-none"></textarea>
                </div>
                
                <div className="pt-4">
                  <MagneticButton 
                    type="submit"
                    disabled={isSubmitting} 
                    className="w-full md:w-auto bg-gradient-to-r from-[#001133] to-[#002366] text-white px-8 py-4 text-xs font-bold tracking-[0.15em] uppercase hover:shadow-lg transition-all rounded-sm disabled:opacity-50"
                  >
                    {isSubmitting ? <><Loader2 className="animate-spin" size={16} /> Processing</> : 'Submit Request'}
                  </MagneticButton>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* CORPORATE FOOTER */}
      <footer className="bg-[#001133] py-12 px-6 md:px-12 text-white/60 text-[10px] font-bold tracking-[0.2em] uppercase">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <p>&copy; {new Date().getFullYear()} P.G.F. Consulting Firm.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#D4AF37] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#D4AF37] transition-colors">Terms of Service</a>
          </div>
          <p>Design By <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFDF00] to-[#FF4500]">DOMINAE STUDIOS</span></p>
        </div>
      </footer>
    </main>
  );
}