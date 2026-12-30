import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  imageUrl: string;
  year: string;
  link?: string;
}

interface ProjectCardProps {
  project: ProjectItem;
  featured?: boolean;
  onOpenDetail?: (project: ProjectItem) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  featured = false,
  onOpenDetail,
}) => {
  if (featured) {
    return (
      <div
        onClick={() => onOpenDetail?.(project)}
        className="group grid grid-cols-1 lg:grid-cols-12 bg-white border border-[#E6E8ED] hover:border-[#0A0A0C] rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 shadow-[0_14px_38px_-16px_rgba(10,10,12,0.09)] hover:shadow-[0_24px_54px_-16px_rgba(10,10,12,0.14)]"
      >
        <div className="lg:col-span-7 relative bg-[#F7F8FA] p-6 sm:p-8 flex items-center justify-center">
          <div className="relative w-full overflow-hidden rounded-xl shadow-[0_12px_32px_-12px_rgba(10,10,12,0.18)]">
            <img
              src={project.imageUrl}
              alt={project.title}
              className="w-full h-auto block object-contain group-hover:scale-[1.03] transition-transform duration-700 ease-out"
              loading="lazy"
            />
          </div>
          <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md border border-[#E6E8ED] text-[10px] font-bold tracking-widest text-[#0A0A0C] shadow-sm">
            {project.id} — {project.year}
          </div>
        </div>

        <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-4">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-sans font-semibold text-[#0A0A0C] border border-[#E4E4E7] bg-[#F4F4F5] px-3 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h3 className="font-display text-3xl sm:text-4xl text-[#0A0A0C] font-extrabold leading-tight tracking-tight group-hover:text-[#0A0A0C] transition-colors mb-4">
              {project.title}
            </h3>

            <p className="font-sans text-sm text-[#525560] leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-[#F0F1F5] flex items-center justify-between gap-4">
            <span className="font-sans text-xs font-medium text-[#7A7E89]">
              {project.category}
            </span>

            {project.link ? (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="group/btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0A0A0C] text-white text-xs font-semibold hover:bg-[#27272A] transition-all duration-300 shrink-0 shadow-[0_10px_24px_-8px_rgba(10,10,12,0.45)]"
              >
                <span>Visit Live</span>
                <ArrowUpRight size={14} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A0A0C]">
                <span>Inspect</span>
                <ArrowUpRight size={14} />
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={() => onOpenDetail?.(project)}
      className="group flex flex-col bg-white border border-[#E6E8ED] hover:border-[#0A0A0C] rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 shadow-[0_12px_32px_-16px_rgba(10,10,12,0.08)] hover:shadow-[0_22px_48px_-16px_rgba(10,10,12,0.14)]"
    >
      <div className="relative w-full bg-[#F7F8FA] p-5 sm:p-6 border-b border-[#F0F1F5] flex items-center justify-center">
        <div className="relative w-full overflow-hidden rounded-xl shadow-[0_12px_32px_-12px_rgba(10,10,12,0.16)]">
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-auto block object-contain group-hover:scale-[1.03] transition-transform duration-700 ease-out"
            loading="lazy"
          />
        </div>
        <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md border border-[#E6E8ED] text-[10px] font-bold tracking-widest text-[#0A0A0C] shadow-sm">
          {project.id} — {project.year}
        </div>
      </div>

      <div className="p-7 flex items-start justify-between gap-4 flex-1">
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-2.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-sans font-semibold text-[#0A0A0C]"
              >
                {tag}
              </span>
            ))}
          </div>

          <h3 className="font-display text-2xl text-[#0A0A0C] font-bold leading-snug tracking-tight group-hover:text-[#0A0A0C] transition-colors">
            {project.title}
          </h3>

          <p className="font-sans text-xs sm:text-[13px] text-[#525560] leading-relaxed mt-2 line-clamp-2">
            {project.description}
          </p>
        </div>

        {project.link ? (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="group/btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#0A0A0C] bg-white text-xs font-sans font-semibold text-[#0A0A0C] hover:bg-[#0A0A0C] hover:border-[#0A0A0C] hover:text-white transition-all duration-300 shrink-0 select-none mt-1"
          >
            <span>Visit</span>
            <ArrowUpRight size={13} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-300" />
          </a>
        ) : (
          <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#0A0A0C] bg-white text-xs font-sans font-semibold text-[#0A0A0C] group-hover:bg-[#0A0A0C] group-hover:border-[#0A0A0C] group-hover:text-white transition-all duration-300 shrink-0 select-none mt-1">
            <span>Visit</span>
            <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
          </div>
        )}
      </div>
    </div>
  );
};
