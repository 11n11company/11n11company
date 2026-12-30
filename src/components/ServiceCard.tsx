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
      className={`group relative overflow-hidden bg-white border border-[#E6E8ED] rounded-2xl p-8 sm:p-9 flex flex-col justify-between transition-all duration-300 hover:border-[#0A0A0C] hover:-translate-y-1 shadow-[0_12px_32px_-16px_rgba(10,10,12,0.08)] hover:shadow-[0_22px_48px_-16px_rgba(10,10,12,0.16)] cursor-pointer ${className}`}
    >
      <div className="flex items-start justify-between mb-9 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#F4F4F5] border border-[#E4E4E7] text-[#0A0A0C] group-hover:bg-[#0A0A0C] group-hover:text-white group-hover:border-[#0A0A0C] transition-all duration-300">
            {icon}
          </div>
          {tag && (
            <span className="font-sans text-[11px] font-semibold text-[#525560] border border-[#E6E8ED] bg-[#F7F8FA] px-3 py-1 rounded-full">
              {tag}
            </span>
          )}
        </div>
        {number && (
          <span className="font-display text-xl font-bold text-[#D4D7DF] group-hover:text-[#0A0A0C] transition-colors">
            {number}
          </span>
        )}
      </div>

      <div className="relative z-10">
        <h3 className="font-display text-2xl sm:text-[26px] text-[#0A0A0C] font-bold tracking-tight mb-3 group-hover:text-[#0A0A0C] transition-colors">
          {title}
        </h3>

        <p className="font-sans text-sm text-[#525560] leading-relaxed font-normal max-w-lg">
          {description}
        </p>
      </div>

      <div className="relative z-10 mt-8 pt-5 border-t border-[#F0F1F5] flex items-center justify-between text-xs font-sans font-bold text-[#0A0A0C] tracking-wider uppercase transition-colors">
        <span className="group-hover:text-[#0A0A0C] transition-colors">Start With This</span>
        <ArrowRight
          size={15}
          className="group-hover:translate-x-1.5 transition-transform duration-300 text-[#0A0A0C]"
        />
      </div>
    </div>
  );
};
