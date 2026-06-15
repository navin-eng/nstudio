'use client';

import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Play } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-brand-dark pt-20">
      {/* Moving Ambient Glow Background */}
      <div className="absolute inset-0 z-0">
        {/* Purple Sphere */}
        <motion.div
          animate={{
            x: [0, 80, -40, 0],
            y: [0, -60, 40, 0],
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-[20%] left-[10%] w-[350px] h-[350px] rounded-full bg-accent-purple/15 blur-[100px]"
        />
        {/* Blue Sphere */}
        <motion.div
          animate={{
            x: [0, -100, 50, 0],
            y: [0, 80, -60, 0],
            scale: [1, 0.9, 1.1, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute bottom-[20%] right-[10%] w-[450px] h-[450px] rounded-full bg-primary-blue/15 blur-[120px]"
        />
        {/* Orange Center Accent */}
        <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] rounded-full bg-accent-orange/5 blur-[80px]" />
        
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        {/* Tagline Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8"
        >
          <Sparkles className="w-4 h-4 text-accent-orange" />
          <span className="text-xs font-semibold tracking-wider text-light-gray/90 uppercase">
            NEPAL’S PREMIER DIGITAL CREATIVE STUDIO
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-8"
        >
          We Design & Build <br />
          <span className="text-gradient-primary">Digital Masterpieces</span>
        </motion.h1>

        {/* Subhead */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg sm:text-xl text-light-gray/60 max-w-3xl mx-auto leading-relaxed mb-12"
        >
          NStudio merges technology and design to construct memorable digital experiences. From premium branding and UI/UX design to robust web & mobile engineering.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Link
            href="#portfolio"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-brand-dark font-semibold text-sm hover:bg-light-gray shadow-lg transition-all flex items-center justify-center space-x-2"
          >
            <span>View Our Work</span>
            <ArrowRight className="w-4 h-4 text-brand-dark" />
          </Link>
          <Link
            href="#contact"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/5 border border-white/10 hover:border-white/20 text-white font-semibold text-sm transition-all flex items-center justify-center space-x-2"
          >
            <Play className="w-4 h-4 fill-white text-white" />
            <span>Watch Showreel</span>
          </Link>
        </motion.div>
      </div>

      {/* Decorative Mouse Scroll Down Icon */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-5 h-8 rounded-full border border-white/20 flex justify-center p-1.5"
        >
          <div className="w-1.5 h-1.5 bg-primary-blue rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}
