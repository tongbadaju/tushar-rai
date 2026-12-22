import React, { useState, useMemo } from 'react';
import { works } from '../content';
import ProjectCard from '../components/ProjectCard';
import SEO from '../components/SEO';

const getCategory = (work) => {
  const role = work.role.toLowerCase();
  if (role.includes('front-end')) return 'Front-End';
  if (role.includes('back-end')) return 'Back-End';
  return 'Full-Stack';
};

export default function Works() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const counts = { 'All': works.length, 'Full-Stack': 0, 'Front-End': 0, 'Back-End': 0 };
    works.forEach(w => {
      const cat = getCategory(w);
      if (counts[cat] !== undefined) counts[cat]++;
    });
    return [
      { id: 'All', label: 'All', count: counts['All'] },
      { id: 'Full-Stack', label: 'Full-Stack', count: counts['Full-Stack'] },
      { id: 'Front-End', label: 'Front-End', count: counts['Front-End'] },
      { id: 'Back-End', label: 'Back-End', count: counts['Back-End'] },
    ];
  }, []);

  const filteredWorks = useMemo(() => {
    if (selectedCategory === 'All') return works;
    return works.filter(w => getCategory(w) === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="pt-16">
      <SEO 
        title="Works | Tushar Rai" 
        description="A collection of projects I've built. I invite you to explore my work and see my dedication to building great digital experiences." 
        name="Tushar Rai" 
        type="website" 
      />

      {/* Header Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-slide-up">
            <p className="section-title mb-4">Portfolio</p>
            <h1 className="text-7xl sm:text-8xl lg:text-9xl font-bold heading-text leading-none">
              W<span className="text-[var(--color-primary)]">O</span>RKS
            </h1>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <div className="animate-slide-up delay-1 max-w-lg">
              <p className="text-[var(--text-secondary)] text-base leading-relaxed">
                A collection of projects I've built. Explore my work and see my dedication to building accessible, high-performance digital experiences.
              </p>
            </div>
            <div className="animate-slide-up delay-2">
              <p className="text-xs font-mono tracking-widest uppercase text-[var(--text-muted)]">
                {filteredWorks.length} of {works.length} Projects
              </p>
            </div>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div className="flex flex-wrap gap-2.5 mt-10 animate-slide-up delay-3" role="tablist" aria-label="Filter projects by category">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[var(--color-primary)] text-black font-semibold shadow-[0_0_15px_rgba(211,233,122,0.3)]'
                      : 'bg-white/[0.04] border border-white/10 text-[var(--text-secondary)] hover:border-[var(--color-primary)]/40 hover:text-white'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className={`text-[11px] px-1.5 py-0.5 rounded-full tabular-nums ${
                    isActive ? 'bg-black/20 text-black' : 'bg-white/10 text-[var(--text-muted)]'
                  }`}>
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gradient separator */}
      <div className="gradient-separator" />

      {/* Projects Grid */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20 md:space-y-28">
            {filteredWorks.map((work, index) => (
              <ProjectCard
                key={`${selectedCategory}-${work.title}`}
                work={work}
                reverse={index % 2 === 1}
                index={index}
                animateOnMount
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
