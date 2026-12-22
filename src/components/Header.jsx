import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { social } from '../content';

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
              className="text-xs uppercase tracking-widest text-[var(--text-muted)] hover:text-[var(--color-primary)] transition-colors py-1.5 px-2"
            >
              {name}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
