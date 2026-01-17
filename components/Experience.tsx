
import React from 'react';
import { EXPERIENCES } from '../constants';

const Experience: React.FC = () => {
  return (
    <section id="work" className="py-24 md:py-40 bg-white text-black overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-24 animate-fadeInUp flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <h2 className="text-[11px] tracking-[0.5em] uppercase font-bold text-gray-300 mb-6">Work History</h2>
            <h3 className="text-5xl md:text-8xl font-serif italic leading-none text-gray-900">Career Path</h3>
          </div>
          <div className="w-20 h-[1px] bg-black/10 hidden md:block mb-4"></div>
        </div>

        <div className="space-y-32 md:space-y-48">
          {EXPERIENCES.map((exp, idx) => (
            <div 
              key={exp.id} 
              className="group grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24"
            >
              {/* Left Column: Timeline & Company */}
              <div className="lg:col-span-5">
                <div className="sticky top-32 space-y-8">
                  <div className="flex items-center gap-6">
                    <p className="text-gray-400 font-mono text-xs tracking-widest uppercase">{exp.period}</p>
                    <div className="h-px flex-1 bg-gray-100 group-hover:bg-black/10 transition-colors"></div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="text-4xl md:text-5xl font-serif italic leading-tight text-gray-800 group-hover:text-black transition-colors">{exp.company}</h4>
                    <p className="text-gray-400 text-[10px] tracking-[0.2em] uppercase font-bold">{exp.location}</p>
                  </div>
                  
                  {exp.isHighlight && (
                    <div className="inline-flex items-center gap-3 px-4 py-2 bg-gray-50 border border-gray-100 rounded-full">
                      <span className="w-1.5 h-1.5 bg-black rounded-full animate-pulse"></span>
                      <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Current Chapter</span>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Right Column: Role & Responsibilities */}
              <div className="lg:col-span-7 space-y-12">
                <div className="space-y-8">
                  <h5 className="text-2xl md:text-3xl font-medium tracking-tight uppercase text-gray-900 border-b border-gray-50 pb-8">{exp.role}</h5>
                  
                  {exp.description && (
                    <ul className="space-y-8">
                      {exp.description.map((item, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-8 group/item">
                          <span className="text-[10px] font-mono text-gray-300 pt-2 transition-colors group-hover/item:text-black">0{dIdx + 1}</span>
                          <span className="text-gray-500 leading-relaxed text-lg md:text-xl font-light group-hover/item:text-gray-800 transition-colors">{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="flex flex-wrap gap-4 pt-6">
                  {exp.category.map(tag => (
                    <span key={tag} className="text-[10px] border border-gray-100 px-5 py-2.5 text-gray-400 uppercase tracking-[0.3em] bg-gray-50 rounded-sm hover:border-black/20 hover:text-black transition-all">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Footer Callout */}
        <div className="mt-40 p-12 md:p-24 bg-gray-50 border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="max-w-2xl text-center md:text-left space-y-6">
              <h4 className="text-4xl md:text-5xl font-serif italic text-gray-900">Education & Mentorship</h4>
              <p className="text-gray-500 leading-relaxed text-lg font-light">
                Sharing expertise through <span className="text-black italic font-medium">Design Way Academy</span>, 
                bridging technical software mastery with creative industrial application since 2018.
              </p>
            </div>
            <a 
              href="https://www.behance.net/magedahmed2" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group relative px-12 py-6 bg-black text-white text-[11px] uppercase tracking-[0.4em] font-bold transition-all hover:bg-gray-800 active:scale-95 shadow-lg"
            >
              <span className="relative z-10 flex items-center gap-6">
                Behance Portfolio
                <span className="text-2xl group-hover:translate-x-3 transition-transform duration-500">→</span>
              </span>
            </a>
        </div>
      </div>
    </section>
  );
};

export default Experience;
