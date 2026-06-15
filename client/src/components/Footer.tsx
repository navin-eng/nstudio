'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin, MessageCircle, ArrowUp } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const services = [
    'Graphic Design',
    'Branding Design',
    'UI/UX Design',
    'Web Development',
    'Mobile App Development',
    'Photography & Film',
  ];

  const company = [
    { name: 'About Us', href: '/about' },
    { name: 'Careers', href: '/careers' },
    { name: 'Pricing Plans', href: '/pricing' },
    { name: 'FAQ', href: '/faq' },
  ];

  const legal = [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
  ];

  return (
    <footer className="relative border-t border-white/5 bg-brand-dark px-6 pt-16 pb-8 z-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Logo and About */}
          <div className="flex flex-col space-y-4">
            <span className="text-2xl font-extrabold tracking-tight">
              N<span className="text-primary-blue">S</span>tudio
            </span>
            <p className="text-sm text-light-gray/60 leading-relaxed max-w-xs">
              A premium, Apple-inspired creative digital agency crafting cutting-edge web, mobile, design, and cinematic experiences.
            </p>
            {/* Social Icons */}
            <div className="flex space-x-4 pt-2">
              <a href="#" className="p-2 rounded-full bg-white/5 text-light-gray hover:text-white hover:bg-primary-blue/20 transition-all">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a href="#" className="p-2 rounded-full bg-white/5 text-light-gray hover:text-white hover:bg-primary-blue/20 transition-all">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a href="#" className="p-2 rounded-full bg-white/5 text-light-gray hover:text-white hover:bg-primary-blue/20 transition-all">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Services</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <Link href="#services" className="text-sm text-light-gray/60 hover:text-primary-blue transition-colors">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-2">
              {company.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-sm text-light-gray/60 hover:text-primary-blue transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col space-y-4">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Contact</h4>
            <div className="flex items-center space-x-3 text-sm text-light-gray/60">
              <Phone className="w-4 h-4 text-primary-blue shrink-0" />
              <span>+977-9851000000</span>
            </div>
            <div className="flex items-center space-x-3 text-sm text-light-gray/60">
              <Mail className="w-4 h-4 text-accent-purple shrink-0" />
              <span>hello@nstudio.com</span>
            </div>
            <div className="flex items-center space-x-3 text-sm text-light-gray/60">
              <MapPin className="w-4 h-4 text-accent-orange shrink-0" />
              <span>Mid-Baneshwor, Kathmandu, Nepal</span>
            </div>
          </div>
        </div>

        <div className="h-px bg-white/5 w-full my-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-light-gray/40">
            &copy; {currentYear} NStudio. All rights reserved. Designed for excellence.
          </p>
          <div className="flex space-x-6">
            {legal.map((item) => (
              <Link key={item.name} href={item.href} className="text-xs text-light-gray/40 hover:text-white transition-colors">
                {item.name}
              </Link>
            ))}
          </div>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center space-x-1.5 text-xs text-primary-blue hover:text-white hover:underline transition-all"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
