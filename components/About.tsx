
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 md:py-40 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="relative aspect-[4/5] overflow-hidden group">
            <img 
              src="https://i.ibb.co/hFMchMyG/tr.jpg" 
              alt="Maged Ahmed" 
              className="w-full h-full object-cover grayscale brightness-110 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[1.5s] ease-out"
            />
            <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          </div>
          
          <div className="space-y-10 reveal-obs">
            <div className="space-y-6">
              <h2 className="text-[10px] tracking-[0.5em] uppercase font-bold text-gray-300">Philosophy</h2>
              <p className="text-3xl md:text-5xl font-serif leading-[1.2] text-gray-900 italic">
                Crafting <span className="text-black font-normal not-italic">precision</span> through digital artistry and structural integrity.
              </p>
            </div>
            
            <p className="text-base md:text-lg text-gray-500 leading-relaxed font-light">
              As a graduate of <span className="text-black font-medium">Applied Art</span> specializing in Metallic Furniture, 
              my work bridges the gap between raw industrial production and high-fidelity 
              architectural visualization. Every pixel is rendered with manufacturing in mind.
            </p>

            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-gray-100">
               <div className="space-y-2">
                  <h4 className="font-bold uppercase text-[9px] tracking-widest text-gray-400">Education</h4>
                  <p className="text-sm font-medium">Metallic Furniture & Decor</p>
                  <p className="text-[10px] text-gray-400">Project Degree: A+</p>
               </div>
               <div className="space-y-2">
                  <h4 className="font-bold uppercase text-[9px] tracking-widest text-gray-400">Expertise</h4>
                  <p className="text-sm font-medium">3D Visualization</p>
                  <p className="text-[10px] text-gray-400">CGI & Furniture Rescaling</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
