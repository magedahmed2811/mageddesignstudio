
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="relative pt-32 pb-12 bg-white border-t border-gray-100 overflow-hidden">
      {/* Background Decorative Element - Changed to White for consistency */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-white -z-0"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-start">
          
          {/* Left Side: Major CTA */}
          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-4">
              <span className="text-[10px] uppercase tracking-[0.6em] font-bold text-gray-400 block mb-4">Available for new projects</span>
              <h2 className="text-5xl md:text-8xl font-serif italic leading-[1.1] text-gray-900 tracking-tighter">
                Let's create <br /> something <span className="text-gray-300">extraordinary.</span>
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row gap-8 sm:gap-16 pt-8">
              <div className="space-y-4">
                <span className="text-[9px] uppercase tracking-[0.4em] font-bold text-gray-400">Direct Mail</span>
                <a 
                  href="mailto:magedahmedkamal@gmail.com" 
                  className="block text-xl md:text-2xl font-light hover:text-gray-500 transition-colors border-b border-black/5 pb-2"
                >
                  magedahmedkamal@gmail.com
                </a>
              </div>
              <div className="space-y-4">
                <span className="text-[9px] uppercase tracking-[0.4em] font-bold text-gray-400">Instant Message</span>
                <a 
                  href="https://wa.me/201069665899" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block text-xl md:text-2xl font-light text-[#25D366] hover:opacity-70 transition-opacity border-b border-black/5 pb-2 flex items-center gap-2"
                >
                  WhatsApp
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>
                </a>
              </div>
            </div>
          </div>

          {/* Right Side: Socials & Location */}
          <div className="lg:col-span-4 lg:col-start-9 space-y-16">
            <div className="space-y-8">
              <span className="text-[9px] uppercase tracking-[0.4em] font-bold text-gray-400">Social Connections</span>
              <ul className="space-y-6">
                <li>
                  <a href="https://www.behance.net/magedahmed2" target="_blank" rel="noopener noreferrer" className="group flex justify-between items-center text-sm uppercase tracking-widest font-bold border-b border-gray-50 pb-4 hover:border-black transition-all">
                    Behance <span className="opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
                  </a>
                </li>
                <li>
                  <a href="https://www.linkedin.com/in/magedahmed/" target="_blank" rel="noopener noreferrer" className="group flex justify-between items-center text-sm uppercase tracking-widest font-bold border-b border-gray-50 pb-4 hover:border-black transition-all">
                    LinkedIn <span className="opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
                  </a>
                </li>
                <li>
                  <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="group flex justify-between items-center text-sm uppercase tracking-widest font-bold border-b border-gray-50 pb-4 hover:border-black transition-all">
                    Instagram <span className="opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
                  </a>
                </li>
              </ul>
            </div>

            <div className="pt-8">
               <span className="text-[9px] uppercase tracking-[0.4em] font-bold text-gray-400 block mb-4">Location</span>
               <p className="text-sm font-medium text-gray-600">Based in Cairo, Egypt <br /> Working Worldwide</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-32 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6 text-[9px] text-gray-400 uppercase tracking-[0.3em] font-bold">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 bg-black text-white flex items-center justify-center text-[10px]">MA</div>
            <span>© 2024 MA Studio Design</span>
          </div>
          <div className="flex gap-8">
            <span className="hidden sm:inline">Interior & Furniture Specialist</span>
            <a href="#" className="hover:text-black transition-colors">Back to top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
