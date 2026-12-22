import React from 'react';
import { skills } from '../content';

// Helper to map tech stack strings to skill objects (icon + name)
const getTechSkill = (techName) => {
  const normalizedTech = techName.toLowerCase().trim();

  // Direct match
  const skill = skills.find(s => s.name.toLowerCase() === normalizedTech);
  if (skill) return skill;

  // Partial match
  const partial = skills.find(s => normalizedTech.includes(s.name.toLowerCase()));
  return partial || null;
};

export default function ProjectCard({ work, reverse = false, index = 0, animateOnMount = false }) {
  const techList = work.techStack.split(',').map(t => t.trim());
  const displayIndex = String(index + 1).padStart(2, '0');

  return (
    <div
      className={`${animateOnMount ? 'animate-fade-in' : 'reveal'} group relative grid md:grid-cols-2 gap-8 lg:gap-16 items-center`}
      style={animateOnMount ? { animationDuration: '0.45s' } : undefined}
    >
      {/* Background Glow */}
      <div
        className={`absolute top-1/2 -translate-y-1/2 ${
          reverse ? 'right-0 translate-x-1/4' : 'left-0 -translate-x-1/4'
        } w-96 h-96 bg-[var(--color-primary)]/5 blur-[100px] rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700`}
      />

      {/* Image Section */}
      <div className={`relative ${reverse ? 'md:order-2' : ''}`}>
        {work.demo ? (
          <a
            href={work.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="block relative rounded-2xl overflow-hidden border border-white/10 group-hover:border-[var(--color-primary)]/40 transition-all duration-500 group/img shadow-2xl cursor-pointer"
            tabIndex={-1}
            aria-label={`Visit ${work.title}`}
          >
            {/* Subtle gradient overlay with floating pill on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity duration-500 z-10 flex items-center justify-center">
              <span className="px-4 py-2 rounded-full bg-black/80 backdrop-blur-md border border-[var(--color-primary)]/30 text-xs font-semibold tracking-wider text-[var(--color-primary)] transform translate-y-2 group-hover/img:translate-y-0 opacity-0 group-hover/img:opacity-100 transition-all duration-300 shadow-lg">
                VIEW PROJECT ↗
              </span>
            </div>

            <img
              src={work.image}
              alt={work.title}
              loading="lazy"
              decoding="async"
              className="w-full aspect-[16/10] object-cover transform transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </a>
        ) : (
          <div className="relative rounded-2xl overflow-hidden border border-white/10 group-hover:border-white/20 transition-all duration-500 shadow-2xl">
            <img
              src={work.image}
              alt={work.title}
              loading="lazy"
              decoding="async"
              className="w-full aspect-[16/10] object-cover transform transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
          </div>
        )}
      </div>

      {/* Content Section */}
      <div
        className={`relative z-10 space-y-6 ${
          reverse ? 'md:order-1 md:text-right' : ''
        }`}
      >
        {/* Large faded index number for visual depth */}
        <span
          className={`hidden md:block absolute -top-12 ${
            reverse ? 'right-0' : 'left-0'
          } text-8xl font-bold heading-text text-white/[0.05] pointer-events-none select-none leading-none`}
        >
          {displayIndex}
        </span>

        {/* Header: Year · Role */}
        <div className="space-y-3">
          <div
            className={`flex items-center gap-3 text-xs font-medium tracking-widest text-[var(--color-primary)] uppercase ${
              reverse ? 'md:justify-end' : ''
            }`}
          >
            <span>{work.year}</span>
            <span className="w-1 h-1 rounded-full bg-current" />
            <span>{work.role}</span>
          </div>

          {/* Title */}
          <h3 className="text-3xl md:text-4xl font-bold heading-text text-white group-hover:text-[var(--color-primary)] transition-colors duration-300">
            {work.title}
          </h3>
        </div>

        {/* Description */}
        <p className="text-[var(--text-secondary)] leading-relaxed text-sm md:text-base">
          {work.description}
        </p>

        {/* Tech Stack Pills: icon + name */}
        <div
          className={`flex flex-wrap gap-2 items-center pt-2 ${
            reverse ? 'md:justify-end' : ''
          }`}
        >
          {techList.map((tech, i) => {
            const skill = getTechSkill(tech);
            return (
              <span
                key={i}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border border-white/10 bg-white/5 text-[var(--text-secondary)] hover:border-[var(--color-primary)]/30 hover:text-white transition-all duration-300"
              >
                {skill?.icon && (
                  <img
                    src={skill.icon}
                    alt={tech}
                    className="w-3.5 h-3.5 object-contain"
                  />
                )}
                {tech}
              </span>
            );
          })}
        </div>

        {/* Links */}
        <div
          className={`flex items-center gap-5 pt-4 ${
            reverse ? 'md:justify-end' : ''
          }`}
        >
          {work.demo && (
            <a
              href={work.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[var(--color-primary)] border-b border-[var(--color-primary)] pb-0.5 hover:opacity-80 transition-opacity"
            >
              <span className="font-semibold text-sm tracking-wide">VISIT SITE</span>
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                className="w-4 h-4"
              >
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </a>
          )}

          {work.github && (
            <a
              href={work.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white border-b border-white pb-0.5 hover:text-[var(--color-primary)] hover:border-[var(--color-primary)] transition-all"
            >
              <span className="font-semibold text-sm tracking-wide">Source Code</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
