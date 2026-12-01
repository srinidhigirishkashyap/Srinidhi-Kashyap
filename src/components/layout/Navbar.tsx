import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Compass } from 'lucide-react';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Experience', path: '/experience' },
  { name: 'Projects', path: '/projects' },
  { name: 'Team Hasiru', path: '/team-hasiru' },
  { name: 'Education', path: '/education' },
  { name: 'Skills', path: '/skills' },
  { name: 'Resume', path: '/resume' },
];

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-navy/95 backdrop-blur-md shadow-md py-3 border-b border-gold/20'
          : 'bg-navy py-4 border-b border-navy-border'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          {/* Brand Logo & Name */}
          <NavLink
            to="/"
            className="flex items-center space-x-3 group focus:outline-none focus:ring-2 focus:ring-gold rounded"
            aria-label="Srinidhi Girish Kashyap - Home"
          >
            <div className="w-10 h-10 rounded-lg bg-navy-surface border border-gold/40 flex items-center justify-center text-gold font-serif font-bold text-lg group-hover:border-gold group-hover:bg-navy-card transition-colors shadow-sm">
              SK
            </div>
            <div className="flex flex-col">
              <span className="text-ivory font-serif font-semibold tracking-wide text-base leading-tight group-hover:text-gold transition-colors">
                Srinidhi Girish Kashyap
              </span>
              <span className="text-slate-light text-[11px] tracking-wider uppercase font-medium">
                Marketing & Strategy
              </span>
            </div>
          </NavLink>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1" aria-label="Main Navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `px-3 py-1.5 text-sm font-medium transition-colors relative rounded-md ${
                    isActive
                      ? 'text-gold font-semibold'
                      : 'text-ivory/80 hover:text-ivory hover:bg-navy-surface'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.name}</span>
                    {isActive && (
                      <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-gold rounded-full" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Connect CTA Button (Desktop) */}
          <div className="hidden lg:flex items-center space-x-4">
            <NavLink
              to="/contact"
              className="inline-flex items-center space-x-1.5 px-4 py-2 text-xs uppercase tracking-widest font-semibold bg-gold text-navy rounded hover:bg-gold-hover transition-colors shadow-subtle focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-navy"
            >
              <span>Let's Connect</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </NavLink>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-ivory/80 hover:text-gold p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-gold"
              aria-controls="mobile-menu"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden bg-navy-surface border-b border-gold/20 px-4 pt-3 pb-6 space-y-1 shadow-xl animate-in fade-in slide-in-from-top-4 duration-200"
        >
          <div className="pb-2 mb-2 border-b border-navy-border flex items-center justify-between text-xs text-slate-light px-2">
            <span>Navigation Menu</span>
            <span className="flex items-center text-gold">
              <Compass className="w-3 h-3 mr-1" /> Srinidhi G. Kashyap
            </span>
          </div>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `block px-3 py-2.5 rounded-md text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-navy-card text-gold font-semibold border-l-2 border-gold pl-4'
                    : 'text-ivory/80 hover:text-ivory hover:bg-navy'
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
          <div className="pt-4 border-t border-navy-border mt-3">
            <NavLink
              to="/contact"
              className="w-full flex items-center justify-center space-x-2 py-3 px-4 text-center text-sm font-semibold uppercase tracking-wider bg-gold text-navy rounded shadow hover:bg-gold-hover transition-colors"
            >
              <span>Let's Connect</span>
              <ArrowUpRight className="w-4 h-4" />
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
};
