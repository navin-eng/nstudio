'use client';

import { motion, Variants } from 'framer-motion';
import {
  Palette,
  Layers,
  Smartphone,
  Globe,
  Camera,
  Video,
  Film,
  TrendingUp,
  RotateCcw,
  Sparkles,
  Award,
} from 'lucide-react';

export default function Services() {
  const services = [
    {
      title: 'Graphic Design',
      icon: Palette,
      color: 'text-primary-blue border-primary-blue/20 hover:shadow-primary-blue/10',
      description: 'Stunning marketing collaterals, custom illustrations, and digital graphics that hook your audience instantly.',
    },
    {
      title: 'Branding Design',
      icon: Award,
      color: 'text-accent-purple border-accent-purple/20 hover:shadow-accent-purple/10',
      description: 'End-to-end brand guidelines, typography, custom logomarks, and visual identities that command authority.',
    },
    {
      title: 'UI/UX Design',
      icon: Layers,
      color: 'text-accent-orange border-accent-orange/20 hover:shadow-accent-orange/10',
      description: 'Interactive wireframes, comprehensive user research, and premium interfaces crafted in Figma.',
    },
    {
      title: 'Web Development',
      icon: Globe,
      color: 'text-primary-blue border-primary-blue/20 hover:shadow-primary-blue/10',
      description: 'Fast, secure, SEO-optimized web systems built with Next.js, React, Node.js, and Tailwind CSS.',
    },
    {
      title: 'Mobile App Development',
      icon: Smartphone,
      color: 'text-accent-purple border-accent-purple/20 hover:shadow-accent-purple/10',
      description: 'Native and cross-platform mobile apps for iOS and Android, focusing on performance and gestures.',
    },
    {
      title: 'Photography',
      icon: Camera,
      color: 'text-accent-orange border-accent-orange/20 hover:shadow-accent-orange/10',
      description: 'Studio product photography, high-definition portraits, corporate headshots, and scenic portfolios.',
    },
    {
      title: 'Videography',
      icon: Video,
      color: 'text-primary-blue border-primary-blue/20 hover:shadow-primary-blue/10',
      description: 'Cinematic commercials, brand documentaries, promotional campaigns, and high-production filmmaking.',
    },
    {
      title: 'Video Editing',
      icon: Film,
      color: 'text-accent-purple border-accent-purple/20 hover:shadow-accent-purple/10',
      description: 'Professional color grading, audio engineering, transitions, and pacing designed for impact.',
    },
    {
      title: 'Social Media Marketing',
      icon: TrendingUp,
      color: 'text-accent-orange border-accent-orange/20 hover:shadow-accent-orange/10',
      description: 'Strategic planning, targeted digital ad campaigns, performance analytics, and growth scaling.',
    },
    {
      title: 'Motion Graphics',
      icon: RotateCcw,
      color: 'text-primary-blue border-primary-blue/20 hover:shadow-primary-blue/10',
      description: 'Explainer video animations, interactive logo reveals, 2D/3D motion pieces, and cinematic titles.',
    },
    {
      title: 'Content Creation',
      icon: Sparkles,
      color: 'text-accent-purple border-accent-purple/20 hover:shadow-accent-purple/10',
      description: 'Copywriting, blog posts, social media captions, reels, and digital assets tailored for marketing channels.',
    },
  ];

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <section id="services" className="relative py-24 bg-brand-dark/50 px-6 border-t border-white/5">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold mb-4 font-sans">
            Our <span className="text-gradient-primary">Creative Capabilities</span>
          </h2>
          <p className="text-sm sm:text-base text-light-gray/60 max-w-2xl mx-auto leading-relaxed">
            We operate at the intersection of craftsmanship and code. Here are the 11 specialized services we offer to help elevate your business.
          </p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={cardVariants}
                whileHover={{ y: -6, scale: 1.01 }}
                className={`glass-panel p-6 rounded-2xl flex flex-col justify-between transition-all hover:bg-white/[0.04] border ${service.color}`}
              >
                <div>
                  {/* Icon Wrapper */}
                  <div className="p-3.5 rounded-xl bg-white/5 inline-flex mb-6">
                    <Icon className="w-6 h-6" />
                  </div>
                  {/* Title */}
                  <h3 className="text-lg font-bold text-white mb-3 tracking-tight">
                    {service.title}
                  </h3>
                  {/* Description */}
                  <p className="text-xs sm:text-sm text-light-gray/60 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
