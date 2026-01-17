
import React, { useEffect, useState } from 'react';

const Hero: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center px-6 pt-20 overflow-hidden bg-white">
      {/* Decorative Background - Extremely Subtle as requested */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=2000" 
          alt="Bespoke Architecture" 
          className={`w-full h-full object-cover opacity-[0.02] grayscale transition-transform duration-[10s] ease-out ${isVisible ? 'scale-110' : 'scale-100'}`}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white"></div>
      </div>
      
      <div className="relative z-10 text-center max-w-5xl w-full flex flex-col items-center">
        {/* Top Label */}
        <div className="mb-12 md:mb-16 overflow-hidden">
          <p className={`text-[9px] md:text-[11px] tracking-[0.6em] md:tracking-[0.8em] uppercase font-bold text-gray-300 transition-all duration-1000 delay-100 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
            Fine Interior Architecture
          </p>
        </div>
        
        {/* Main Brand Logo - Staggered Appearance */}
        <div className="flex flex-col items-center mb-12 md:mb-16 w-full">
          <div className="flex items-center gap-4 md:gap-10">
            <h1 className={`text-6xl sm:text-8xl md:text-[11rem] font-serif leading-none tracking-tighter text-black transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              MA
            </h1>
            <div className={`w-[1px] bg-black/10 self-center transition-all duration-[1.5s] delay-500 ${isVisible ? 'h-12 sm:h-20 md:h-40 opacity-100' : 'h-0 opacity-0'}`}></div>
            <h2 className={`text-3xl sm:text-5xl md:text-[7.5rem] font-serif italic leading-none tracking-tight text-gray-800 transition-all duration-1000 delay-400 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              Studio
            </h2>
          </div>
          
          <div className="w-full flex justify-center mt-2 md:mt-4 overflow-hidden">
            <h3 className={`text-[10px] md:text-lg tracking-[1.5em] md:tracking-[3.5em] uppercase font-light text-black mr-[-1.5em] md:mr-[-3.5em] transition-all duration-1000 delay-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
              Design
            </h3>
          </div>
        </div>
        
        {/* Description Tagline */}
        <div className="max-w-2xl mx-auto mb-16 md:mb-20 overflow-hidden">
          <p className={`text-[9px] md:text-xs tracking-[0.3em] md:tracking-[0.5em] text-gray-400 uppercase leading-loose transition-all duration-1000 delay-900 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
            Bespoke <span className="text-black">Visualization</span> <span className="mx-2 opacity-20">•</span> 
            Furniture <span className="text-black">Scalability</span> <span className="mx-2 opacity-20">•</span> 
            Spatial <span className="text-black">Curation</span>
          </p>
        </div>
        
        {/* Interactions */}
        <div className={`flex flex-col sm:flex-row gap-8 sm:gap-16 justify-center items-center transition-all duration-1000 delay-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <a href="#projects" className="group relative text-[10px] md:text-[11px] uppercase tracking-[0.4em] font-bold text-black pb-2 overflow-hidden">
            Selected Works
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-black translate-x-[-105%] group-hover:translate-x-0 transition-transform duration-500"></div>
          </a>
          <a href="#work" className="group relative text-[10px] md:text-[11px] uppercase tracking-[0.4em] font-bold text-gray-300 hover:text-black transition-colors pb-2">
            Experience
            <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-black group-hover:w-full transition-all duration-500"></div>
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className={`absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 transition-opacity duration-1000 delay-[1.5s] ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <span className="text-[7px] md:text-[8px] uppercase tracking-[0.4em] text-gray-300">Explore</span>
        <div className="w-[1px] h-8 md:h-12 bg-gray-100 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-black -translate-y-full animate-[heroLine_3s_infinite]"></div>
        </div>
      </div>

      <style>{`
        @keyframes heroLine {
          0% { transform: translateY(-100%); }
          50% { transform: translateY(0); }
          100% { transform: translateY(100%); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
