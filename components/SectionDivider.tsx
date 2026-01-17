
import React from 'react';

interface SectionDividerProps {
  number: string;
}

const SectionDivider: React.FC<SectionDividerProps> = ({ number }) => {
  return (
    <div className="relative h-32 md:h-56 flex flex-col items-center justify-center overflow-hidden bg-white reveal-obs">
      {/* Centered Thin Vertical Line */}
      <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-black/[0.08] to-transparent"></div>
      
      {/* Minimalist Numbering with Serif Italic Font */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="bg-white px-6 py-2 flex flex-col items-center gap-2">
          <span className="text-[10px] md:text-[12px] font-serif italic text-gray-300 tracking-[0.5em]">
            {number}
          </span>
          <div className="w-1 h-1 rounded-full bg-black/5"></div>
        </div>
      </div>
    </div>
  );
};

export default SectionDivider;
