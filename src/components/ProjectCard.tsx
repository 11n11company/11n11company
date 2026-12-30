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
        className="group grid grid-cols-1 lg:grid-cols-12 bg-white border border-[#EFECE4] hover:border-[#C5A56A]/60 rounded-[32px] overflow-hidden cursor-pointer transition-all duration-500 shadow-[0_24px_60px_-18px_rgba(28,25,19,0.10)] hover:shadow-[0_32px_70px_-18px_rgba(28,25,19,0.16)]"
      >
        {/* Image Side */}
        <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto overflow-hidden bg-[#F3F0E8]">
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            loading="lazy"
          />
          <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-[#EDE8DC] text-[10px] font-mono tracking-widest text-[#A38348] shadow-sm">
            FEATURED — {project.id} / {project.year}
          </div>
        </div>

        {/* Content Side */}
        <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-4">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] uppercase font-sans tracking-[0.18em] text-[#A38348] border border-[#EAE2D0] bg-[#FAF8F3] px-3 py-1 rounded-full font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h3 className="font-serif-editorial text-3xl sm:text-4xl text-[#181714] font-normal leading-tight group-hover:text-[#A38348] transition-colors mb-4">
              {project.title}
            </h3>

            <p className="font-sans text-xs sm:text-sm text-[#5C5850] leading-relaxed font-normal">
              {project.description}
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-[#F2EFE8] flex items-center justify-between gap-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8F8A7F]">
              {project.category}
            </span>

            {project.link ? (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="group/btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C5A56A] text-white text-[11px] font-semibold uppercase tracking-[0.12em] hover:bg-[#B59458] transition-all duration-300 shadow-[0_8px_20px_-6px_rgba(197,165,106,0.5)] shrink-0"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-white" />
                <span>Visit Live</span>
                <ArrowUpRight size={13} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs font-sans uppercase tracking-wider text-[#A38348]">
                <span>Inspect</span>
                <ArrowUpRight size={13} />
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
      className="group flex flex-col bg-white border border-[#EFECE4] hover:border-[#C5A56A]/60 rounded-[28px] overflow-hidden cursor-pointer transition-all duration-500 shadow-[0_20px_50px_-18px_rgba(28,25,19,0.08)] hover:shadow-[0_28px_60px_-18px_rgba(28,25,19,0.14)]"
    >
      {/* Project Image Container */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F3F0E8] border-b border-[#F2EFE8]">
        <img
          src={project.imageUrl}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
        />
        <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-[#EDE8DC] text-[10px] font-mono tracking-widest text-[#A38348] shadow-sm">
          {project.id} — {project.year}
        </div>
      </div>

      {/* Project Meta / Content */}
      <div className="p-7 sm:p-8 flex items-start justify-between gap-4 flex-1">
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-2.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] uppercase font-sans tracking-[0.18em] text-[#A38348] font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          <h3 className="font-serif-editorial text-2xl sm:text-[28px] text-[#181714] font-normal leading-snug group-hover:text-[#A38348] transition-colors">
            {project.title}
          </h3>

          <p className="font-sans text-xs text-[#5C5850] leading-relaxed mt-2 font-normal line-clamp-2">
            {project.description}
          </p>
        </div>

        {project.link ? (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="group/btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#E9E4D8] bg-[#FAF9F6] text-xs font-sans font-semibold text-[#181714] hover:bg-[#C5A56A] hover:border-[#C5A56A] hover:text-white transition-all duration-300 shrink-0 select-none mt-1"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] uppercase tracking-wider font-semibold">Visit</span>
            <ArrowUpRight size={13} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-300" />
          </a>
        ) : (
          <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#E9E4D8] bg-[#FAF9F6] text-xs font-sans font-semibold text-[#181714] group-hover:bg-[#C5A56A] group-hover:border-[#C5A56A] group-hover:text-white transition-all duration-300 shrink-0 select-none mt-1">
            <span className="text-[10px] uppercase tracking-wider font-semibold">Visit</span>
            <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
          </div>
        )}
      </div>
    </div>
  );
};
