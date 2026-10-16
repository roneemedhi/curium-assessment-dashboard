import { useState, useEffect } from 'react';
import { Brain, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'ERP Premortem', href: '#premortem' },
    { label: '3-Hats Diagnostic', href: '#three-hats' },
    { label: 'Team CODE Audit', href: '#code-audit' },
    { label: 'Strategy Session', href: '#cta' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-navy-900/95 backdrop-blur-md shadow-lg shadow-navy-950/30 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center shadow-lg shadow-teal-500/20 group-hover:scale-105 transition-transform">
            <Brain className="w-6 h-6 text-white" strokeWidth={2.5} />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-display font-bold text-white text-lg tracking-tight">
              Curium
            </span>
            <span className="text-teal-300 text-[10px] font-medium tracking-widest uppercase">
              Solutions
            </span>
          </div>
        </a>

        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-2 text-sm font-medium text-navy-100 hover:text-teal-300 rounded-lg hover:bg-navy-800/50 transition-all duration-200"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#cta"
            className="ml-2 px-5 py-2 text-sm font-semibold bg-teal-500 hover:bg-teal-400 text-white rounded-lg transition-all duration-200 shadow-lg shadow-teal-500/20 hover:shadow-teal-400/30 hover:scale-105"
          >
            Get Started
          </a>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-white p-2"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-navy-900/98 backdrop-blur-md border-t border-navy-700 animate-fade-in">
          <div className="px-6 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="px-4 py-3 text-sm font-medium text-navy-100 hover:text-teal-300 hover:bg-navy-800/50 rounded-lg transition-all"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#cta"
              onClick={() => setMenuOpen(false)}
              className="mt-2 px-5 py-3 text-sm font-semibold bg-teal-500 text-white rounded-lg text-center"
            >
              Get Started
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
