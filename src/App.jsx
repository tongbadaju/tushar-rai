import React, { useEffect, useState, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Works from './pages/Works';
import About from './pages/About';
import ScrollToTopButton from './components/ScrollToTopButton';
import ScrollToTop from './components/ScrollToTop';

// Custom cursor dot — desktop only, reactive on links/buttons
function CustomCursor() {
  const cursorRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const isHoveredRef = useRef(false);

  // Hide cursor when leaving viewport, reveal on move
  const [hasMoved, setHasMoved] = useState(false);

  useEffect(() => {
    // Hide on touch devices or reduced motion
    const isTouchDevice =
      'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouchDevice || prefersReducedMotion) return;

    setVisible(true);
    document.documentElement.classList.add('custom-cursor-active');

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let animationId;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setHasMoved(true);

      const target = e.target;
      const clickable =
        target && (
          target.closest('a') ||
          target.closest('button') ||
          target.closest('[role="button"]') ||
          target.closest('.group\\/skill')
        );
      
      const hovered = Boolean(clickable);
      if (hovered !== isHoveredRef.current) {
        isHoveredRef.current = hovered;
        setIsHovered(hovered);
      }
    };

    const onMouseLeave = () => {
      setHasMoved(false);
    };

    const animate = () => {
      // Smooth trailing
      cursorX += (mouseX - cursorX) * 0.18;
      cursorY += (mouseY - cursorY) * 0.18;

      if (cursorRef.current) {
        const offset = isHoveredRef.current ? 14 : 5;
        cursorRef.current.style.transform = `translate3d(${cursorX - offset}px, ${cursorY - offset}px, 0)`;
      }
      animationId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    animationId = requestAnimationFrame(animate);

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      cancelAnimationFrame(animationId);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={cursorRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: isHovered ? '28px' : '10px',
        height: isHovered ? '28px' : '10px',
        borderRadius: '50%',
        backgroundColor: isHovered ? 'rgba(211, 233, 122, 0.15)' : 'var(--color-primary)',
        border: isHovered ? '1.5px solid var(--color-primary)' : 'none',
        boxShadow: isHovered ? '0 0 15px rgba(211, 233, 122, 0.4)' : 'none',
        opacity: hasMoved ? 1 : 0,
        pointerEvents: 'none',
        zIndex: 9999,
        mixBlendMode: isHovered ? 'normal' : 'difference',
        transition: 'opacity 0.2s ease, width 0.25s cubic-bezier(0.16, 1, 0.3, 1), height 0.25s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.25s ease, border 0.25s ease, box-shadow 0.25s ease',
        willChange: 'transform',
      }}
    />
  );
}

// Animated page wrapper — fades in on route change
function AnimatedRoutes() {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [transitionClass, setTransitionClass] = useState('animate-fade-in');

  useEffect(() => {
    if (location.pathname !== displayLocation.pathname) {
      // Start fade out
      setTransitionClass('opacity-0');

      const timeout = setTimeout(() => {
        setDisplayLocation(location);
        setTransitionClass('animate-fade-in');
      }, 200);

      return () => clearTimeout(timeout);
    }
  }, [location, displayLocation]);

  return (
    <div
      className={`transition-opacity duration-200 ${transitionClass}`}
      style={{ animationDuration: '0.5s' }}
    >
      <Routes location={displayLocation}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/works" element={<Works />} />
      </Routes>
    </div>
  );
}

function App() {
  // IntersectionObserver for .reveal elements
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    // Observe all current .reveal elements
    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el) => observer.observe(el));

    // MutationObserver to catch dynamically added .reveal elements
    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === 1) {
            if (node.classList?.contains('reveal') && !node.classList?.contains('visible')) {
              observer.observe(node);
            }
            // Also check children
            node.querySelectorAll?.('.reveal:not(.visible)')?.forEach((child) => {
              observer.observe(child);
            });
          }
        });
      });
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <CustomCursor />
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          <AnimatedRoutes />
        </main>

        <Footer />
        <ScrollToTopButton />
      </div>
    </Router>
  );
}

export default App;
