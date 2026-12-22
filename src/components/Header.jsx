import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { social } from '../content';

const socialIconMap = {
  GitHub: (
    <svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="w-5 h-5">
      <g transform="translate(-140.000000, -7559.000000)">
        <g transform="translate(56.000000, 160.000000)">
          <path d="M94,7399 C99.523,7399 104,7403.59 104,7409.253 C104,7413.782 101.138,7417.624 97.167,7418.981 C96.66,7419.082 96.48,7418.762 96.48,7418.489 C96.48,7418.151 96.492,7417.047 96.492,7415.675 C96.492,7414.719 96.172,7414.095 95.813,7413.777 C98.04,7413.523 100.38,7412.656 100.38,7408.718 C100.38,7407.598 99.992,7406.684 99.35,7405.966 C99.454,7405.707 99.797,7404.664 99.252,7403.252 C99.252,7403.252 98.414,7402.977 96.505,7404.303 C95.706,7404.076 94.85,7403.962 94,7403.958 C93.15,7403.962 92.295,7404.076 91.497,7404.303 C89.586,7402.977 88.746,7403.252 88.746,7403.252 C88.203,7404.664 88.546,7405.707 88.649,7405.966 C88.01,7406.684 87.619,7407.598 87.619,7408.718 C87.619,7412.646 89.954,7413.526 92.175,7413.785 C91.889,7414.041 91.63,7414.493 91.54,7415.156 C90.97,7415.418 89.522,7415.871 88.63,7414.304 C88.63,7414.304 88.101,7413.319 87.097,7413.247 C87.097,7413.247 86.122,7413.234 87.029,7413.87 C87.029,7413.87 87.684,7414.185 88.139,7415.37 C88.139,7415.37 88.726,7417.2 91.508,7416.58 C91.513,7417.437 91.522,7418.245 91.522,7418.489 C91.522,7418.76 91.338,7419.077 90.839,7418.982 C86.865,7417.627 84,7413.783 84,7409.253 C84,7403.59 88.478,7399 94,7399"></path>
        </g>
      </g>
    </svg>
  ),
  LinkedIn: (
    <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="w-5 h-5">
      <path d="M116.504,500.219V170.654H6.975v329.564H116.504L116.504,500.219z M61.751,125.674c38.183,0,61.968-25.328,61.968-56.953c-0.722-32.328-23.785-56.941-61.252-56.941 C24.994,11.781,0.5,36.394,0.5,68.722c0,31.625,23.772,56.953,60.53,56.953H61.751L61.751,125.674z M177.124,500.219c0,0,1.437-298.643,0-329.564H286.67v47.794h-0.727c14.404-22.49,40.354-55.533,99.44-55.533 c72.085,0,126.116,47.103,126.116,148.333v188.971H401.971V323.912c0-44.301-15.848-74.531-55.497-74.531 c-30.254,0-48.284,20.38-56.202,40.08c-2.897,7.012-3.602,16.861-3.602,26.711v184.047H177.124L177.124,500.219z" />
    </svg>
  ),
  Instagram: (
    <svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="w-5 h-5">
      <path d="M12.7 10c0-1.5-1.2-2.7-2.7-2.7S7.3 8.5 7.3 10s1.2 2.7 2.7 2.7c1.5 0 2.7-1.2 2.7-2.7zm1.4 0c0 2.3-1.8 4.1-4.1 4.1S5.9 12.3 5.9 10 7.7 5.9 10 5.9s4.1 1.8 4.1 4.1zm1.1-4.3c0 .6-.4 1-1 1s-1-.4-1-1 .4-1 1-1 1 .5 1 1zM10 3.4c-1.2 0-3.7-.1-4.7.3-.7.3-1.3.9-1.5 1.6-.4 1-.3 3.5-.3 4.7s-.1 3.7.3 4.7c.2.7.8 1.3 1.5 1.5 1 .4 3.6.3 4.7.3s3.7.1 4.7-.3c.7-.3 1.2-.8 1.5-1.5.4-1.1.3-3.6.3-4.7s.1-3.7-.3-4.7c-.2-.7-.8-1.3-1.5-1.5-1-.5-3.5-.4-4.7-.4zm8 6.6v3.3c0 1.2-.4 2.4-1.3 3.4-.9.9-2.1 1.3-3.4 1.3H6.7c-1.2 0-2.4-.4-3.4-1.3-.8-.9-1.3-2.1-1.3-3.4V10 6.7c0-1.3.5-2.5 1.3-3.4C4.3 2.5 5.5 2 6.7 2h6.6c1.2 0 2.4.4 3.4 1.3.8.9 1.3 2.1 1.3 3.4V10z" />
    </svg>
  ),
};

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();

  // Track scroll position for header styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Close mobile menu on Escape key & lock body scroll when open
  useEffect(() => {
    if (!isMenuOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Works', path: '/works' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '#contact' }
  ];

  // Scroll to the contact section at the bottom of the page.
  const handleScrollToFooter = (e) => {
    e.preventDefault();
    setIsMenuOpen(false);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass-header shadow-lg' : 'bg-transparent'
      }`}>
        <nav className="max-w-7xl w-full mx-auto flex items-center justify-between py-4 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <NavLink 
            to="/" 
            className="hover:opacity-80 transition-opacity duration-300"
            aria-label="Tushar Rai Portfolio"
          >
            <img src="/logo.svg" alt="TR" className="h-7 w-7" />
          </NavLink>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map(({ label, path }) => {
              if (path.startsWith('#')) {
                return (
                  <a
                    key={label}
                    href={path}
                    onClick={handleScrollToFooter}
                    className="relative px-4 py-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--color-primary)] transition-colors"
                  >
                    {label}
                  </a>
                );
              }
              return (
                <NavLink
                  key={label}
                  to={path}
                  className={({ isActive }) =>
                    `relative px-4 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-[var(--color-primary)] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-1 after:h-1 after:rounded-full after:bg-[var(--color-primary)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--color-primary)]'
                    }`
                  }
                >
                  {label}
                </NavLink>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="md:hidden relative size-10 flex justify-center items-center rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation"
          >
            <span className="sr-only">Toggle navigation</span>
            <svg 
              className={`size-5 transition-transform duration-300 ${isMenuOpen ? 'rotate-90 opacity-0' : 'rotate-0 opacity-100'}`} 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 24 24" 
              stroke="currentColor" 
              strokeWidth="2" 
              fill="none"
            >
              <line x1="3" x2="21" y1="6" y2="6" />
              <line x1="3" x2="21" y1="12" y2="12" />
              <line x1="3" x2="21" y1="18" y2="18" />
            </svg>
            <svg 
              className={`size-5 absolute transition-transform duration-300 ${isMenuOpen ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0'}`} 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 24 24" 
              stroke="currentColor" 
              strokeWidth="2" 
              fill="none"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </nav>

        {/* Gradient bottom border on scroll */}
        {isScrolled && <div className="gradient-separator" />}
      </header>

      {/* Mobile Menu — Sibling of <header> so backdrop-filter never clips fixed overlay */}
      <div 
        id="mobile-menu"
        aria-hidden={!isMenuOpen}
        className={`md:hidden fixed inset-0 z-[60] w-full h-[100dvh] bg-[#0a0a0a] flex flex-col justify-between overflow-y-auto transition-opacity duration-300 ${
          isMenuOpen 
            ? 'opacity-100 pointer-events-auto visible' 
            : 'opacity-0 pointer-events-none invisible'
        }`}
      >
        {/* Close button inside overlay */}
        <div className="shrink-0 flex items-center justify-between py-4 px-4 sm:px-6">
          <NavLink 
            to="/" 
            onClick={() => setIsMenuOpen(false)}
            tabIndex={isMenuOpen ? 0 : -1}
            className="hover:opacity-80 transition-opacity duration-300"
            aria-label="Home"
          >
            <img src="/logo.svg" alt="TR" className="h-7 w-7" />
          </NavLink>
          <button
            type="button"
            tabIndex={isMenuOpen ? 0 : -1}
            className="size-10 flex justify-center items-center rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
            onClick={() => setIsMenuOpen(false)}
            aria-label="Close navigation"
          >
            <svg 
              className="size-5"
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 24 24" 
              stroke="currentColor" 
              strokeWidth="2"
              fill="none"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        {/* Centered nav links */}
        <div className="flex-1 flex flex-col items-center justify-center gap-5 sm:gap-7 my-auto py-4">
          {navItems.map(({ label, path }, index) => {
            const animClass = isMenuOpen 
              ? `animate-slide-up delay-${index + 1}` 
              : 'opacity-0';

            if (path.startsWith('#')) {
              return (
                <a
                  key={label}
                  href={path}
                  tabIndex={isMenuOpen ? 0 : -1}
                  onClick={handleScrollToFooter}
                  className={`text-3xl heading-text tracking-wider text-[var(--text-secondary)] hover:text-[var(--color-primary)] transition-colors ${animClass}`}
                >
                  {label}
                </a>
              );
            }
            return (
              <NavLink
                key={label}
                to={path}
                tabIndex={isMenuOpen ? 0 : -1}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `text-3xl heading-text tracking-wider transition-colors ${animClass} ${
                    isActive
                      ? 'text-[var(--color-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--color-primary)]'
                  }`
                }
              >
                {label}
              </NavLink>
            );
          })}
        </div>

        {/* Social links at bottom of mobile menu (ample clearance above browser bars) */}
        <div 
          className={`shrink-0 pt-2 flex items-center justify-center gap-6 ${isMenuOpen ? 'animate-slide-up delay-5' : 'opacity-0'}`}
          style={{ paddingBottom: 'max(2.5rem, calc(env(safe-area-inset-bottom, 0px) + 2rem))' }}
        >
          {social.map(({ name, link }) => (
            <a
              key={name}
              href={link}
              tabIndex={isMenuOpen ? 0 : -1}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className="w-11 h-11 flex items-center justify-center rounded-full text-[var(--text-muted)] hover:text-[var(--color-primary)] hover:bg-[var(--color-primary)]/10 transition-colors"
            >
              {socialIconMap[name]}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
