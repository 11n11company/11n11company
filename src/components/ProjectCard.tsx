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
        className="group grid grid-cols-1 lg:grid-cols-12 bg-[#0E0E12] border border-[#22222A] hover:border-[#C9A96E]/55 rounded-2xl overflow-hidden cursor-pointer transition-all duration-500"
      >
        {/* Image Side */}
        <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto overflow-hidden bg-[#141419]">
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out opacity-95 group-hover:opacity-100"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0E0E12]/60 hidden lg:block" />
          <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#070709]/85 backdrop-blur-md border border-[#2E2E38] text-[10px] font-mono tracking-widest text-[#C9A96E]">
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
                  className="text-[10px] uppercase font-sans tracking-[0.18em] text-[#C9A96E] border border-[#C9A96E]/30 bg-[#C9A96E]/10 px-2.5 py-1 rounded-full font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h3 className="font-serif-editorial text-3xl sm:text-4xl text-[#F5F2EB] font-normal leading-tight group-hover:text-[#DFC28B] transition-colors mb-4">
              {project.title}
            </h3>

            <p className="font-sans text-xs sm:text-sm text-[#A19E95] leading-relaxed font-normal">
              {project.description}
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-[#22222A] flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6E6B64]">
              {project.category}
            </span>

            {project.link ? (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="group/btn inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#C9A96E] text-[#070709] text-xs font-semibold uppercase tracking-wider hover:bg-[#DFC28B] transition-all duration-300"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#070709]" />
                <span>Visit Live</span>
                <ArrowUpRight size={13} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs font-sans uppercase tracking-wider text-[#C9A96E]">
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
      className="group flex flex-col bg-[#0E0E12] border border-[#22222A] hover:border-[#C9A96E]/55 rounded-2xl overflow-hidden cursor-pointer transition-all duration-500"
    >
      {/* Project Image Container */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#141419] border-b border-[#22222A]">
        <img
          src={project.imageUrl}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out opacity-95 group-hover:opacity-100"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E12]/70 via-transparent to-transparent opacity-60 group-hover:opacity-25 transition-opacity duration-500" />
        <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#070709]/85 backdrop-blur-md border border-[#2E2E38] text-[10px] font-mono tracking-widest text-[#C9A96E]">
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
                className="text-[10px] uppercase font-sans tracking-[0.18em] text-[#C9A96E]/90 font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          <h3 className="font-serif-editorial text-2xl sm:text-[28px] text-[#F5F2EB] font-normal leading-snug group-hover:text-[#DFC28B] transition-colors">
            {project.title}
          </h3>

          <p className="font-sans text-xs text-[#A19E95] leading-relaxed mt-2 font-normal line-clamp-2">
            {project.description}
          </p>
        </div>

        {project.link ? (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="group/btn inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#2E2E38] bg-[#141419] text-xs font-sans font-medium text-[#F5F2EB] hover:bg-[#C9A96E] hover:border-[#C9A96E] hover:text-[#070709] transition-all duration-300 shrink-0 select-none mt-1"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] uppercase tracking-wider font-medium">Visit</span>
            <ArrowUpRight size={13} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-300" />
          </a>
        ) : (
          <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#2E2E38] bg-[#141419] text-xs font-sans font-medium text-[#F5F2EB] group-hover:bg-[#C9A96E] group-hover:border-[#C9A96E] group-hover:text-[#070709] transition-all duration-300 shrink-0 select-none mt-1">
            <span className="text-[11px] uppercase tracking-wider font-medium">Visit</span>
            <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
          </div>
        )}
      </div>
    </div>
  );
};
