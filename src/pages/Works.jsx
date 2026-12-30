import React from 'react';
import { works } from '../content';
import ProjectCard from '../components/ProjectCard';
import SEO from '../components/SEO';

export default function Works() {
  return (
    <div className="bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <SEO
        title="Projects — Tushar Rai"
        description="A collection of projects built across front-end, back-end, and full-stack web development."
        name="Tushar Rai"
        type="website"
      />

      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-10 pt-8 pb-10 sm:pt-16 sm:pb-16">
        <p className="text-xs font-medium text-[var(--ink-secondary)] tabular-nums mb-3">
          (002) ARCHIVE
        </p>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6">
          <h1 className="font-display text-4xl sm:text-6xl lg:text-8xl font-extrabold uppercase leading-[0.95] tracking-[-0.03em] break-words">
            PROJECTS
          </h1>
          <p className="text-xs sm:text-sm font-medium text-[var(--ink-secondary)] tabular-nums whitespace-nowrap">
            {String(works.length).padStart(2, '0')} projects
          </p>
        </div>
      </section>

      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-10 pb-20">
        <div className="border-t border-[var(--border-hairline)]">
          {works.map((work, index) => (
            <div key={work.title} className="animate-fade-in">
              <ProjectCard work={work} index={index} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
