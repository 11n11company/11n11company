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
      className={`group relative overflow-hidden bg-white border border-[#EFECE4] rounded-[28px] p-8 sm:p-10 flex flex-col justify-between transition-all duration-500 hover:border-[#C5A56A]/60 hover:-translate-y-1 shadow-[0_20px_50px_-18px_rgba(28,25,19,0.08)] hover:shadow-[0_28px_60px_-18px_rgba(28,25,19,0.14)] cursor-pointer ${className}`}
    >
      {/* Subtle hover corner glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 w-48 h-48 rounded-full bg-[radial-gradient(circle,rgba(197,165,106,0.12)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      />

      <div className="flex items-start justify-between mb-10 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 flex items-center justify-center rounded-2xl border border-[#EDE6D8] bg-[#FAF8F3] text-[#C5A56A] group-hover:bg-[#C5A56A] group-hover:text-white group-hover:border-[#C5A56A] transition-all duration-300">
            {icon}
          </div>
          {tag && (
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8F8A7F] border border-[#EDE8DC] bg-[#FAF9F6] px-3 py-1 rounded-full">
              {tag}
            </span>
          )}
        </div>
        {number && (
          <span className="font-serif-editorial text-2xl text-[#D0C9BA] group-hover:text-[#C5A56A] transition-colors">
            {number}
          </span>
        )}
      </div>

      <div className="relative z-10">
        <h3 className="font-serif-editorial text-2xl sm:text-3xl text-[#181714] font-normal tracking-tight mb-3 group-hover:text-[#A38348] transition-colors">
          {title}
        </h3>

        <p className="font-sans text-xs sm:text-[13px] text-[#5C5850] leading-relaxed font-normal max-w-lg">
          {description}
        </p>
      </div>

      <div className="relative z-10 mt-8 pt-5 border-t border-[#F2EFE8] group-hover:border-[#C5A56A]/30 flex items-center justify-between text-xs font-sans font-semibold text-[#181714] tracking-[0.12em] uppercase transition-colors">
        <span className="group-hover:text-[#A38348] transition-colors">Start With This</span>
        <ArrowRight
          size={14}
          className="group-hover:translate-x-1.5 transition-transform duration-300 text-[#C5A56A]"
        />
      </div>
    </div>
  );
};
