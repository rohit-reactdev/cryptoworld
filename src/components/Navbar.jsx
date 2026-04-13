import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Logo from '../assets/Image/logo.png'

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Home',    path: '/dashboard' },
    { label: 'Contact', path: '/Contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${scrolled
          ? 'bg-[#080b14]/90 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/30'
          : 'bg-transparent'
        }`}
    >
      {/* Subtle top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/60 to-transparent" />

      <div className="max-w-6xl mx-auto px-8 h-16 flex items-center justify-between">

        {/* Logo */}
        <button
          onClick={() => navigate('/dashboard')}
          className="group flex items-center gap-3 focus:outline-none"
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-indigo-500/20 blur-md scale-125 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <img
              src={Logo}
              alt="Cryptoworld"
              className="relative h-9 w-9 rounded-full border border-white/20 group-hover:border-indigo-400/50 transition-colors duration-300"
            />
          </div>
          <span className="text-sm font-semibold tracking-widest uppercase text-white/80 group-hover:text-white transition-colors duration-200">
            Crypto<span className="text-indigo-400">World</span>
          </span>
        </button>

        {/* Nav Links */}
        <div className="flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <button
                key={link.path}
                onClick={() => navigate(link.path)}
                className={`relative px-5 py-2 text-xs tracking-widest uppercase transition-all duration-200 rounded-lg
                  ${isActive
                    ? 'text-indigo-300 bg-indigo-500/10'
                    : 'text-white/50 hover:text-white/90 hover:bg-white/5'
                  }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-px bg-indigo-400 rounded-full" />
                )}
              </button>
            );
          })}
        </div>

      </div>
    </nav>
  );
}

export default Navbar;