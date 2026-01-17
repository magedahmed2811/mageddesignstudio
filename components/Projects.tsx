
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { PROJECTS } from '../constants';
import { ProjectItem } from '../types';

const SkeletonProjectCard: React.FC<{ delay: number }> = ({ delay }) => (
  <div 
    className="animate-pulse flex flex-col space-y-6 opacity-0 animate-fadeIn mb-16 md:mb-20" 
    style={{ animationDelay: `${delay}ms`, animationFillMode: 'forwards' }}
  >
    <div className="aspect-video bg-gray-100 rounded-sm w-full"></div>
    <div className="space-y-4">
      <div className="h-2 bg-gray-100 w-20 rounded"></div>
      <div className="h-8 bg-gray-100 w-1/2 rounded"></div>
    </div>
  </div>
);

const LazyImage: React.FC<{ src: string; alt: string; className: string; style?: React.CSSProperties }> = ({ src, alt, className, style }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  
  return (
    <div className={`relative w-full h-full overflow-hidden ${!isLoaded ? 'bg-gray-50' : ''}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setIsLoaded(true)}
        className={`${className} transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
        style={style}
      />
    </div>
  );
};

const ProjectDetailModal: React.FC<{ project: ProjectItem; onNext: () => void; onPrev: () => void; onClose: () => void }> = ({ project, onNext, onPrev, onClose }) => {
  const galleryImages = useMemo(() => Array.from(new Set([project.image, ...(project.gallery || [])])), [project]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = 'auto'; };
  }, []);

  const scrollToImage = (index: number) => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const targetScroll = index * container.offsetWidth;
      container.scrollTo({ left: targetScroll, behavior: 'smooth' });
      setCurrentIdx(index);
    }
  };

  const nextImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    const next = (currentIdx + 1) % galleryImages.length;
    scrollToImage(next);
  };

  const prevImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    const prev = (currentIdx - 1 + galleryImages.length) % galleryImages.length;
    scrollToImage(prev);
  };

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const index = Math.round(container.scrollLeft / container.offsetWidth);
      if (index !== currentIdx) {
        setCurrentIdx(index);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-[200] bg-white overflow-y-auto animate-fadeIn" onClick={onClose}>
      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-32" onClick={e => e.stopPropagation()}>
        <button 
          onClick={onClose} 
          className="fixed top-6 right-6 lg:top-10 lg:right-10 z-[210] p-4 bg-gray-50 rounded-full hover:bg-gray-100 transition-all shadow-sm"
          aria-label="Close"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12" /></svg>
        </button>

        <div className="grid grid-cols-1 gap-12 md:gap-16">
          <div className="space-y-6 md:space-y-8 text-center max-w-4xl mx-auto pt-8">
            <div className="flex items-center justify-center gap-4 md:gap-6">
              <span className="text-[9px] md:text-[11px] tracking-[0.4em] uppercase font-bold text-gray-400">{project.year}</span>
              <div className="w-8 md:w-12 h-px bg-gray-200"></div>
              <span className="text-[9px] md:text-[11px] tracking-[0.4em] uppercase font-bold text-gray-400">{project.category}</span>
            </div>
            <h3 className="text-3xl sm:text-5xl md:text-8xl font-serif italic leading-tight text-gray-900">{project.title}</h3>
            <p className="text-lg md:text-xl text-gray-500 font-light max-w-2xl mx-auto italic">{project.description}</p>
          </div>

          <div className="relative group/carousel">
            <div 
              ref={scrollContainerRef}
              onScroll={handleScroll}
              className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar bg-gray-50 border border-black/5 shadow-sm aspect-video w-full cursor-grab active:cursor-grabbing"
            >
              {galleryImages.map((img, i) => (
                <div key={i} className="flex-shrink-0 w-full h-full snap-center">
                  <img 
                    src={img} 
                    alt={`${project.title} - ${i}`} 
                    className="w-full h-full object-cover pointer-events-none" 
                  />
                </div>
              ))}
            </div>

            {galleryImages.length > 1 && (
              <>
                <button 
                  onClick={prevImg}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-4 bg-white/10 backdrop-blur-md text-white rounded-full opacity-0 group-hover/carousel:opacity-100 hover:bg-white/20 transition-all duration-300 hidden md:block"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M15 19l-7-7 7-7" /></svg>
                </button>
                <button 
                  onClick={nextImg}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-4 bg-white/10 backdrop-blur-md text-white rounded-full opacity-0 group-hover/carousel:opacity-100 hover:bg-white/20 transition-all duration-300 hidden md:block"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 5l7 7-7 7" /></svg>
                </button>
              </>
            )}
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center py-12 md:py-16 border-t border-gray-100 gap-10 md:gap-12">
            <button onClick={onPrev} className="group flex items-center gap-6 md:gap-8 w-full sm:w-auto justify-start">
              <span className="text-2xl md:text-4xl group-hover:-translate-x-2 transition-transform duration-500">←</span>
              <div className="text-left">
                <span className="block text-[9px] uppercase tracking-widest text-gray-400 mb-1">Previous Project</span>
                <span className="text-xl md:text-2xl font-serif italic">Back</span>
              </div>
            </button>
            <button onClick={onNext} className="group flex items-center gap-6 md:gap-8 w-full sm:w-auto justify-end">
              <div className="text-right">
                <span className="block text-[9px] uppercase tracking-widest text-gray-400 mb-1">Next Project</span>
                <span className="text-xl md:text-2xl font-serif italic">Next Case</span>
              </div>
              <span className="text-2xl md:text-4xl group-hover:translate-x-2 transition-transform duration-500">→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const [isLoading, setIsLoading] = useState(false);
  const [renderKey, setRenderKey] = useState(0);

  const categories = useMemo(() => ['All', 'Interior Design', 'Furniture Design', 'Kitchen Design', '3D Visualization'], []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter(p => {
      if (activeFilter === '3D Visualization' && (p.category === 'Interior Rendering' || p.category === '3D Visualization')) return true;
      return p.category === activeFilter;
    });
  }, [activeFilter]);

  const handleFilterChange = (cat: string) => {
    if (cat === activeFilter) return;
    setIsLoading(true);
    setActiveFilter(cat);
    setRenderKey(prev => prev + 1);
    setTimeout(() => setIsLoading(false), 300);
  };

  const handleNextProject = () => {
    const idx = filteredProjects.findIndex(p => p.id === selectedProject?.id);
    setSelectedProject(filteredProjects[(idx + 1) % filteredProjects.length]);
  };

  const handlePrevProject = () => {
    const idx = filteredProjects.findIndex(p => p.id === selectedProject?.id);
    setSelectedProject(filteredProjects[(idx - 1 + filteredProjects.length) % filteredProjects.length]);
  };

  return (
    <section id="projects" className="py-20 md:py-48 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 md:mb-32 text-center reveal-obs">
          <h2 className="text-[9px] md:text-[11px] tracking-[0.5em] uppercase font-bold text-gray-400 mb-4 md:mb-6">Portfolio</h2>
          <h3 className="text-4xl sm:text-6xl md:text-[10rem] font-serif italic leading-none tracking-tighter">Gallery</h3>
        </div>

        <div className="flex overflow-x-auto no-scrollbar md:justify-center gap-8 md:gap-12 mb-16 md:mb-24 reveal-obs -mx-6 px-6">
          {categories.map((cat) => (
            <button
              key={cat} 
              onClick={() => handleFilterChange(cat)}
              className={`text-[10px] md:text-[11px] uppercase tracking-[0.3em] font-bold transition-all duration-500 relative py-4 whitespace-nowrap ${activeFilter === cat ? 'text-black' : 'text-gray-300 hover:text-black'}`}
            >
              {cat}
              {activeFilter === cat && <span className="absolute bottom-1 left-0 w-full h-[1px] md:h-[2px] bg-black"></span>}
            </button>
          ))}
        </div>

        <div key={renderKey} className="space-y-16 md:space-y-48">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, idx) => <SkeletonProjectCard key={idx} delay={idx * 100} />)
          ) : (
            filteredProjects.map((project, idx) => (
              <div 
                key={project.id} 
                className="group flex flex-col reveal-obs cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="aspect-video overflow-hidden relative bg-gray-50 mb-6 md:mb-10 border border-black/5 shadow-sm">
                  <LazyImage src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-[3s] ease-out group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-700"></div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 md:gap-6 px-1 md:px-4">
                  <div className="space-y-2 md:space-y-4 max-w-2xl">
                    <div className="flex items-center gap-3 md:gap-4">
                      <span className="text-[8px] md:text-[10px] text-gray-400 uppercase tracking-[0.3em] font-bold">{project.category}</span>
                      <div className="w-6 md:w-8 h-px bg-gray-200"></div>
                      <span className="text-[8px] md:text-[10px] text-gray-400 uppercase tracking-[0.3em] font-bold">{project.year}</span>
                    </div>
                    <h4 className="text-3xl sm:text-4xl md:text-6xl font-serif text-gray-900 italic leading-tight group-hover:text-black transition-colors">{project.title}</h4>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {selectedProject && (
        <ProjectDetailModal 
          project={selectedProject} 
          onNext={handleNextProject}
          onPrev={handlePrevProject}
          onClose={() => setSelectedProject(null)} 
        />
      )}
    </section>
  );
};

export default Projects;