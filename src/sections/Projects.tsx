import React, { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProjectCard, ProjectItem } from '../components/ProjectCard';

import oxentraImg from '../assets/projects/oxentra-pharma.png';
import pattyImg from '../assets/projects/patty-project.png';
import fastrackImg from '../assets/projects/fastrack-eduhub.png';
import slideSocietyImg from '../assets/projects/slide-society.jpg';
import serisHubImg from '../assets/projects/seris-hub.jpg';
import eightItCafeImg from '../assets/projects/8itcafe.jpg';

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
    {
      id: '04',
      title: 'SlideSociety',
      category: 'Automotive & E-Commerce',
      tags: ['E-Commerce', 'Sim Racing Configurator'],
      description:
        'High-octane sim racing cockpit storefront featuring custom P1-X setup building, accessories, and bundle experiences.',
      imageUrl: slideSocietyImg,
      year: '2026',
      link: 'https://slidesociety.vercel.app/',
    },
    {
      id: '05',
      title: "Seri's Hub",
      category: 'Food & Bakery',
      tags: ['E-Commerce', 'Brand Flagship'],
      description:
        'Artisan desserts and classic cookies digital storefront designed to blend warmth, craft, and effortless online ordering.',
      imageUrl: serisHubImg,
      year: '2026',
      link: 'https://seri-s-hub-web.vercel.app/',
    },
    {
      id: '06',
      title: '8itcafe',
      category: 'Cafe & Hospitality',
      tags: ['Brand Flagship', 'Franchise Platform'],
      description:
        'A bold coffee brand experience showcasing signature brews, menu discovery, craft stories, and franchise inquiries.',
      imageUrl: eightItCafeImg,
      year: '2026',
      link: 'https://8it-cafe-website.vercel.app/',
    },
    {
      id: '05',
      title: "Seri's Hub",
      category: 'Food & Bakery',
      tags: ['E-Commerce', 'Brand Flagship'],
      description:
        'Artisan desserts and classic cookies digital storefront designed to blend warmth, craft, and effortless online ordering.',
      imageUrl: serisHubImg,
      year: '2026',
    },
    {
      id: '06',
      title: '8itcafe',
      category: 'Cafe & Hospitality',
      tags: ['Brand Flagship', 'Franchise Platform'],
      description:
        'A bold coffee brand experience showcasing signature brews, menu discovery, craft stories, and franchise inquiries.',
      imageUrl: eightItCafeImg,
      year: '2026',
    },
  ];

  const [featuredProject, ...secondaryProjects] = projectsData;

  return (
    <section id="projects" className="py-24 sm:py-32 bg-[#F7F8FA] border-t border-[#E6E8ED]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between mb-14 gap-6"
        >
          <div>
            <span className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#0A0A0C] block mb-3">
              Selected Work
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-[#0A0A0C] tracking-tight leading-tight">
              Real businesses.{' '}
              <span className="text-[#0A0A0C]">Real products.</span>
            </h2>
          </div>

          <div>
            <a
              href="#contact"
              className="group inline-flex items-center text-xs font-bold uppercase tracking-[0.14em] text-[#0A0A0C] hover:text-[#0A0A0C] transition-colors pb-1 border-b-2 border-[#0A0A0C]"
            >
              <span>View All Projects</span>
              <ArrowRight
                size={14}
                className="ml-2 text-[#0A0A0C] group-hover:translate-x-1 transition-transform duration-300"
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

        {/* Projects Gallery Below (2x2 Grid) */}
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
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A0A0C]/55 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white max-w-2xl w-full p-8 sm:p-10 rounded-3xl border border-[#E6E8ED] shadow-[0_32px_80px_-16px_rgba(10,10,12,0.3)] relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-2 rounded-full text-[#7A7E89] hover:text-[#0A0A0C] hover:bg-[#F7F8FA] transition-colors"
                aria-label="Close project detail"
              >
                <X size={20} />
              </button>
              <div className="aspect-[3/2] w-full overflow-hidden rounded-2xl bg-[#F7F8FA] mb-6 border border-[#E6E8ED]">
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex gap-3 mb-2">
                {selectedProject.tags.map((t) => (
                  <span key={t} className="text-[11px] uppercase tracking-[0.14em] font-bold text-[#0A0A0C]">
                    {t}
                  </span>
                ))}
              </div>
              <h3 className="font-display text-3xl font-extrabold text-[#0A0A0C] mb-3 tracking-tight">
                {selectedProject.title}
              </h3>
              <p className="font-sans text-sm text-[#525560] leading-relaxed">
                {selectedProject.description}
              </p>
              {selectedProject.link && (
                <div className="mt-6 pt-5 border-t border-[#F0F1F5] flex justify-end">
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0A0A0C] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#27272A] transition-all duration-300 shadow-[0_10px_24px_-6px_rgba(10,10,12,0.45)]"
                  >
                    <span>Visit Live Website</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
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
