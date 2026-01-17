
import React, { useEffect, useRef, useState } from 'react';
import { SKILLS } from '../constants';

const SkillItem: React.FC<{ name: string; delay: number }> = ({ name, delay }) => {
  return (
    <div 
      className="flex items-center gap-4 group transition-all duration-700 animate-fadeInUp"
      style={{ animationDelay: `${delay}ms` }}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-black/10 group-hover:bg-black group-hover:scale-125 transition-all"></span>
      <span className="text-lg md:text-xl font-light text-gray-700 group-hover:text-black group-hover:translate-x-1 transition-all">
        {name}
      </span>
    </div>
  );
};

const Skills: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section id="skills" ref={sectionRef} className="py-24 md:py-48 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20 md:mb-32 animate-fadeInUp text-center">
          <h2 className="text-[9px] md:text-[10px] tracking-[0.6em] uppercase font-bold text-gray-400 mb-6">Technical Proficiency</h2>
          <h3 className="text-5xl md:text-8xl font-serif italic leading-none">Toolbox & Programs</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-24 gap-y-20 md:gap-y-32">
          {SKILLS.map((category, idx) => (
            <div 
              key={idx} 
              className="space-y-10 animate-fadeInUp" 
              style={{ animationDelay: `${idx * 150}ms` }}
            >
              <div className="flex items-center gap-6">
                <h4 className="text-[11px] tracking-[0.4em] uppercase font-bold text-black whitespace-nowrap">
                  {category.title}
                </h4>
                <div className="h-px w-full bg-gray-100"></div>
              </div>
              <div className="grid grid-cols-1 gap-y-5">
                {category.skills.map((skill, sIdx) => (
                  <SkillItem 
                    key={sIdx} 
                    name={skill.name} 
                    delay={(idx * 150) + (sIdx * 50)}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-32 md:mt-48 relative">
          <div className="absolute inset-0 bg-gray-50 -mx-10 scale-y-110"></div>
          <div className="relative p-12 md:p-20 border-l-[1px] border-black/10">
            <p className="text-2xl md:text-4xl text-gray-800 leading-tight font-serif italic">
              "Integrating high-fidelity visualization with modern AI workflows to redefine architectural storytelling and industrial design precision."
            </p>
            <div className="mt-10 flex items-center gap-6">
              <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-gray-400">Studio Established 2018</span>
              <div className="w-12 h-px bg-gray-200"></div>
              <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-gray-400">Cairo • Egypt</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
