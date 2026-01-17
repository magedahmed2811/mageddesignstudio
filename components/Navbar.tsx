
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Work', href: '#work' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${isScrolled ? 'bg-white/90 backdrop-blur-md py-4 border-b border-gray-100 shadow-sm' : 'bg-transparent py-8'}`}>
        <div className="absolute top-0 left-0 h-[2px] bg-black transition-all duration-150 ease-out" style={{ width: `${scrollProgress}%` }}></div>
        
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#" className="flex items-center gap-4 group">
            <div className="w-10 h-10 bg-black text-white flex items-center justify-center transition-transform duration-500 group-hover:scale-105 shrink-0">
              <span className="font-serif text-[13px] font-bold tracking-tight">MA</span>
            </div>
            <div className="flex items-center">
              <span className="text-sm md:text-base font-bold tracking-[0.2em] uppercase whitespace-nowrap leading-none border-l border-black/20 pl-4 py-1">
                Studio Design
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex gap-8 text-[10px] font-bold tracking-widest uppercase items-center">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="hover:text-gray-400 transition-colors relative group">
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-black transition-all group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 relative z-[110]"
            aria-label="Toggle Menu"
          >
            <div className="w-6 h-5 flex flex-col justify-between items-end">
              <span className={`h-[2px] bg-black transition-all duration-300 ${isMenuOpen ? 'w-6 rotate-45 translate-y-[9px]' : 'w-6'}`}></span>
              <span className={`h-[2px] bg-black transition-all duration-300 ${isMenuOpen ? 'opacity-0' : 'w-4'}`}></span>
              <span className={`h-[2px] bg-black transition-all duration-300 ${isMenuOpen ? 'w-6 -rotate-45 -translate-y-[9px]' : 'w-5'}`}></span>
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-[105] bg-white transition-all duration-700 ease-[cubic-bezier(0.16, 1, 0.3, 1)] ${isMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
        <div className="h-full flex flex-col justify-center items-center px-10 space-y-10">
          {navLinks.map((link, idx) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsMenuOpen(false)}
              className={`text-4xl sm:text-5xl font-serif italic hover:text-gray-400 transition-all duration-500 transform ${isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              {link.name}
            </a>
          ))}
          <div className="pt-10 border-t border-gray-100 w-full text-center">
            <p className="text-[10px] uppercase tracking-[0.4em] text-gray-400">Cairo • Egypt</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
