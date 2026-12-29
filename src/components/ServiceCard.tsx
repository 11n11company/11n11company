import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  number?: string;
  tag?: string;
  className?: string;
  onSelect?: () => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  icon,
  title,
  description,
  number,
  tag,
  className = '',
  onSelect,
}) => {
  return (
    <div
      onClick={onSelect}
      className={`group relative overflow-hidden bg-[#0E0E12] border border-[#22222A] rounded-2xl p-8 sm:p-10 flex flex-col justify-between transition-all duration-500 hover:border-[#C9A96E]/60 hover:bg-[#141419] hover:shadow-[0_24px_60px_-15px_rgba(201,169,110,0.12)] cursor-pointer ${className}`}
    >
      {/* Subtle hover corner glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 w-48 h-48 rounded-full bg-[radial-gradient(circle,rgba(201,169,110,0.12)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      />

      <div className="flex items-start justify-between mb-10 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 flex items-center justify-center rounded-xl border border-[#C9A96E]/30 bg-[#C9A96E]/10 text-[#C9A96E] group-hover:bg-[#C9A96E] group-hover:text-[#070709] transition-all duration-300">
            {icon}
          </div>
          {tag && (
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A19E95] border border-[#22222A] bg-[#141419] px-3 py-1 rounded-full">
              {tag}
            </span>
          )}
        </div>
        {number && (
          <span className="font-serif-editorial text-2xl text-[#6E6B64] group-hover:text-[#C9A96E] transition-colors">
            {number}
          </span>
        )}
      </div>

      <div className="relative z-10">
        <h3 className="font-serif-editorial text-2xl sm:text-3xl text-[#F5F2EB] font-normal tracking-tight mb-3 group-hover:text-[#DFC28B] transition-colors">
          {title}
        </h3>

        <p className="font-sans text-xs sm:text-[13px] text-[#A19E95] leading-relaxed font-normal max-w-lg">
          {description}
        </p>
      </div>

      <div className="relative z-10 mt-8 pt-5 border-t border-[#22222A] group-hover:border-[#C9A96E]/25 flex items-center justify-between text-xs font-sans font-medium text-[#F5F2EB] tracking-wider uppercase transition-colors">
        <span className="group-hover:text-[#C9A96E] transition-colors">Start With This</span>
        <ArrowRight
          size={14}
          className="group-hover:translate-x-1.5 transition-transform duration-300 text-[#C9A96E]"
        />
      </div>
    </div>
  );
};
