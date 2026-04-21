"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import dynamic from 'next/dynamic';

// Dynamically import the 3D logo so it doesn't slow down the mobile load time
const SpinningLogo = dynamic(() => import('@/components/ui/SpinningLogo'), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex flex-col items-center justify-center space-y-4">
      <div className="w-12 h-12 md:w-16 md:h-16 border-4 border-[#D4AF37]/20 border-t-[#D4AF37] rounded-full animate-spin"></div>
      <p className="text-[#D4AF37] text-[10px] uppercase tracking-[0.3em] animate-pulse">Loading 3D Engine...</p>
    </div>
  ),
});

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);
  const [fadeSplash, setFadeSplash] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false); // Mobile Menu State

  useEffect(() => {
    const fadeTimer = setTimeout(() => { setFadeSplash(true); }, 2500);
    const removeTimer = setTimeout(() => { setShowSplash(false); }, 3200);
    return () => { clearTimeout(fadeTimer); clearTimeout(removeTimer); };
  }, []);

  if (showSplash) {
    return (
      <div className={`fixed inset-0 z-[9999] bg-[#0A1128] flex flex-col items-center justify-center transition-opacity duration-700 ease-in-out ${fadeSplash ? 'opacity-0' : 'opacity-100'}`}>
        <div className="relative flex flex-col items-center justify-center animate-pulse duration-1000">
          <div className="absolute inset-0 bg-[#D4AF37] blur-[80px] opacity-30 rounded-full w-48 h-48 mx-auto"></div>
          <Image src="/images/logo-transparent.png" alt="PGF Logo" width={300} height={160} style={{ width: 'auto', height: 'auto' }} className="h-32 md:h-40 relative z-10 object-contain drop-shadow-2xl" priority />
          <h1 className="mt-8 text-[#D4AF37] font-sans tracking-[0.4em] uppercase text-sm font-bold relative z-10 text-center px-4">
            Welcome to P.G.F.
          </h1>
        </div>
      </div>
    );
  }

  return (
    <main className="bg-[#0A1128] text-white font-sans scroll-smooth overflow-x-hidden">
      
      {/* --- NAVIGATION --- */}
      <nav className="fixed top-0 w-full z-[100] bg-[#0A1128]/95 backdrop-blur-xl border-b border-white/10 transition-colors duration-300">
        <div className="flex justify-between items-center px-6 md:px-12 py-4 md:py-5 max-w-[1920px] mx-auto">
          
          <div className="flex items-center">
             <Image src="/images/logo-transparent.png" alt="PGF Logo" width={200} height={80} style={{ width: 'auto', height: 'auto' }} className="h-10 md:h-16 lg:h-20 object-contain" priority />
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center justify-end space-x-8 ml-auto">
            <a className="font-sans font-bold tracking-wider uppercase text-xs text-slate-300 hover:text-[#D4AF37] transition-colors" href="#about">About Us</a>
            <a className="font-sans font-bold tracking-wider uppercase text-xs text-slate-300 hover:text-[#D4AF37] transition-colors" href="#services">Services</a>
            <a className="font-sans font-bold tracking-wider uppercase text-xs text-slate-300 hover:text-[#D4AF37] transition-colors" href="#methodology">Methodology</a>
            <a className="font-sans font-bold tracking-wider uppercase text-xs text-slate-300 hover:text-[#D4AF37] transition-colors" href="#case-study">Case Studies</a>
            <a className="font-sans font-bold tracking-wider uppercase text-xs text-slate-300 hover:text-[#D4AF37] transition-colors" href="#projects">Projects</a>
            <a href="#contact" className="bg-[#D4AF37] text-[#0A1128] px-6 py-2.5 font-sans font-bold tracking-tight uppercase text-xs hover:bg-white hover:text-[#0A1128] transition-all rounded-sm ml-4">
              Work With Us
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button 
            className="lg:hidden text-white hover:text-[#D4AF37] focus:outline-none z-[110]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            ) : (
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            )}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        <div className={`lg:hidden fixed inset-x-0 top-[72px] md:top-[90px] bg-[#0A1128]/95 backdrop-blur-3xl border-b border-white/10 transition-all duration-300 ease-in-out origin-top ${isMenuOpen ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0'} shadow-2xl`}>
          <div className="flex flex-col px-6 py-8 space-y-6 text-center">
            <a href="#about" onClick={() => setIsMenuOpen(false)} className="text-sm font-sans font-bold tracking-widest uppercase text-slate-200 hover:text-[#D4AF37]">About Us</a>
            <a href="#services" onClick={() => setIsMenuOpen(false)} className="text-sm font-sans font-bold tracking-widest uppercase text-slate-200 hover:text-[#D4AF37]">Services</a>
            <a href="#methodology" onClick={() => setIsMenuOpen(false)} className="text-sm font-sans font-bold tracking-widest uppercase text-slate-200 hover:text-[#D4AF37]">Methodology</a>
            <a href="#case-study" onClick={() => setIsMenuOpen(false)} className="text-sm font-sans font-bold tracking-widest uppercase text-slate-200 hover:text-[#D4AF37]">Case Studies</a>
            <a href="#projects" onClick={() => setIsMenuOpen(false)} className="text-sm font-sans font-bold tracking-widest uppercase text-slate-200 hover:text-[#D4AF37]">Projects</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)} className="bg-[#D4AF37] text-[#0A1128] px-8 py-3 font-sans font-bold tracking-widest uppercase text-xs rounded-sm mx-auto w-max mt-4">Work With Us</a>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- (Overlap Fix: Strict Top Padding) */}
      <section className="relative w-full min-h-screen flex flex-col justify-center pt-[120px] md:pt-[150px] lg:pt-[180px] pb-16 overflow-hidden bg-gradient-to-br from-[#0A1128] to-[#050814]">
        <div className="relative z-10 w-full max-w-[1920px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
          
          <div className="flex flex-col space-y-6 md:space-y-8">
            <div className="space-y-4">
              <span className="inline-block text-[#D4AF37] font-sans text-[0.65rem] md:text-[0.70rem] font-semibold tracking-[0.2em] uppercase leading-relaxed">
                Project Management | Event Strategy | Business Solutions
              </span>
              <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl leading-[1.15] tracking-tight text-white max-w-xl">
                <span className="font-extrabold">Structured Solutions.</span><br/>
                <span className="italic font-light text-[#D4AF37]">Measurable Results.</span>
              </h1>
              <p className="font-sans text-sm md:text-base lg:text-lg text-slate-300 leading-relaxed max-w-lg mt-4">
                We deliver structured, results-driven solutions that help organizations successfully plan, execute, and manage projects, events, and business operations with clarity and excellence.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a href="#contact" className="bg-[#D4AF37] text-[#0A1128] px-8 py-4 text-center font-sans font-bold tracking-tight uppercase text-sm hover:bg-white transition-all rounded-sm">
                Work With Us
              </a>
              <a href="#projects" className="flex items-center justify-center gap-3 px-8 py-4 font-sans font-bold tracking-tight uppercase text-sm text-white border border-white/20 hover:bg-white/5 transition-all rounded-sm">
                <span>View Our Projects</span>
              </a>
            </div>
          </div>

          <div className="relative group flex justify-center items-center h-[300px] md:h-[400px] lg:h-[450px] rounded-xl bg-gradient-to-br from-white/5 to-transparent border border-white/5 shadow-2xl overflow-hidden cursor-grab active:cursor-grabbing z-40">
            {/* Lazy-Loaded 3D Logo Component */}
            <SpinningLogo />
          </div>

        </div>
      </section>

      {/* --- WHO WE ARE & WHAT WE DO --- */}
      <section id="about" className="bg-slate-50 py-16 md:py-24 px-6 md:px-12 text-[#0A1128]">
        <div className="max-w-[1920px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto">
            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-lg border-t-4 border-[#0A1128] flex flex-col justify-center">
              <h2 className="font-serif font-extrabold text-3xl md:text-4xl text-[#0A1128] mb-6">Who We Are</h2>
              <div className="space-y-4">
                <p className="font-sans text-sm md:text-base lg:text-lg text-slate-600 leading-relaxed">
                  We are a project management and operations support team focused on helping individuals and organizations execute projects with clarity, structure, and measurable results.
                </p>
                <p className="font-sans text-sm md:text-base lg:text-lg text-slate-600 leading-relaxed">
                  We understand that strong ideas are common—but successful execution is not. Many projects lose direction due to poor planning, weak systems, and lack of coordination. Our role is to bring order, structure, and control—ensuring every project is properly managed and successfully delivered.
                </p>
              </div>
            </div>

            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-lg border-t-4 border-[#D4AF37] flex flex-col justify-center">
              <h2 className="font-serif font-extrabold text-3xl md:text-4xl text-[#0A1128] mb-6">What We Do</h2>
              <div className="space-y-4">
                <p className="font-sans text-sm md:text-base lg:text-lg text-slate-600 leading-relaxed">
                  We work with clients to transform ideas into well-executed outcomes. From initial concept to final delivery, we provide the strategy, systems, and oversight required to move projects forward with confidence.
                </p>
                <p className="font-sans text-sm md:text-base lg:text-lg text-slate-600 leading-relaxed">
                  Our expertise covers project execution, event production and coordination, operational improvement, and team development—always with a focus on efficiency, accountability, and results.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- OUR APPROACH (THE METHODOLOGY) --- */}
      <section id="methodology" className="bg-white py-16 md:py-24 px-6 md:px-12 border-t border-slate-200">
        <div className="max-w-[1920px] mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-serif font-extrabold text-3xl md:text-4xl lg:text-5xl text-[#0A1128] mb-4">Our Approach</h2>
            <p className="text-slate-600 font-sans max-w-2xl mx-auto text-sm md:text-base lg:text-lg">Our work is built on a structured, results-driven process. We don’t rely on guesswork—we implement systems that make execution predictable and effective.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 max-w-6xl mx-auto">
            <div className="bg-slate-50 p-6 md:p-8 rounded-xl border-t-4 border-[#0A1128] shadow-sm hover:shadow-lg transition-all duration-300">
              <span className="text-3xl md:text-4xl font-serif font-black text-slate-200 block mb-4">01</span>
              <h3 className="font-serif font-bold text-lg md:text-xl text-[#0A1128] mb-3">Clarity First</h3>
              <p className="text-slate-600 text-xs md:text-sm font-sans">Defining clear goals, scope, and direction.</p>
            </div>
            <div className="bg-slate-50 p-6 md:p-8 rounded-xl border-t-4 border-[#0A1128] shadow-sm hover:shadow-lg transition-all duration-300">
              <span className="text-3xl md:text-4xl font-serif font-black text-slate-200 block mb-4">02</span>
              <h3 className="font-serif font-bold text-lg md:text-xl text-[#0A1128] mb-3">Structured Planning</h3>
              <p className="text-slate-600 text-xs md:text-sm font-sans">Building organized, actionable frameworks.</p>
            </div>
            <div className="bg-[#0A1128] p-6 md:p-8 rounded-xl border-t-4 border-[#D4AF37] shadow-xl transform lg:-translate-y-4 transition-transform">
              <span className="text-3xl md:text-4xl font-serif font-black text-white/10 block mb-4">03</span>
              <h3 className="font-serif font-bold text-lg md:text-xl text-white mb-3">Disciplined Execution</h3>
              <p className="text-slate-300 text-xs md:text-sm font-sans">Ensuring consistent and timely delivery.</p>
            </div>
            <div className="bg-slate-50 p-6 md:p-8 rounded-xl border-t-4 border-[#0A1128] shadow-sm hover:shadow-lg transition-all duration-300">
              <span className="text-3xl md:text-4xl font-serif font-black text-slate-200 block mb-4">04</span>
              <h3 className="font-serif font-bold text-lg md:text-xl text-[#0A1128] mb-3">Continuous Monitoring</h3>
              <p className="text-slate-600 text-xs md:text-sm font-sans">Tracking progress and refining where necessary.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- WHO WE WORK WITH --- */}
      <section className="bg-slate-100 py-16 md:py-24 px-6 md:px-12 border-t border-slate-200 text-[#0A1128]">
        <div className="max-w-[1920px] mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-serif font-extrabold text-3xl md:text-4xl lg:text-5xl text-[#0A1128] mb-4">Who We Work With</h2>
            <div className="w-16 md:w-24 h-1 bg-[#D4AF37] mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
            <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-slate-200 flex flex-col items-center text-center">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#0A1128]/5 flex items-center justify-center mb-4 md:mb-6">
                <span className="material-symbols-outlined text-[#0A1128] text-2xl md:text-3xl">school</span>
              </div>
              <h3 className="font-serif font-bold text-lg md:text-xl mb-3">Educational Institutions</h3>
              <p className="text-slate-600 font-sans text-xs md:text-sm leading-relaxed">
                Supporting school networks managing academic programs, student initiatives, and large-scale activities.
              </p>
            </div>
            
            <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-slate-200 flex flex-col items-center text-center">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mb-4 md:mb-6">
                <span className="material-symbols-outlined text-[#D4AF37] text-2xl md:text-3xl">domain</span>
              </div>
              <h3 className="font-serif font-bold text-lg md:text-xl mb-3">Organizations & Teams</h3>
              <p className="text-slate-600 font-sans text-xs md:text-sm leading-relaxed">
                Assisting teams seeking structured project execution, systemic clarity, and operational efficiency.
              </p>
            </div>

            <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-slate-200 flex flex-col items-center text-center">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#0A1128]/5 flex items-center justify-center mb-4 md:mb-6">
                <span className="material-symbols-outlined text-[#0A1128] text-2xl md:text-3xl">person</span>
              </div>
              <h3 className="font-serif font-bold text-lg md:text-xl mb-3">Individuals & Leaders</h3>
              <p className="text-slate-600 font-sans text-xs md:text-sm leading-relaxed">
                Partnering with leaders handling important, high-impact projects that require precision and reliability.
              </p>
            </div>
          </div>
          
          <p className="text-center text-[#D4AF37] font-bold italic mt-8 md:mt-12 max-w-2xl mx-auto px-4 text-sm md:text-base">
            If your work requires coordination, clarity, and reliable delivery, we are positioned to support you.
          </p>
        </div>
      </section>

      {/* --- FOUNDER'S NOTE --- */}
      <section className="bg-[#0A1128] py-16 md:py-24 px-6 md:px-12 text-white overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center bg-white/5 border border-white/10 p-6 md:p-12 rounded-3xl shadow-2xl backdrop-blur-sm">
            
            <div className="w-full sm:w-2/3 lg:w-2/5 aspect-square lg:aspect-[3/4] rounded-2xl overflow-hidden border-4 border-[#D4AF37]/30 shadow-2xl flex-shrink-0 relative">
               <Image src="/images/founder.jpeg" alt="Precious Gift Fortune" fill className="object-cover object-top" sizes="(max-width: 1024px) 100vw, 40vw" />
               <div className="absolute inset-0 bg-gradient-to-t from-[#0A1128]/60 to-transparent"></div>
            </div>

            <div className="w-full lg:w-3/5 flex flex-col justify-center space-y-6 relative">
              <span className="material-symbols-outlined text-[#D4AF37] absolute -top-4 md:-top-8 -left-2 md:-left-8 opacity-20 text-6xl md:text-8xl hidden sm:block">format_quote</span>
              
              <h3 className="font-serif font-bold text-2xl md:text-3xl lg:text-4xl text-white relative z-10">The Founder's Note</h3>
              
              <p className="text-slate-200 font-serif text-lg md:text-xl lg:text-2xl leading-relaxed italic relative z-10">
                "This work is driven by a simple belief: projects succeed when there is structure behind the vision."
              </p>
              
              <p className="text-slate-400 font-sans text-sm md:text-base lg:text-lg leading-relaxed relative z-10">
                With a background in project management, event coordination, and process improvement, I have seen how easily great ideas lose direction without proper systems in place. I started this work to help individuals and organizations move from uncertainty and inefficiency to clarity, coordination, and results.
              </p>
              
              <div className="pt-6 border-t border-white/10 relative z-10">
                <h4 className="text-white font-bold font-sans uppercase tracking-widest text-xs md:text-sm mb-1">Precious Gift Fortune</h4>
                <p className="text-[#D4AF37] text-[10px] md:text-xs font-sans uppercase tracking-widest">Lead Consultant, P.G.F.</p>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* --- OUR SERVICES --- */}
      <section id="services" className="bg-slate-50 py-16 md:py-24 px-6 md:px-12 border-t border-slate-200">
        <div className="max-w-[1920px] mx-auto">
          <div className="mb-12 md:mb-16">
            <h2 className="font-serif font-extrabold text-3xl md:text-4xl lg:text-5xl text-[#0A1128] tracking-tighter mb-4">Our Services</h2>
            <div className="w-16 md:w-24 h-1 md:h-2 bg-[#D4AF37]"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            <div className="bg-[#0A1128] rounded-xl p-6 md:p-8 flex flex-col hover:-translate-y-2 transition-transform duration-300">
              <h3 className="font-serif font-bold text-xl md:text-2xl text-white mb-3 md:mb-4">Project Management</h3>
              <p className="text-slate-300 text-xs md:text-sm mb-6 flex-grow">Structured project management solutions from initiation to completion. We offer planning, scheduling, risk management, and team coordination.</p>
              <div className="bg-[#D4AF37]/10 p-3 rounded border border-[#D4AF37]/20">
                <span className="text-[#D4AF37] text-[10px] md:text-xs font-bold uppercase tracking-widest block mb-1">Outcome</span>
                <span className="text-white text-xs md:text-sm">Projects delivered efficiently, on time, and within scope.</span>
              </div>
            </div>

            <div className="bg-[#0A1128] rounded-xl p-6 md:p-8 flex flex-col hover:-translate-y-2 transition-transform duration-300 border-b-4 border-[#D4AF37]">
              <h3 className="font-serif font-bold text-xl md:text-2xl text-white mb-3 md:mb-4">Event Management</h3>
              <p className="text-slate-300 text-xs md:text-sm mb-6 flex-grow">We plan and execute well-organized, impactful events including logistics, team coordination, and program structuring.</p>
              <div className="bg-[#D4AF37]/10 p-3 rounded border border-[#D4AF37]/20">
                <span className="text-[#D4AF37] text-[10px] md:text-xs font-bold uppercase tracking-widest block mb-1">Outcome</span>
                <span className="text-white text-xs md:text-sm">Seamless and professionally executed events.</span>
              </div>
            </div>

            <div className="bg-[#0A1128] rounded-xl p-6 md:p-8 flex flex-col hover:-translate-y-2 transition-transform duration-300">
              <h3 className="font-serif font-bold text-xl md:text-2xl text-white mb-3 md:mb-4">Negotiation & Stakeholders</h3>
              <p className="text-slate-300 text-xs md:text-sm mb-6 flex-grow">We facilitate effective communication, stakeholder engagement strategies, and conflict resolution.</p>
              <div className="bg-[#D4AF37]/10 p-3 rounded border border-[#D4AF37]/20">
                <span className="text-[#D4AF37] text-[10px] md:text-xs font-bold uppercase tracking-widest block mb-1">Outcome</span>
                <span className="text-white text-xs md:text-sm">Strong relationships and mutually beneficial outcomes.</span>
              </div>
            </div>

            <div className="bg-[#0A1128] rounded-xl p-6 md:p-8 flex flex-col hover:-translate-y-2 transition-transform duration-300">
              <h3 className="font-serif font-bold text-xl md:text-2xl text-white mb-3 md:mb-4">Data Analysis & Insights</h3>
              <p className="text-slate-300 text-xs md:text-sm mb-6 flex-grow">We support decision-making through data interpretation, performance tracking, and insight generation.</p>
              <div className="bg-[#D4AF37]/10 p-3 rounded border border-[#D4AF37]/20">
                <span className="text-[#D4AF37] text-[10px] md:text-xs font-bold uppercase tracking-widest block mb-1">Outcome</span>
                <span className="text-white text-xs md:text-sm">Data-driven strategies and improved results.</span>
              </div>
            </div>

             <div className="bg-[#0A1128] rounded-xl p-6 md:p-8 flex flex-col hover:-translate-y-2 transition-transform duration-300">
              <h3 className="font-serif font-bold text-xl md:text-2xl text-white mb-3 md:mb-4">Business & Process Support</h3>
              <p className="text-slate-300 text-xs md:text-sm mb-6 flex-grow">We improve operational efficiency through process review, workflow optimization, and operational support.</p>
              <div className="bg-[#D4AF37]/10 p-3 rounded border border-[#D4AF37]/20">
                <span className="text-[#D4AF37] text-[10px] md:text-xs font-bold uppercase tracking-widest block mb-1">Outcome</span>
                <span className="text-white text-xs md:text-sm">Streamlined and scalable operations.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FLAGSHIP CASE STUDY --- */}
      <section id="case-study" className="bg-[#0A1128] py-16 md:py-24 px-6 md:px-12 border-t border-white/10">
        <div className="max-w-[1920px] mx-auto">
          <div className="text-center max-w-4xl mx-auto mb-12 md:mb-16">
            <span className="text-[#D4AF37] font-sans text-[10px] md:text-xs tracking-[0.2em] uppercase font-bold">Flagship Case Study</span>
            <h2 className="text-white font-serif text-3xl md:text-5xl lg:text-6xl font-extrabold mt-4 mb-4 md:mb-6">
              Launching a Hybrid Culinary School & Business Space
            </h2>
            <p className="text-slate-300 text-sm md:text-lg font-sans">
              Supported the setup and launch of a culinary training business, combining a functional physical workspace with a virtual learning system to expand reach and improve accessibility.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-start max-w-7xl mx-auto">
            <div className="space-y-8 md:space-y-12">
              <div>
                <h3 className="text-xl md:text-2xl font-serif font-bold text-white mb-3 md:mb-4 border-l-4 border-[#D4AF37] pl-4">The Situation</h3>
                <p className="text-slate-300 font-sans leading-relaxed text-sm md:text-base">The client, a culinary professional, needed to establish a business space for training and production, reach students who could not attend physically, and deliver structured, interactive learning experiences. There was no clear system in place to execute these effectively.</p>
              </div>

              <div>
                <h3 className="text-xl md:text-2xl font-serif font-bold text-white mb-3 md:mb-4 border-l-4 border-[#D4AF37] pl-4">Our Objective</h3>
                <p className="text-slate-300 font-sans leading-relaxed text-sm md:text-base">To design and implement a structured approach that would enable both physical and remote training, set up a practical scalable business environment, and position the brand for visibility and early traction.</p>
              </div>

              <div>
                <h3 className="text-xl md:text-2xl font-serif font-bold text-[#D4AF37] mb-4 md:mb-6 border-l-4 border-white/20 pl-4">Our Approach</h3>
                <div className="space-y-4 md:space-y-6">
                  <div className="bg-white/5 p-4 md:p-6 rounded-lg border border-white/10">
                    <h4 className="text-white font-bold mb-1 md:mb-2 text-sm md:text-base">1. Virtual Learning System</h4>
                    <p className="text-slate-400 text-xs md:text-sm">Introduced a live, interactive training model, allowing students to join remotely, follow demonstrations, and engage during sessions.</p>
                  </div>
                  <div className="bg-white/5 p-4 md:p-6 rounded-lg border border-white/10">
                    <h4 className="text-white font-bold mb-1 md:mb-2 text-sm md:text-base">2. Business Space Setup</h4>
                    <p className="text-slate-400 text-xs md:text-sm">Assessed resources, identified location, prioritized tools, and designed a layout supporting future expansion.</p>
                  </div>
                  <div className="bg-white/5 p-4 md:p-6 rounded-lg border border-white/10">
                    <h4 className="text-white font-bold mb-1 md:mb-2 text-sm md:text-base">3. Branding & Positioning</h4>
                    <p className="text-slate-400 text-xs md:text-sm">Aligned identity with target audience, creating a professional presentation for both physical and online engagement.</p>
                  </div>
                  <div className="bg-white/5 p-4 md:p-6 rounded-lg border border-white/10">
                    <h4 className="text-white font-bold mb-1 md:mb-2 text-sm md:text-base">4. Marketing & Early Promotion</h4>
                    <p className="text-slate-400 text-xs md:text-sm">Promoted the school to relevant audiences to create awareness and support early student acquisition ahead of launch.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8 md:space-y-12">
              <div className="grid grid-cols-2 gap-3 md:gap-4">
                <div className="col-span-2 h-48 md:h-64 lg:h-80 bg-slate-800 rounded-xl overflow-hidden relative shadow-lg border border-white/10 flex-shrink-0">
                  <Image src="/images/culinary-1.jpeg" alt="Culinary Academy Setup" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
                  <div className="absolute bottom-2 md:bottom-4 left-2 md:left-4 bg-[#0A1128]/90 backdrop-blur px-3 md:px-4 py-1 md:py-2 text-[8px] md:text-[10px] lg:text-xs text-white uppercase tracking-widest rounded shadow-lg border border-white/10 z-10">Business Space Established</div>
                </div>
                <div className="h-32 md:h-48 lg:h-56 bg-slate-800 rounded-xl overflow-hidden relative shadow-lg border border-white/10 flex-shrink-0">
                  <Image src="/images/culinary-2.jpeg" alt="Culinary Training Action" fill className="object-cover" sizes="(max-width: 1024px) 50vw, 25vw" />
                </div>
                <div className="h-32 md:h-48 lg:h-56 bg-slate-800 rounded-xl overflow-hidden relative shadow-lg border border-white/10 flex-shrink-0">
                  <Image src="/images/culinary-3.jpeg" alt="Virtual Training Prep" fill className="object-cover" sizes="(max-width: 1024px) 50vw, 25vw" />
                </div>
              </div>

              <div className="bg-[#D4AF37] text-[#0A1128] p-6 md:p-8 rounded-xl shadow-2xl">
                <h3 className="text-xl md:text-2xl font-serif font-black mb-3 md:mb-4">The Outcome</h3>
                <ul className="space-y-2 md:space-y-3 font-sans font-medium text-xs md:text-sm lg:text-base">
                  <li className="flex items-start gap-2 md:gap-3"><span className="mt-0.5">✔</span> Fully functional business space established.</li>
                  <li className="flex items-start gap-2 md:gap-3"><span className="mt-0.5">✔</span> Virtual training system successfully implemented.</li>
                  <li className="flex items-start gap-2 md:gap-3"><span className="mt-0.5">✔</span> Students enrolled ahead of official class launch.</li>
                  <li className="flex items-start gap-2 md:gap-3"><span className="mt-0.5">✔</span> Private tutoring sessions initiated prior to full rollout.</li>
                </ul>
              </div>

              <div className="bg-white/5 border border-white/10 p-6 md:p-8 rounded-xl relative">
                <span className="material-symbols-outlined text-[#D4AF37] absolute top-4 md:top-6 right-4 md:right-6 opacity-30 text-4xl md:text-5xl">format_quote</span>
                <p className="text-slate-300 italic font-serif text-base md:text-lg leading-relaxed relative z-10">
                  "Everything is running smoothly so far. The setup has been effective, and we’ve already started getting students for private sessions."
                </p>
                <div className="mt-4 md:mt-6 border-t border-white/10 pt-4 relative z-10">
                   <p className="text-[#D4AF37] font-bold text-xs md:text-sm uppercase tracking-widest">Culinary Professional</p>
                   <p className="text-slate-500 text-[10px] md:text-xs uppercase tracking-widest">Academy Founder & Client</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- OUR OTHER PROJECTS --- */}
      <section id="projects" className="bg-[#050814] py-16 md:py-24 px-6 md:px-12 border-t border-white/5">
        <div className="max-w-[1920px] mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-3 md:mb-4">Other Projects</h2>
            <p className="text-[#D4AF37] uppercase tracking-widest font-bold text-xs md:text-sm lg:text-base">Turning Ideas into Results.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 max-w-6xl mx-auto">
            <div className="bg-[#0A1128] p-4 md:p-6 rounded-lg border-t-4 border-[#D4AF37] flex flex-col shadow-xl hover:-translate-y-1 transition-transform duration-300">
              <div className="relative w-full h-48 md:h-64 lg:h-72 mb-4 md:mb-6 rounded-md overflow-hidden flex-shrink-0">
                 <Image src="/images/eastercamp-2026.jpeg" alt="Easter Camp" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
              </div>
              <h3 className="text-lg md:text-xl lg:text-2xl font-serif font-bold text-white mb-2">Easter Camp Project</h3>
              <p className="text-xs md:text-sm text-slate-400 mb-4 font-sans flex-grow">A structured program focused on mentorship, leadership, and personal development.</p>
              <div className="bg-white/5 p-3 md:p-4 rounded-md mt-auto">
                <p className="text-[10px] md:text-xs text-slate-300 mb-1"><strong>Our Role:</strong> Project Leadership & Execution</p>
                <p className="text-[10px] md:text-xs text-[#D4AF37]"><strong>Outcome:</strong> Highly organized, impactful program delivery.</p>
              </div>
            </div>

            <div className="bg-[#0A1128] p-4 md:p-6 rounded-lg border-t-4 border-white/20 flex flex-col shadow-xl hover:-translate-y-1 transition-transform duration-300">
              <div className="relative w-full h-48 md:h-64 lg:h-72 mb-4 md:mb-6 rounded-md overflow-hidden flex-shrink-0">
                 <Image src="/images/summercamp-1.jpeg" alt="Summer Camp" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
              </div>
              <h3 className="text-lg md:text-xl lg:text-2xl font-serif font-bold text-white mb-2">Summer Camp Program</h3>
              <p className="text-xs md:text-sm text-slate-400 mb-4 font-sans flex-grow">A seasonal development camp designed to engage and mentor young boys through structured activities.</p>
              <div className="bg-white/5 p-3 md:p-4 rounded-md mt-auto">
                <p className="text-[10px] md:text-xs text-slate-300 mb-1"><strong>Our Role:</strong> Event Planning & Coordination</p>
                <p className="text-[10px] md:text-xs text-[#D4AF37]"><strong>Outcome:</strong> Improved participant learning experience.</p>
              </div>
            </div>

            <div className="bg-[#0A1128] p-4 md:p-6 rounded-lg border-t-4 border-white/20 flex flex-col shadow-xl hover:-translate-y-1 transition-transform duration-300">
              <div className="relative w-full h-48 md:h-64 lg:h-72 mb-4 md:mb-6 rounded-md overflow-hidden flex-shrink-0">
                 <Image src="/images/boystomen.jpeg" alt="Boys to Men Club" fill className="object-cover object-top" sizes="(max-width: 768px) 100vw, 50vw" />
              </div>
              <h3 className="text-lg md:text-xl lg:text-2xl font-serif font-bold text-white mb-2">Boys to Men Club</h3>
              <p className="text-xs md:text-sm text-slate-400 mb-4 font-sans flex-grow">An ongoing mentorship initiative focused on guiding young boys into responsible young men.</p>
              <div className="bg-white/5 p-3 md:p-4 rounded-md mt-auto">
                <p className="text-[10px] md:text-xs text-slate-300 mb-1"><strong>Our Role:</strong> Program Coordination</p>
                <p className="text-[10px] md:text-xs text-[#D4AF37]"><strong>Outcome:</strong> Consistent engagement and positive impact.</p>
              </div>
            </div>

            <div className="bg-[#0A1128] p-4 md:p-6 rounded-lg border-t-4 border-white/20 flex flex-col shadow-xl hover:-translate-y-1 transition-transform duration-300">
              <div className="relative w-full h-48 md:h-64 lg:h-72 mb-4 md:mb-6 rounded-md overflow-hidden flex-shrink-0">
                 <Image src="/images/kingscrown-hub.jpeg" alt="Apprenticeship HUB" fill className="object-cover object-top" sizes="(max-width: 768px) 100vw, 50vw" />
              </div>
              <h3 className="text-lg md:text-xl lg:text-2xl font-serif font-bold text-white mb-2">Apprenticeship H.U.B</h3>
              <p className="text-xs md:text-sm text-slate-400 mb-4 font-sans flex-grow">A skill-development initiative aimed at equipping young individuals with practical knowledge and growth opportunities.</p>
              <div className="bg-white/5 p-3 md:p-4 rounded-md mt-auto">
                <p className="text-[10px] md:text-xs text-slate-300 mb-1"><strong>Our Role:</strong> Project Support & Coordination</p>
                <p className="text-[10px] md:text-xs text-[#D4AF37]"><strong>Outcome:</strong> Enhanced skill acquisition and youth empowerment.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER & CONTACT --- */}
      <footer id="contact" className="bg-[#0A1128] text-white pt-16 md:pt-24 pb-8 md:pb-12 border-t border-[#D4AF37]/20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 px-6 md:px-12 max-w-[1920px] mx-auto">
          
          <div className="space-y-6 md:space-y-8 bg-white/5 p-6 md:p-10 rounded-xl border border-white/10 shadow-2xl">
            <div>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif font-extrabold text-white mb-2">Let’s partner to deliver results.</h2>
              <p className="text-slate-400 font-sans text-xs md:text-sm lg:text-base">Available for projects, consulting, and strategic collaborations.</p>
              <p className="text-[#D4AF37] font-bold mt-2 md:mt-4 italic text-xs md:text-sm lg:text-base">If you’re looking for a more structured, reliable approach to executing your projects, we’d be glad to support you.</p>
            </div>
            
            <form action="https://api.web3forms.com/submit" method="POST" className="space-y-3 md:space-y-4">
              <input type="hidden" name="access_key" value="87a35a50-2058-4970-af16-76c4c8d6a2f7" />
              <input type="hidden" name="subject" value="New Executive Inquiry from P.G.F. Website" />
              <input type="hidden" name="from_name" value="P.G.F. Automated System" />
              <input type="hidden" name="replyto" value="email" />
              <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                <input type="text" name="name" required placeholder="Your Name" className="w-full bg-[#050814] border border-white/10 rounded-sm px-3 md:px-4 py-2 md:py-3 text-xs md:text-sm text-white focus:outline-none focus:border-[#D4AF37] transition-colors" />
                <input type="email" name="email" required placeholder="Your Email" className="w-full bg-[#050814] border border-white/10 rounded-sm px-3 md:px-4 py-2 md:py-3 text-xs md:text-sm text-white focus:outline-none focus:border-[#D4AF37] transition-colors" />
              </div>
              <textarea name="message" required placeholder="Tell us about your project..." rows={4} className="w-full bg-[#050814] border border-white/10 rounded-sm px-3 md:px-4 py-2 md:py-3 text-xs md:text-sm text-white focus:outline-none focus:border-[#D4AF37] transition-colors resize-none"></textarea>
              
              <button type="submit" className="w-full bg-[#D4AF37] text-[#0A1128] font-sans font-bold uppercase tracking-widest px-4 md:px-6 py-3 md:py-4 text-xs md:text-sm rounded-sm hover:bg-white transition-all duration-300">
                Send Message
              </button>
            </form>
          </div>

          <div className="space-y-6 md:space-y-8 lg:justify-self-end lg:pt-8 w-full md:w-auto">
            <h4 className="font-sans font-bold text-xs md:text-sm uppercase tracking-[0.2em] text-[#D4AF37] border-b border-white/10 pb-3 md:pb-4">Direct Contact</h4>
            <ul className="space-y-4 md:space-y-6">
              <li>
                <a href="mailto:pgfconsultant01@gmail.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 md:gap-4 group cursor-pointer w-full p-2 rounded-lg hover:bg-white/5 transition-colors">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-[#D4AF37] group-hover:scale-110 transition-all flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-5 md:w-5 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-[10px] md:text-xs text-slate-500 uppercase tracking-widest font-bold mb-0.5 md:mb-1">Email</p>
                    <p className="text-sm md:text-base lg:text-lg font-sans text-white group-hover:text-[#D4AF37] transition-colors truncate">pgfconsultant01@gmail.com</p>
                  </div>
                </a>
              </li>

              <li>
                <a href="https://wa.me/2348056712983" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 md:gap-4 group cursor-pointer w-full p-2 rounded-lg hover:bg-white/5 transition-colors">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-[#D4AF37] group-hover:scale-110 transition-all flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-5 md:w-5 text-[#D4AF37]" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 0C5.385 0 0 5.383 0 12.029c0 2.124.553 4.195 1.604 6.014L.161 24l6.105-1.6c1.768.96 3.754 1.468 5.765 1.468 6.646 0 12.031-5.385 12.031-12.031C24.062 5.385 18.677 0 12.031 0zm.019 22.105c-1.921 0-3.802-.508-5.45-1.468l-3.828 1.004.996-3.801c-1.049-1.688-1.604-3.662-1.604-5.704 0-5.632 4.582-10.216 10.218-10.216 5.636 0 10.218 4.584 10.218 10.216 0 5.634-4.582 10.218-10.218 10.218z" /></svg>
                  </div>
                  <div>
                    <p className="text-[10px] md:text-xs text-slate-500 uppercase tracking-widest font-bold mb-0.5 md:mb-1">WhatsApp</p>
                    <p className="text-sm md:text-base lg:text-lg font-sans text-white group-hover:text-[#D4AF37] transition-colors">+234 8056712983</p>
                  </div>
                </a>
              </li>

              <li>
                <a href="https://linkedin.com/in/precious-gift-fortune" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 md:gap-4 group cursor-pointer w-full p-2 rounded-lg hover:bg-white/5 transition-colors">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-[#D4AF37] group-hover:scale-110 transition-all flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-5 md:w-5 text-[#D4AF37]" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                  </div>
                  <div>
                    <p className="text-[10px] md:text-xs text-slate-500 uppercase tracking-widest font-bold mb-0.5 md:mb-1">LinkedIn</p>
                    <p className="text-sm md:text-base lg:text-lg font-sans text-white group-hover:text-[#D4AF37] transition-colors">Precious Gift Fortune</p>
                  </div>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-[1920px] mx-auto px-6 md:px-12 mt-16 md:mt-24">
          <div className="pt-6 md:pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
            <p className="text-slate-500 text-[10px] md:text-xs font-sans tracking-widest uppercase">
              © 2026 P.G.F. Consulting. All rights reserved.
            </p>
            <p className="text-slate-500 text-[10px] md:text-xs font-sans tracking-widest uppercase opacity-80">
              Designed by <span className="text-slate-300">Dominae Studios</span>
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}