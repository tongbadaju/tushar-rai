import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { profile, about, works } from '../content';
import ProjectCard from '../components/ProjectCard';
import TechLogos from '../components/TechLogos';
import SEO from '../components/SEO';

const services = [
  {
    index: '001',
    title: 'FRONTEND ENGINEERING',
    description:
      'Building responsive, accessible interfaces in React, Angular, and TypeScript with disciplined typography and clean state management.',
    preview: 'images/works/niten-design.avif',
    target: 'projects',
  },
  {
    index: '002',
    title: 'BACKEND & APIS',
    description:
      'Designing relational PostgreSQL schemas, Django REST APIs, JWT authentication, and row-level security policies in Supabase.',
    preview: 'images/works/healthhub.avif',
    target: 'projects',
  },
  {
    index: '003',
    title: 'FULL-STACK PLATFORMS',
    description:
      'Delivering end-to-end web products from Figma architecture and role-based dashboards to production deployment.',
    preview: 'images/works/spr.avif',
    target: 'projects',
  },
];

export default function Home() {
  const [activeService, setActiveService] = useState(null);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <SEO
        title="Tushar Rai — Full-Stack Web Developer"
        description={about.shortDescription}
        name={profile.name}
        type="website"
      />

      {/* ═══════════════════════════════════════════════════════
          HERO SECTION (Asymmetric Swiss Editorial)
      ═══════════════════════════════════════════════════════ */}
      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-10 pt-6 pb-14 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Oversized Display Headline */}
          <div className="lg:col-span-7 lg:pt-24 animate-slide-up min-w-0">
            <h1 className="font-display text-[2.5rem] sm:text-6xl md:text-7xl lg:text-[4.65rem] xl:text-[5.25rem] font-extrabold uppercase leading-[0.96] tracking-[-0.03em] text-[var(--ink-primary)] break-words">
              FULL-STACK
              <br className="sm:hidden" /> WEB
              <br />
              &lt;DEVE-LOPER&gt;
            </h1>
          </div>

          {/* Right: Circular Portrait + Intro + Bio + Scroll Down */}
          <div className="lg:col-span-5 flex flex-col gap-5 sm:gap-6 min-w-0">
            <div className="flex justify-end lg:justify-start">
              <div className="w-24 h-24 sm:w-36 sm:h-36 lg:w-40 lg:h-40 rounded-full overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-elevated)] shrink-0 animate-scale-in delay-1">
                <img
                  src="images/avatar.avif"
                  alt="Tushar Rai"
                  width="160"
                  height="160"
                  fetchPriority="high"
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-[var(--ease-editorial)] hover:scale-105"
                />
              </div>
            </div>

            <p className="text-lg sm:text-xl font-semibold leading-snug tracking-[-0.015em] text-[var(--ink-primary)] max-w-md animate-slide-up delay-2">
              I&apos;m {profile.name}, a full-stack web developer building modern web applications.
            </p>

            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed max-w-md animate-slide-up delay-3">
              {about.description}
            </p>

            <div className="pt-2 animate-fade-in delay-4">
              <a
                href="#services"
                onClick={(e) => scrollToSection(e, 'services')}
                className="group inline-flex items-center gap-2 text-xs font-medium text-[var(--ink-primary)] hover:opacity-70"
              >
                <span>Scroll down</span>
                <span aria-hidden="true" className="inline-block animate-scroll-bob">↓</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          (001) SERVICES — Interactive Hover-Reveal List
      ═══════════════════════════════════════════════════════ */}
      <section id="services" className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-20">
        <div className="border-t border-[var(--border-hairline)] pt-10 sm:pt-14">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 sm:mb-12 reveal">
            <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-[-0.03em] flex items-baseline gap-2.5">
              <span className="text-xs sm:text-sm font-medium text-[var(--ink-secondary)] tracking-normal tabular-nums">
                (001)
              </span>
              <span>SERVICES</span>
            </h2>

            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, 'contact')}
              className="inline-flex items-center justify-center rounded-full border border-[var(--ink-primary)] px-5 py-2 text-xs font-medium uppercase tracking-[0.06em] text-[var(--ink-primary)] hover:bg-[var(--ink-primary)] hover:text-[var(--bg-canvas)]"
            >
              SEND A MESSAGE
            </a>
          </div>

          <div
            className="border-t border-[var(--border-hairline)]"
            onMouseLeave={() => setActiveService(null)}
          >
            {services.map((service, idx) => {
              const isActive = activeService === idx;
              return (
                <div
                  key={service.index}
                  onMouseEnter={() => setActiveService(idx)}
                  onFocus={() => setActiveService(idx)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) {
                      setActiveService(null);
                    }
                  }}
                  onClick={() => setActiveService((prev) => (prev === idx ? null : idx))}
                  style={{ transitionDelay: `${idx * 80}ms` }}
                  className={`reveal relative border-b border-[var(--border-hairline)] py-8 sm:py-10 px-2 sm:px-3 -mx-2 sm:-mx-3 transition-colors duration-300 cursor-pointer group ${
                    isActive ? 'bg-[var(--bg-elevated)]/55' : 'hover:bg-[var(--bg-elevated)]/35'
                  }`}
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start md:items-center">
                    <div className="md:col-span-2">
                      <span className="text-xs font-medium tabular-nums text-[var(--ink-secondary)]">
                        {service.index}
                      </span>
                    </div>

                    <div className="md:col-span-6 relative md:pr-52 lg:pr-56 min-w-0">
                      <button
                        type="button"
                        aria-expanded={isActive}
                        className={`text-left inline-flex items-center gap-3 font-display text-xl sm:text-3xl lg:text-[2.25rem] xl:text-[2.5rem] font-bold uppercase tracking-[-0.02em] leading-tight text-[var(--ink-primary)] transition-transform duration-300 ease-[var(--ease-editorial)] cursor-pointer break-words ${
                          isActive ? 'md:translate-x-2' : ''
                        }`}
                      >
                        <span>{service.title}</span>
                        <span
                          aria-hidden="true"
                          className={`hidden md:inline-block text-lg font-sans transition-all duration-300 ease-[var(--ease-editorial)] ${
                            isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'
                          }`}
                        >
                          ↗
                        </span>
                      </button>

                      {/* Desktop Floating Preview Card */}
                      <div
                        className={`hidden md:block absolute right-0 top-1/2 -translate-y-1/2 z-20 w-44 lg:w-48 aspect-[4/3] bg-[#141414] border border-[var(--ink-primary)] overflow-hidden transition-all duration-500 ease-[var(--ease-editorial)] ${
                          isActive
                            ? 'opacity-100 scale-100 pointer-events-auto'
                            : 'opacity-0 scale-95 pointer-events-none'
                        }`}
                      >
                        <img
                          src={service.preview}
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          className="w-full h-full object-cover opacity-80"
                        />
                        <a
                          href={`#${service.target}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            scrollToSection(e, service.target);
                          }}
                          aria-label={`Explore ${service.title}`}
                          className="absolute inset-0 flex items-center justify-center"
                        >
                          <span className="w-11 h-11 rounded-full bg-white text-[#141414] flex items-center justify-center text-sm font-bold hover:scale-105 transition-transform">
                            ↗
                          </span>
                        </a>
                      </div>
                    </div>

                    <div className="md:col-span-4">
                      <p className="text-xs sm:text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* Mobile Expanded Compact Preview */}
                  {isActive && (
                    <div className="md:hidden mt-5 relative aspect-[16/9] w-full bg-[#141414] border border-[var(--border-hairline)] overflow-hidden animate-fade-in">
                      <img
                        src={service.preview}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        className="w-full h-full object-cover opacity-85"
                      />
                      <a
                        href={`#${service.target}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          scrollToSection(e, service.target);
                        }}
                        aria-label={`Explore ${service.title}`}
                        className="absolute inset-0 flex items-center justify-center"
                      >
                        <span className="w-11 h-11 rounded-full bg-white text-[#141414] flex items-center justify-center text-sm font-bold">
                          ↗
                        </span>
                      </a>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          (002) RECENT PROJECTS — All 8 Works
      ═══════════════════════════════════════════════════════ */}
      <section id="projects" className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-20">
        <div className="border-t border-[var(--border-hairline)] pt-10 sm:pt-14">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 sm:mb-8 reveal">
            <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-[-0.03em] flex items-baseline gap-2.5">
              <span className="text-xs sm:text-sm font-medium text-[var(--ink-secondary)] tracking-normal tabular-nums">
                (002)
              </span>
              <span>RECENT PROJECTS</span>
            </h2>

            <Link
              to="/works"
              className="group inline-flex items-center gap-1.5 rounded-full border border-[var(--ink-primary)] px-5 py-2 text-xs font-medium uppercase tracking-[0.06em] text-[var(--ink-primary)] hover:bg-[var(--ink-primary)] hover:text-[var(--bg-canvas)] tabular-nums"
            >
              <span>ARCHIVE ({String(works.length).padStart(2, '0')})</span>
              <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
            </Link>
          </div>

          <div className="border-t border-[var(--border-hairline)]">
            {works.slice(0, 3).map((work, index) => (
              <div
                key={work.title}
                className="reveal"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <ProjectCard work={work} index={index} />
              </div>
            ))}
          </div>

          <div className="pt-10 flex justify-center sm:justify-start reveal">
            <Link
              to="/works"
              className="group inline-flex items-center gap-2 rounded-full border border-[var(--ink-primary)] px-6 py-3 text-xs font-medium uppercase tracking-[0.06em] text-[var(--ink-primary)] hover:bg-[var(--ink-primary)] hover:text-[var(--bg-canvas)] tabular-nums"
            >
              <span>VIEW ALL {String(works.length).padStart(2, '0')} PROJECTS</span>
              <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          (003) ABOUT ME & CORE STACK
      ═══════════════════════════════════════════════════════ */}
      <section id="about" className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-24">
        <div className="border-t border-[var(--border-hairline)] pt-10 sm:pt-16 space-y-12 sm:space-y-16">
          <div className="flex flex-wrap items-center justify-between gap-4 reveal">
            <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-[-0.03em] flex items-baseline gap-2.5">
              <span className="text-xs sm:text-sm font-medium text-[var(--ink-secondary)] tracking-normal tabular-nums">
                (003)
              </span>
              <span>ABOUT ME</span>
            </h2>

            <Link
              to="/about"
              className="group inline-flex items-center gap-1.5 rounded-full border border-[var(--ink-primary)] px-5 py-2 text-xs font-medium uppercase tracking-[0.06em] text-[var(--ink-primary)] hover:bg-[var(--ink-primary)] hover:text-[var(--bg-canvas)]"
            >
              <span>FULL PROFILE</span>
              <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
            </Link>
          </div>

          {/* Spacious 2-column Bio */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start reveal">
            <div className="lg:col-span-5">
              <p className="text-xl sm:text-2xl font-semibold leading-snug tracking-[-0.015em] text-[var(--ink-primary)]">
                Developer based in {profile.location}, India.
              </p>
            </div>

            <div className="lg:col-span-6 lg:col-start-7 space-y-6">
              <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
                {about.description}
              </p>

              <div className="flex flex-wrap items-center gap-6 pt-1 text-xs sm:text-sm">
                <span className="text-[var(--ink-secondary)] tabular-nums">
                  BTech CSE · 2021–2025
                </span>
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[var(--ink-primary)] border-b border-[var(--ink-primary)] pb-0.5 hover:opacity-65"
                >
                  Resume ↗
                </a>
              </div>
            </div>
          </div>

          {/* Container-less Tech Logos */}
          <div className="border-t border-[var(--border-hairline)] pt-10 reveal">
            <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-[-0.02em] text-[var(--ink-primary)] mb-7">
              TECHNOLOGIES
            </h3>
            <TechLogos />
          </div>
        </div>
      </section>

    </div>
  );
}
