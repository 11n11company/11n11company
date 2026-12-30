import React, { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProjectCard, ProjectItem } from '../components/ProjectCard';

import oxentraImg from '../assets/projects/oxentra-pharma.png';
import pattyImg from '../assets/projects/patty-project.png';
import fastrackImg from '../assets/projects/fastrack-eduhub.png';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const projectsData: ProjectItem[] = [
    {
      id: '01',
      title: 'Oxentra Pharma',
      category: 'Healthcare & Pharma',
      tags: ['Healthcare', 'Web Experience'],
      description:
        'Delivering high-quality, reliable and affordable pharmaceutical products designed to support better health outcomes.',
      imageUrl: oxentraImg,
      year: '2025',
      link: 'https://www.oxentrapharma.com/',
    },
    {
      id: '02',
      title: 'Patty Project London',
      category: 'Food & Hospitality',
      tags: ['E-Commerce', 'Brand Flagship'],
      description:
        'London-made smash burgers and bold flavours paired with a sleek, high-impact digital ordering destination.',
      imageUrl: pattyImg,
      year: '2025',
      link: 'https://pattyproject.co.uk/',
    },
    {
      id: '03',
      title: 'Fastrack Edu Hub',
      category: 'EdTech & Learning',
      tags: ['EdTech', 'Certification Portal'],
      description:
        'A modern educational institution platform providing fast-track learning opportunities and recognized university certifications.',
      imageUrl: fastrackImg,
      year: '2026',
      link: 'https://www.fastrackeduhub.com/',
    },
  ];

  const [featuredProject, ...secondaryProjects] = projectsData;

  return (
    <section id="projects" className="py-24 sm:py-32 bg-[#F3F0E8] border-t border-[#E9E4D8]">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6"
        >
          <div>
            <span className="font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#A38348] block mb-3">
              SELECTED WORK
            </span>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-[#181714] tracking-tight leading-tight">
              Real businesses.
              <br />
              <span className="italic font-light text-[#C5A56A]">Real products.</span>
            </h2>
          </div>

          <div>
            <a
              href="#contact"
              className="group inline-flex items-center text-xs font-semibold uppercase tracking-[0.16em] text-[#181714] hover:text-[#A38348] transition-colors pb-1 border-b border-[#C5A56A]"
            >
              <span>View All Projects</span>
              <ArrowRight
                size={14}
                className="ml-2 text-[#C5A56A] group-hover:translate-x-1 transition-transform duration-300"
              />
            </a>
          </div>
        </motion.div>

        {/* Featured Full-Width Case Study */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8"
        >
          <ProjectCard
            project={featuredProject}
            featured
            onOpenDetail={(p) => setSelectedProject(p)}
          />
        </motion.div>

        {/* 2-Column Gallery Below */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {secondaryProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectCard
                project={project}
                onOpenDetail={(p) => setSelectedProject(p)}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Detail Lightbox */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#181714]/45 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white max-w-2xl w-full p-8 sm:p-10 rounded-[32px] border border-[#EFECE4] shadow-[0_32px_80px_-16px_rgba(28,25,19,0.28)] relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-2 rounded-full text-[#8F8A7F] hover:text-[#181714] hover:bg-[#FAF9F6] transition-colors"
                aria-label="Close project detail"
              >
                <X size={20} />
              </button>
              <div className="aspect-[3/2] w-full overflow-hidden rounded-2xl bg-[#F3F0E8] mb-6 border border-[#EDE8DC]">
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex gap-3 mb-2">
                {selectedProject.tags.map((t) => (
                  <span key={t} className="text-[10px] tracking-[0.2em] uppercase font-mono text-[#A38348]">
                    {t}
                  </span>
                ))}
              </div>
              <h3 className="font-serif-editorial text-3xl font-normal text-[#181714] mb-3">
                {selectedProject.title}
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[#5C5850] leading-relaxed">
                {selectedProject.description}
              </p>
              {selectedProject.link && (
                <div className="mt-6 pt-5 border-t border-[#F0ECE3] flex justify-end">
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C5A56A] text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#B59458] transition-all duration-300 shadow-[0_10px_24px_-6px_rgba(197,165,106,0.5)]"
                  >
                    <span>Visit Live Website</span>
                    <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform duration-300" />
                  </a>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
