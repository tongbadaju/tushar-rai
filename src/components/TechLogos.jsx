import React from 'react';
import { skills } from '../content';

export default function TechLogos() {
  return (
    <div className="flex flex-wrap items-center gap-5 sm:gap-8">
      {skills.map((skill) => (
        <a
          key={skill.name}
          href={skill.site || '#'}
          target={skill.site ? '_blank' : '_self'}
          rel="noopener noreferrer"
          title={skill.name}
          aria-label={skill.name}
          className="inline-flex items-center justify-center opacity-75 hover:opacity-100 hover:scale-110 hover:-translate-y-1 transition-all duration-300 ease-[var(--ease-editorial)]"
        >
          <img
            src={skill.icon}
            alt={skill.name}
            width="28"
            height="28"
            loading="lazy"
            className="w-6 h-6 sm:w-7 sm:h-7 object-contain"
          />
        </a>
      ))}
    </div>
  );
}
