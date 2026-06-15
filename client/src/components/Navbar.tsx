'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '/#services' },
    { name: 'Portfolio', href: '/#portfolio' },
    { name: 'About', href: '/about' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'Careers', href: '/careers' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Contact', href: '/#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <nav
        className={`mx-auto max-w-7xl px-6 py-4 transition-all duration-300 ${
          scrolled
            ? 'glass-navbar my-3 mx-4 rounded-2xl shadow-xl'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-extrabold tracking-tight font-sans">
              N<span className="text-primary-blue">S</span>tudio
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-light-gray/80 hover:text-white hover:underline decoration-primary-blue decoration-2 underline-offset-4 transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              href="#contact"
              className="text-xs font-semibold px-4 py-2 rounded-full border border-white/10 hover:border-primary-blue transition-all"
            >
              Get a Quote
            </Link>
            <Link
              href="/portal"
              className="text-xs font-semibold px-4 py-2 rounded-full bg-gradient-to-r from-primary-blue to-accent-purple text-white shadow-lg hover:shadow-primary-blue/20 flex items-center space-x-1 hover:scale-105 transition-all"
            >
              <span>Client Portal</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-1 text-light-gray hover:text-white transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden mt-4 overflow-hidden rounded-xl bg-brand-dark/95 border border-white/5 p-4 flex flex-col space-y-4"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm font-medium text-light-gray/85 hover:text-white py-1 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <div className="h-px bg-white/5 my-2" />
              <Link
                href="/portal"
                onClick={() => setIsOpen(false)}
                className="w-full text-center text-sm font-semibold py-2.5 rounded-xl bg-gradient-to-r from-primary-blue to-accent-purple text-white flex items-center justify-center space-x-2"
              >
                <span>Client Portal</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
