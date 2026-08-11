import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Office Bearers', href: '#office-bearers' },
    { name: 'Wings', href: '#wings' },
    { name: 'Activities & Events', href: '#events' },
    { name: 'Podcasts', href: '#podcasts' },
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className={`fixed top-4 left-1/2 -translate-x-1/2 w-[98%] max-w-screen-2xl z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-sparkBlue/95 backdrop-blur-xl shadow-[0_8px_32px_rgba(11,36,71,0.4)] py-3 rounded-2xl border border-white/10'
          : 'bg-white/10 backdrop-blur-md shadow-md border border-white/20 py-4 rounded-2xl'
      }`}
    >
      <div className="px-8 flex justify-between items-center">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-4 group">
          <div className="relative overflow-hidden rounded-xl w-11 h-11 border border-white/20 shadow-lg">
            <img src="/logo.jpg" alt="SPARK Logo" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
          </div>
          <span className="font-display font-black text-2xl text-white tracking-tight">SPARK RVCE</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-base font-semibold text-white/80 hover:text-white transition-all duration-200 hover:scale-105 inline-block"
            >
              {link.name}
            </a>
          ))}
          <div className="relative group cursor-pointer">
            <span className="flex items-center gap-1 text-base font-semibold text-white/80 group-hover:text-white transition-all duration-200 group-hover:scale-105 inline-flex">
              More <ChevronDown size={16} className="mt-0.5 group-hover:rotate-180 transition-transform duration-300" />
            </span>
            <div className="absolute top-full right-0 mt-5 w-52 bg-sparkBlue/95 backdrop-blur-xl rounded-2xl shadow-xl border border-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0 overflow-hidden">
              <a href="#vision" className="block px-5 py-3.5 text-sm font-semibold text-white/80 hover:bg-white/10 hover:text-white transition-colors">Vision & Mission</a>
              <a href="#about" className="block px-5 py-3.5 text-sm font-semibold text-white/80 hover:bg-white/10 hover:text-white transition-colors">About Chapter</a>
            </div>
          </div>
        </nav>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden absolute top-full left-0 w-full mt-3 bg-sparkBlue/95 rounded-2xl shadow-xl overflow-hidden border border-white/10"
          >
            <div className="py-5 px-8 flex flex-col gap-5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-lg font-semibold text-white/80 hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a href="#vision" onClick={() => setMobileOpen(false)} className="text-lg font-semibold text-white/80 hover:text-white transition-colors">Vision & Mission</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
