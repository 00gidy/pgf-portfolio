"use client";

import React from 'react';

export const ImageSlider = () => {
  // Ripped out the stock images and replaced them with YOUR actual project assets
  const images = [
    "/images/eastercamp.jpeg",
    "/images/boystomen.jpeg",
    "/images/kingscrown-hub.jpeg",
    "/images/summercamp-1.jpeg",
    "/images/eastercamp-2026.jpeg" // Adding the 2026 version if you have it in your folder
  ];

  // Tripling the array so the infinite loop never breaks even on ultra-wide monitors
  const duplicatedImages = [...images, ...images, ...images];

  return (
    <>
      <style>{`
        @keyframes scroll-right {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); } /* Adjusted for the tripled array */
        }
        .infinite-scroll {
          animation: scroll-right 25s linear infinite;
        }
        .infinite-scroll:hover {
          animation-play-state: paused;
        }
        .scroll-container {
          mask: linear-gradient(90deg, transparent 0%, black 10%, black 90%, transparent 100%);
          -webkit-mask: linear-gradient(90deg, transparent 0%, black 10%, black 90%, transparent 100%);
        }
      `}</style>
      
      <div className="w-full relative overflow-hidden flex items-center justify-center py-10 bg-transparent">
        <div className="relative z-10 w-full flex items-center justify-center">
          <div className="scroll-container w-full max-w-[100vw]">
            <div className="infinite-scroll flex gap-6 w-max px-6">
              {duplicatedImages.map((image, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 w-64 h-48 md:w-80 md:h-60 lg:w-96 lg:h-72 rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.3)] border border-white/5 transition-all duration-500 hover:scale-105 hover:border-[#D4AF37]/50 hover:shadow-[0_15px_40px_rgba(212,175,55,0.2)] cursor-pointer"
                >
                  {/* Using standard img tag here to bypass Next.js aggressive image optimization which can sometimes cause slider lag */}
                  <img
                    src={image}
                    alt={`PGF Project Logistics ${index}`}
                    className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-500"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};