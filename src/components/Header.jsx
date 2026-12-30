import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { social } from '../content';
import { SocialIcon } from './SocialIcons';

const navItems = [
  { label: 'Services', id: 'services' },
  { label: 'Projects', id: 'projects', activePath: '/works' },
  { label: 'About', id: 'about', activePath: '/about', noHash: true },
  { label: 'Experience', path: '/about#experience' },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.documentElement.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  const handleSectionLink = (e, id) => {
    e.preventDefault();
    setIsMenuOpen(false);

    if (pathname === '/') {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    navigate(`/#${id}`);
  };

  const isItemActive = (item) => {
    if (item.path === '/about#experience') {
      return pathname === '/about' && hash === '#experience';
    }
    if (item.activePath === '/about') {
      return pathname === '/about' && hash !== '#experience';
    }
    if (item.activePath) {
      return pathname === item.activePath;
    }
    return false;
  };

  return (
    <>
      <header
        className={`w-full sticky top-0 z-[70] border-b transition-colors duration-200 ${
          isMenuOpen
            ? 'bg-[var(--bg-canvas)] border-[var(--border-hairline)]'
            : isScrolled
              ? 'bg-[var(--bg-canvas)]/95 backdrop-blur-sm border-[var(--border-hairline)]'
              : 'bg-[var(--bg-canvas)]/95 backdrop-blur-sm border-transparent'
        }`}
      >
        <nav
          aria-label="Primary"
          className="max-w-7xl w-full h-16 mx-auto flex md:grid md:grid-cols-[1fr_auto_1fr] items-center justify-between px-4 sm:px-6 lg:px-10"
        >
          {/* Left: Brand Name (stays put when mobile drawer opens) */}
          <div className="flex justify-start">
            <Link
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className="text-lg sm:text-xl font-semibold tracking-tight text-[var(--ink-primary)] hover:opacity-70"
            >
              Tushar Rai
            </Link>
          </div>

          {/* Center: True-centered links */}
          <div className="hidden md:flex items-center justify-center gap-8 lg:gap-10">
            {navItems.map((item) => {
              const active = isItemActive(item);
              const linkClasses = `relative text-xs lg:text-sm font-medium py-1 transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:bg-[var(--ink-primary)] after:transition-all after:duration-200 ${
                active
                  ? 'text-[var(--ink-primary)] after:w-full'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] after:w-0 hover:after:w-full'
              }`;

              if (item.path) {
                return (
                  <Link key={item.label} to={item.path} className={linkClasses}>
                    {item.label}
                  </Link>
                );
              }

              return (
                <a
                  key={item.id}
                  href={`/#${item.id}`}
                  onClick={(e) => handleSectionLink(e, item.id)}
                  className={linkClasses}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Right: Outlined pill CTA + Morphing 3-line -> X trigger */}
          <div className="flex items-center justify-end gap-3">
            <a
              href="/#contact"
              onClick={(e) => handleSectionLink(e, 'contact')}
              className="hidden md:inline-flex items-center justify-center rounded-full border border-[var(--ink-primary)] px-5 py-2 text-xs font-medium uppercase tracking-[0.06em] text-[var(--ink-primary)] transition-colors duration-200 hover:bg-[var(--ink-primary)] hover:text-[var(--bg-canvas)]"
            >
              START A PROJECT
            </a>

            <button
              type="button"
              className="md:hidden relative size-10 flex items-center justify-center text-[var(--ink-primary)] cursor-pointer"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              <span className="relative w-5 h-3.5 block" aria-hidden="true">
                <span
                  className={`absolute left-0 top-0 block h-[1.75px] w-full bg-current origin-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isMenuOpen ? 'translate-y-[6px] rotate-45' : 'translate-y-0 rotate-0'
                  }`}
                />
                <span
                  className={`absolute left-0 top-[6px] block h-[1.75px] w-full bg-current origin-center transition-all duration-200 ease-out ${
                    isMenuOpen ? 'opacity-0 scale-x-0' : 'opacity-100 scale-x-100'
                  }`}
                />
                <span
                  className={`absolute left-0 top-[12px] block h-[1.75px] w-full bg-current origin-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isMenuOpen ? '-translate-y-[6px] -rotate-45' : 'translate-y-0 rotate-0'
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer (starts directly below the h-16 header) */}
      <div
        id="mobile-menu"
        aria-hidden={!isMenuOpen}
        className={`md:hidden fixed inset-x-0 top-16 bottom-0 z-[60] bg-[var(--bg-canvas)] text-[var(--ink-primary)] flex flex-col justify-between overflow-y-auto overscroll-contain will-change-transform transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isMenuOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-2 pointer-events-none'
        }`}
      >
        <nav aria-label="Mobile" className="flex-1 flex flex-col justify-center px-6 gap-1">
          {navItems.map((item, index) => {
            const itemClasses = `flex items-baseline justify-between font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em] py-3 border-b border-[var(--border-hairline)] text-[var(--ink-primary)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
            }`;
            const transitionStyle = {
              transitionDelay: isMenuOpen ? `${50 + index * 40}ms` : '0ms',
            };

            if (item.path) {
              return (
                <Link
                  key={item.label}
                  to={item.path}
                  tabIndex={isMenuOpen ? 0 : -1}
                  onClick={() => setIsMenuOpen(false)}
                  style={transitionStyle}
                  className={itemClasses}
                >
                  <span>{item.label}</span>
                  <span className="text-xs font-sans font-medium text-[var(--ink-muted)] tabular-nums">
                    0{index + 1}
                  </span>
                </Link>
              );
            }

            return (
              <a
                key={item.id}
                href={`/#${item.id}`}
                tabIndex={isMenuOpen ? 0 : -1}
                onClick={(e) => handleSectionLink(e, item.id)}
                style={transitionStyle}
                className={itemClasses}
              >
                <span>{item.label}</span>
                <span className="text-xs font-sans font-medium text-[var(--ink-muted)] tabular-nums">
                  0{index + 1}
                </span>
              </a>
            );
          })}

          <Link
            to="/works"
            tabIndex={isMenuOpen ? 0 : -1}
            onClick={() => setIsMenuOpen(false)}
            style={{ transitionDelay: isMenuOpen ? '210ms' : '0ms' }}
            className={`flex items-baseline justify-between font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em] py-3 border-b border-[var(--border-hairline)] text-[var(--ink-primary)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
            }`}
          >
            <span>All Works</span>
            <span className="text-xs font-sans font-medium text-[var(--ink-muted)] tabular-nums">
              05
            </span>
          </Link>
        </nav>

        <div
          className={`shrink-0 px-6 pt-4 space-y-5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isMenuOpen ? 'opacity-100 translate-y-0 delay-150' : 'opacity-0 translate-y-2'
          }`}
          style={{ paddingBottom: 'max(2rem, calc(env(safe-area-inset-bottom, 0px) + 1.5rem))' }}
        >
          <a
            href="/#contact"
            tabIndex={isMenuOpen ? 0 : -1}
            onClick={(e) => handleSectionLink(e, 'contact')}
            className="w-full inline-flex items-center justify-center rounded-full border border-[var(--ink-primary)] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.08em] text-[var(--ink-primary)] transition-colors duration-200 hover:bg-[var(--ink-primary)] hover:text-[var(--bg-canvas)]"
          >
            START A PROJECT
          </a>

          <div className="flex items-center justify-center gap-6">
            {social.map(({ name, link }) => (
              <a
                key={name}
                href={link}
                tabIndex={isMenuOpen ? 0 : -1}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              >
                <SocialIcon name={name} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}