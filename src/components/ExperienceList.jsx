import React from 'react';
import { experiences, education } from '../content';

export default function ExperienceList({ animateReveal = false }) {
  const rowClass = `grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-7 sm:py-8 border-b border-[var(--border-hairline)]${
    animateReveal ? ' reveal' : ''
  }`;

  return (
    <div className="border-t border-[var(--border-hairline)]">
      {experiences.map((exp) => (
        <div key={`${exp.title}-${exp.date}`} className={rowClass}>
          <div className="md:col-span-3">
            <p className="text-xs sm:text-sm font-medium text-[var(--ink-secondary)] tabular-nums">
              {exp.date}
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-[-0.02em] text-[var(--ink-primary)]">
              {exp.title}
            </h3>
            {exp.organization && (
              <p className="text-xs sm:text-sm text-[var(--ink-secondary)] mt-1">
                {exp.organization}
              </p>
            )}
          </div>

          <div className="md:col-span-5">
            {exp.description && (
              <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                {exp.description}
              </p>
            )}
            {exp.bullets.length > 0 && (
              <ul className="list-disc ml-4 space-y-1.5 text-sm text-[var(--ink-secondary)] leading-relaxed">
                {exp.bullets.map((bullet, i) => (
                  <li key={i}>{bullet}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}

      {education.map((edu) => (
        <div key={`${edu.degree}-${edu.date}`} className={rowClass}>
          <div className="md:col-span-3">
            <p className="text-xs sm:text-sm font-medium text-[var(--ink-secondary)] tabular-nums">
              {edu.date}
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-[-0.02em] text-[var(--ink-primary)]">
              {edu.degree}
            </h3>
          </div>

          <div className="md:col-span-5">
            <p className="text-sm text-[var(--ink-secondary)]">{edu.institution}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
