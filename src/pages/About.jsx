import React from 'react';
import { profile, about } from '../content';
import TechLogos from '../components/TechLogos';
import ExperienceList from '../components/ExperienceList';
import SEO from '../components/SEO';

export default function About() {
  return (
    <div className="bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <SEO
        title="About — Tushar Rai"
        description={about.shortDescription}
        name={profile.name}
        type="profile"
      />

      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-10 pt-8 pb-12 sm:pt-16 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-6 animate-slide-up">
            <div>
              <p className="text-xs font-medium text-[var(--ink-secondary)] tabular-nums mb-3">
                (003) PROFILE
              </p>
              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase leading-[0.95] tracking-[-0.03em]">
                ABOUT ME
              </h1>
            </div>

            <p className="text-lg sm:text-xl font-semibold leading-snug text-[var(--ink-primary)]">
              I&apos;m {profile.name}, a full-stack web developer based in {profile.location}, India.
            </p>
            <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
              {about.description}
            </p>
            <div className="pt-1">
              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-[var(--ink-primary)] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.06em] text-[var(--ink-primary)] hover:bg-[var(--ink-primary)] hover:text-[var(--bg-canvas)]"
              >
                <span>Resume</span>
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 animate-scale-in delay-1">
            <div className="aspect-[16/9] w-full overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-elevated)]">
              <img
                src="images/avatar-wide.avif"
                alt="Tushar Rai"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
        <div className="border-t border-[var(--border-hairline)] pt-10 sm:pt-12">
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-[-0.02em] mb-8">
            TECHNOLOGIES
          </h2>
          <TechLogos />
        </div>
      </section>

      <section id="experience" className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
        <div className="border-t border-[var(--border-hairline)] pt-10 sm:pt-12">
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-[-0.02em] mb-8">
            EXPERIENCE &amp; EDUCATION
          </h2>
          <ExperienceList />
        </div>
      </section>
    </div>
  );
}
