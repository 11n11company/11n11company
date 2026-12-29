import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  number?: string;
  onSelect?: () => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  icon,
  title,
  description,
  number,
  onSelect,
}) => {
  return (
    <div
      onClick={onSelect}
      className="group relative bg-[#0E0E12] border border-[#22222A] p-8 sm:p-9 flex flex-col justify-between transition-all duration-500 hover:border-[#C9A96E]/60 hover:bg-[#141419] hover:-translate-y-1 hover:shadow-[0_20px_50px_-15px_rgba(201,169,110,0.12)] cursor-pointer min-h-[330px]"
    >
      {/* Subtle corner accent */}
      <div className="flex items-start justify-between mb-8">
        <div className="w-12 h-12 flex items-center justify-center rounded-full border border-[#C9A96E]/30 bg-[#C9A96E]/10 text-[#C9A96E] group-hover:scale-110 group-hover:bg-[#C9A96E] group-hover:text-[#070709] transition-all duration-300">
          {icon}
        </div>
        {number && (
          <span className="font-mono text-[11px] tracking-[0.2em] text-[#6E6B64] group-hover:text-[#C9A96E] transition-colors">
            {number}
          </span>
        )}
      </div>

      <div>
        {/* Heading */}
        <h3 className="font-serif-editorial text-2xl sm:text-[26px] text-[#F5F2EB] font-normal tracking-tight mb-3 group-hover:text-[#DFC28B] transition-colors">
          {title}
        </h3>

        {/* Description */}
        <p className="font-sans text-xs text-[#A19E95] leading-relaxed font-normal">
          {description}
        </p>
      </div>

      {/* Footer link */}
      <div className="mt-8 pt-6 border-t border-[#22222A] group-hover:border-[#C9A96E]/25 flex items-center justify-between text-xs font-sans font-medium text-[#F5F2EB] tracking-wider uppercase transition-colors">
        <span className="group-hover:text-[#C9A96E] transition-colors">Learn More</span>
        <ArrowRight
          size={13}
          className="group-hover:translate-x-1.5 transition-transform duration-300 text-[#C9A96E]"
        />
      </div>
    </div>
  );
};
