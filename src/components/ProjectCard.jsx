import React, { useState } from 'react';
import { skills } from '../content';

const getTechSkill = (techName) => {
  const normalized = techName.toLowerCase().trim();
  return (
    skills.find((s) => s.name.toLowerCase() === normalized) ||
    skills.find((s) => normalized.includes(s.name.toLowerCase())) ||
    null
  );
};

export default function ProjectCard({ work, index = 0 }) {
  const [imgError, setImgError] = useState(false);
  const techList = work.techStack.split(',').map((t) => t.trim());
  const isReversed = index % 2 === 1;

  const thumbnail = (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-elevated)] border border-[var(--border-hairline)] group-hover:border-[var(--border-strong)] transition-colors duration-300">
      {imgError ? (
        <div className="w-full h-full flex items-center justify-center text-xs uppercase tracking-widest text-[var(--ink-secondary)]">
          Preview unavailable
        </div>
      ) : (
        <>
          <img
            src={work.image}
            alt={work.title}
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.03]"
          />
          {work.demo && (
            <span
              aria-hidden="true"
              className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[var(--bg-canvas)] text-[var(--ink-primary)] border border-[var(--border-hairline)] flex items-center justify-center text-xs font-bold opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-[var(--ease-editorial)]"
            >
              ↗
            </span>
          )}
        </>
      )}
    </div>
  );

  return (
    <article className="group py-10 sm:py-12 border-b border-[var(--border-hairline)] last:border-b-0">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* 16:10 Project Thumbnail */}
        <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : ''}`}>
          {work.demo ? (
            <a
              href={work.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${work.title}`}
              className="block"
            >
              {thumbnail}
            </a>
          ) : (
            thumbnail
          )}
        </div>

        {/* Full Inline Project Details */}
        <div className={`lg:col-span-6 space-y-3.5 sm:space-y-4 min-w-0 ${isReversed ? 'lg:order-1' : ''}`}>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[var(--ink-secondary)] tabular-nums">
            <span>{String(index + 1).padStart(2, '0')}</span>
            <span className="uppercase tracking-[0.06em]">
              {work.role} · {work.year}
            </span>
          </div>

          <h3 className="font-display text-xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-[-0.02em] text-[var(--ink-primary)] break-words">
            {work.demo ? (
              <a
                href={work.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-70"
              >
                {work.title}
              </a>
            ) : (
              work.title
            )}
          </h3>

          <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
            {work.description}
          </p>

          <ul
            aria-label="Technologies used"
            className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1"
          >
            {techList.map((tech) => {
              const skill = getTechSkill(tech);
              return (
                <li
                  key={tech}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-secondary)]"
                >
                  {skill?.icon && (
                    <img
                      src={skill.icon}
                      alt=""
                      aria-hidden="true"
                      width="14"
                      height="14"
                      className="w-3.5 h-3.5 object-contain"
                    />
                  )}
                  <span>{tech}</span>
                </li>
              );
            })}
          </ul>

          {(work.demo || work.github) && (
            <div className="flex flex-wrap items-center gap-5 pt-2">
              {work.demo && (
                <a
                  href={work.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link editorial-link text-xs sm:text-sm font-medium text-[var(--ink-primary)] pb-0.5"
                >
                  <span>Live Demo</span>
                  <span aria-hidden="true" className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5">↗</span>
                </a>
              )}
              {work.github && (
                <a
                  href={work.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link editorial-link text-xs sm:text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] pb-0.5"
                >
                  <span>GitHub</span>
                  <span aria-hidden="true" className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5">↗</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
