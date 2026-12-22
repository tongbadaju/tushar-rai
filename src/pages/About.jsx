import React from 'react'
import { profile, about, experiences, education } from '../content'
import SEO from '../components/SEO';

export default function About() {
  return (
    <div className="pt-16">
      <SEO 
        title="About | Tushar Rai" 
        description={about.shortDescription} 
        name={profile.name} 
        type="profile" 
      />

      {/* ── ABOUT HERO ── */}
      <section className="py-16 lg:py-24">
        {/* Big dramatic heading */}
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-7xl sm:text-8xl lg:text-9xl font-semibold heading-text leading-none animate-slide-up">
            <span className="bg-gradient-to-r from-[var(--color-primary)] via-[var(--color-accent-soft,var(--color-primary))] to-[var(--color-primary)] bg-clip-text text-transparent">
              ABOUT
            </span>
          </h1>
        </div>

        {/* Two-column intro */}
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 mt-10">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-16 animate-slide-up delay-1">
            {/* Left — short intro */}
            <p className="text-lg md:text-xl font-medium text-[var(--text-primary)] leading-relaxed text-balance">
              I am a front-end developer based in Sikkim,
              building accessible digital experiences with a focus on craft and detail.
            </p>

            {/* Right — description */}
            <p className="text-[var(--text-secondary)] text-sm md:text-base leading-relaxed">
              {about.description}
            </p>
          </div>
        </div>

        {/* Wide image with hover zoom */}
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 mt-12">
          <div className="relative rounded-2xl overflow-hidden group animate-fade-in delay-2 border border-white/10">
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)]/10 via-transparent to-transparent z-10 pointer-events-none" />
            <img
              className="w-full rounded-2xl transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              src="images/avatar-wide.avif"
              alt="Tushar Rai"
            />
          </div>
        </div>

        {/* Quick stats/details row */}
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 mt-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4 py-6 border-y border-white/10 text-center sm:text-left">
            <div>
              <p className="text-xs uppercase tracking-widest text-[var(--text-muted)] mb-1">Location</p>
              <p className="text-sm font-medium text-[var(--text-primary)]">{profile.location}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-[var(--text-muted)] mb-1">Education</p>
              <p className="text-sm font-medium text-[var(--text-primary)]">BTech in CSE (2021–2025)</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-[var(--text-muted)] mb-1">Status</p>
              <p className="text-sm font-medium text-[var(--color-primary)]">Available for work</p>
            </div>
          </div>
        </div>
      </section>

      {/* Gradient separator */}
      <div className="gradient-separator" />

      {/* ── EXPERIENCE SECTION ── */}
      <section className="py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-start max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Left heading */}
          <div className="space-y-2 md:sticky md:top-28 reveal">
            <p className="text-xs uppercase tracking-[0.25em] font-medium text-[var(--color-primary)]">Experience</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold heading-text">
              Where I've<br/>worked.
            </h2>
          </div>

          {/* Right timeline */}
          <div className="space-y-0">
            {experiences.map((exp, index) => {
              const isNotLast = index < experiences.length - 1;
              return (
                <div
                  key={index}
                  className="group relative flex gap-6 reveal"
                >
                  {/* Node & Connecting Line Column */}
                  <div className="relative flex flex-col items-center shrink-0 w-12">
                    {/* Vertical connecting line */}
                    {isNotLast && (
                      <div className="absolute top-12 bottom-0 w-[2px] bg-gradient-to-b from-white/20 via-white/10 to-white/10 group-hover:from-[var(--color-primary)]/50 transition-colors duration-300" />
                    )}

                    {/* Icon circle */}
                    <div className="relative z-10 w-12 h-12 rounded-full overflow-hidden bg-[var(--bg-card)] border border-white/15 flex items-center justify-center group-hover:border-[var(--color-primary)]/60 group-hover:shadow-[0_0_16px_rgba(211,233,122,0.3)] transition-all duration-300">
                      {exp.iconType === 'svg' ? (
                        <svg className="w-5 h-5 text-[var(--color-primary)]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 12h.01" />
                          <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                          <path d="M22 13a18.15 18.15 0 0 1-20 0" />
                          <rect width="20" height="14" x="2" y="6" rx="2" />
                        </svg>
                      ) : (
                        <img src={exp.icon} alt={exp.title} className="w-6 h-6 object-contain" />
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`pt-1.5 flex-1 ${isNotLast ? 'min-h-[125px] pb-10' : 'pb-0'}`}>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
                      <h3 className="font-semibold text-base text-white group-hover:text-[var(--color-primary)] transition-colors duration-300">{exp.title}</h3>
                      <p className="text-xs font-mono text-[var(--text-muted)] whitespace-nowrap">{exp.date}</p>
                    </div>

                    {exp.organization && (
                      <p className="text-sm text-[var(--color-primary)] font-medium mb-2">{exp.organization}</p>
                    )}

                    {exp.description && (
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{exp.description}</p>
                    )}

                    {exp.bullets.length > 0 && (
                      <ul className="list-disc ml-5 mt-3 space-y-1.5">
                        {exp.bullets.map((point, i) => (
                          <li key={i} className="text-sm text-[var(--text-secondary)] leading-relaxed">{point}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gradient separator */}
      <div className="gradient-separator" />

      {/* ── EDUCATION SECTION ── */}
      <section className="py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-start max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Left heading */}
          <div className="space-y-2 md:sticky md:top-28 reveal">
            <p className="text-xs uppercase tracking-[0.25em] font-medium text-[var(--color-primary)]">Education</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold heading-text">
              Academic<br/>background.
            </h2>
          </div>

          {/* Right timeline */}
          <div className="space-y-0">
            {education.map((edu, index) => {
              const isNotLast = index < education.length - 1;
              return (
                <div key={index} className="group relative flex gap-6 reveal">
                  {/* Node & Connecting Line Column */}
                  <div className="relative flex flex-col items-center shrink-0 w-12">
                    {/* Vertical connecting line */}
                    {isNotLast && (
                      <div className="absolute top-12 bottom-0 w-[2px] bg-gradient-to-b from-white/20 via-white/10 to-white/10 group-hover:from-[var(--color-primary)]/50 transition-colors duration-300" />
                    )}

                    <div className="relative z-10 w-12 h-12 rounded-full overflow-hidden bg-[var(--bg-card)] border border-white/15 flex items-center justify-center group-hover:border-[var(--color-primary)]/60 group-hover:shadow-[0_0_16px_rgba(211,233,122,0.3)] transition-all duration-300">
                      {edu.iconType === 'svg' ? (
                        <svg className="w-5 h-5 text-[var(--color-primary)]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                          <path d="M6 12v5c3 3 9 3 12 0v-5" />
                        </svg>
                      ) : (
                        <img src={edu.icon} alt={edu.institution} className="w-6 h-6 object-contain" />
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`pt-1.5 flex-1 ${isNotLast ? 'min-h-[125px] pb-10' : 'pb-0'}`}>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
                      <h3 className="font-semibold text-base text-white group-hover:text-[var(--color-primary)] transition-colors duration-300">{edu.degree}</h3>
                      <p className="text-xs font-mono text-[var(--text-muted)] whitespace-nowrap">{edu.date}</p>
                    </div>

                    <p className="text-sm text-[var(--color-primary)] font-medium">{edu.institution}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
