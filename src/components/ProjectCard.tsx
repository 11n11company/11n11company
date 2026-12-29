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
  onOpenDetail?: (project: ProjectItem) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onOpenDetail }) => {
  return (
    <div
      onClick={() => onOpenDetail?.(project)}
      className="group flex flex-col cursor-pointer transition-all duration-500"
    >
      {/* Project Image Container */}
      <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#121216] border border-[#22222A] group-hover:border-[#C9A96E]/50 mb-5 transition-colors duration-500">
        <img
          src={project.imageUrl}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out opacity-95 group-hover:opacity-100"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/60 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-500" />
        <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#070709]/80 backdrop-blur-md border border-[#2E2E38] text-[10px] font-mono tracking-widest text-[#C9A96E]">
          {project.id} — {project.year}
        </div>
      </div>

      {/* Project Meta / Content */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          {/* Small Category Tags */}
          <div className="flex flex-wrap items-center gap-2 mb-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] uppercase font-sans tracking-[0.18em] text-[#C9A96E]/80 font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Project Title */}
          <h3 className="font-serif-editorial text-2xl sm:text-[26px] text-[#F5F2EB] font-normal leading-snug group-hover:text-[#DFC28B] transition-colors">
            {project.title}
          </h3>

          {/* Project Description */}
          <p className="font-sans text-xs text-[#A19E95] leading-relaxed mt-1.5 font-normal line-clamp-2">
            {project.description}
          </p>
        </div>

        {/* Visit Button with Arrow */}
        {project.link ? (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="group/btn inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#2E2E38] bg-[#141419] text-xs font-sans font-medium text-[#F5F2EB] hover:bg-[#C9A96E] hover:border-[#C9A96E] hover:text-[#070709] transition-all duration-300 shrink-0 select-none mt-1"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] uppercase tracking-wider font-medium">Visit</span>
            <ArrowUpRight size={13} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-300" />
          </a>
        ) : (
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#2E2E38] bg-[#141419] text-xs font-sans font-medium text-[#F5F2EB] group-hover:bg-[#C9A96E] group-hover:border-[#C9A96E] group-hover:text-[#070709] transition-all duration-300 shrink-0 select-none mt-1">
            <span className="text-[11px] uppercase tracking-wider font-medium">Visit</span>
            <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
          </div>
        )}
      </div>
    </div>
  );
};
