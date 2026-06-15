'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ArrowRight, Award, Users, Globe, Zap } from 'lucide-react';
import Link from 'next/link';

const team = [
  {
    name: 'Navin Shrestha',
    role: 'Founder & Creative Director',
    bio: 'Visionary designer with 8+ years crafting premium digital experiences for global brands.',
    initials: 'NS',
    color: 'from-primary-blue to-accent-purple',
  },
  {
    name: 'Priya Tamang',
    role: 'Head of UI/UX Design',
    bio: 'Award-winning UX specialist passionate about human-centered design and accessibility.',
    initials: 'PT',
    color: 'from-accent-purple to-accent-orange',
  },
  {
    name: 'Rajan Karki',
    role: 'Lead Developer',
    bio: 'Full-stack engineer specializing in React, Next.js, and scalable cloud architectures.',
    initials: 'RK',
    color: 'from-accent-orange to-primary-blue',
  },
  {
    name: 'Sita Maharjan',
    role: 'Brand Strategist',
    bio: 'Brand storytelling expert who transforms business visions into iconic visual identities.',
    initials: 'SM',
    color: 'from-primary-blue to-accent-orange',
  },
  {
    name: 'Bikash Rai',
    role: 'Motion & Video Director',
    bio: 'Cinematic storyteller with expertise in motion graphics, video production, and editing.',
    initials: 'BR',
    color: 'from-accent-purple to-primary-blue',
  },
  {
    name: 'Anita Gurung',
    role: 'Digital Marketing Lead',
    bio: 'Data-driven marketing strategist focused on measurable growth and brand awareness.',
    initials: 'AG',
    color: 'from-accent-orange to-accent-purple',
  },
];

const values = [
  {
    icon: <Award className="w-6 h-6" />,
    title: 'Excellence',
    desc: 'We set the bar at extraordinary. Every pixel, every line of code, every strategy is crafted to exceed expectations.',
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'Innovation',
    desc: 'We embrace new technology and creative thinking to stay ahead of industry trends and deliver cutting-edge solutions.',
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: 'Partnership',
    desc: 'We treat every client as a long-term partner. Your success is our success, and we invest in your growth wholeheartedly.',
  },
  {
    icon: <Globe className="w-6 h-6" />,
    title: 'Impact',
    desc: 'We build digital products that create real-world impact — driving engagement, conversions, and brand loyalty.',
  },
];

const milestones = [
  { year: '2018', title: 'NStudio Founded', desc: 'Started as a two-person design studio in Kathmandu with a bold vision.' },
  { year: '2019', title: 'First 50 Clients', desc: 'Grew rapidly through word-of-mouth and exceptional design quality.' },
  { year: '2020', title: 'Full-Service Studio', desc: 'Expanded into web development, photography, and video production.' },
  { year: '2021', title: 'International Reach', desc: 'Landed first international clients across the USA, UK, and Australia.' },
  { year: '2022', title: 'Award Recognition', desc: 'Won the Nepal Design Excellence Award for Brand Identity.' },
  { year: '2024', title: '200+ Projects Delivered', desc: 'Celebrated delivering over 200 successful projects across all verticals.' },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="bg-brand-dark text-light-gray min-h-screen">

        {/* Hero */}
        <section className="relative pt-32 pb-24 px-6 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-accent-purple/10 blur-[120px] -translate-y-1/2" />
          <div className="absolute top-0 right-1/4 w-[400px] h-[400px] rounded-full bg-primary-blue/10 blur-[100px] -translate-y-1/3" />
          <div className="relative max-w-5xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
              className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8"
            >
              <span className="text-xs font-semibold tracking-wider text-light-gray/80 uppercase">About NStudio</span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}
              className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6"
            >
              We Craft <span className="text-gradient-primary">Digital Legends</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl text-light-gray/60 max-w-3xl mx-auto leading-relaxed mb-10"
            >
              NStudio is Nepal&apos;s premier creative digital studio — a team of designers, engineers, and storytellers united by a singular obsession: making brands unforgettable.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <Link href="#team" className="px-6 py-3 rounded-full bg-white text-brand-dark font-semibold text-sm hover:bg-light-gray transition-all flex items-center gap-2">
                Meet the Team <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="#contact" className="px-6 py-3 rounded-full bg-white/5 border border-white/10 hover:border-white/25 text-white font-semibold text-sm transition-all">
                Work With Us
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Stats Bar */}
        <section className="py-12 border-y border-white/5">
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '200+', label: 'Projects Delivered' },
              { value: '50+', label: 'Happy Clients' },
              { value: '6+', label: 'Years of Excellence' },
              { value: '11', label: 'Services Offered' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-4xl font-extrabold text-gradient-primary mb-2">{stat.value}</div>
                <div className="text-sm text-light-gray/50 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Mission */}
        <section className="py-24 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Our <span className="text-gradient-blue-purple">Mission</span></h2>
            <p className="text-xl text-light-gray/60 leading-relaxed">
              To democratize world-class design and technology for businesses across Nepal and beyond — delivering solutions that are not only visually stunning but strategically impactful, measurably effective, and built to last.
            </p>
          </div>
        </section>

        {/* Values */}
        <section className="py-24 px-6 bg-white/[0.02]">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">What Drives <span className="text-gradient-purple-orange">Us</span></h2>
              <p className="text-light-gray/50 max-w-xl mx-auto">The principles that define how we work, think, and create.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {values.map((v, i) => (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-panel rounded-2xl p-8 hover:border-white/15 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-blue to-accent-purple flex items-center justify-center text-white mb-5 group-hover:scale-110 transition-transform">
                    {v.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{v.title}</h3>
                  <p className="text-light-gray/55 leading-relaxed">{v.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section id="team" className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">The <span className="text-gradient-primary">Minds</span> Behind NStudio</h2>
              <p className="text-light-gray/50 max-w-xl mx-auto">A diverse team of passionate creatives and engineers, united by craft.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {team.map((member, i) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-panel rounded-2xl p-8 text-center hover:border-white/15 transition-all group"
                >
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${member.color} flex items-center justify-center text-white text-2xl font-bold mx-auto mb-5 group-hover:scale-105 transition-transform shadow-lg`}>
                    {member.initials}
                  </div>
                  <h3 className="text-lg font-bold mb-1">{member.name}</h3>
                  <p className="text-xs text-primary-blue font-semibold uppercase tracking-wider mb-4">{member.role}</p>
                  <p className="text-light-gray/55 text-sm leading-relaxed">{member.bio}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-24 px-6 bg-white/[0.02]">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Our <span className="text-gradient-blue-purple">Journey</span></h2>
            </div>
            <div className="relative">
              <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-blue via-accent-purple to-accent-orange opacity-30" />
              <div className="space-y-12">
                {milestones.map((m, i) => (
                  <motion.div
                    key={m.year}
                    initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.1 }}
                    className={`flex items-start gap-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                  >
                    <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'} pl-16 md:pl-0`}>
                      <div className="glass-panel rounded-xl p-6 inline-block text-left max-w-sm">
                        <div className="text-primary-blue font-bold text-sm mb-1">{m.year}</div>
                        <div className="font-bold text-lg mb-2">{m.title}</div>
                        <div className="text-light-gray/55 text-sm">{m.desc}</div>
                      </div>
                    </div>
                    <div className="hidden md:flex flex-shrink-0 w-4 h-4 rounded-full bg-gradient-to-br from-primary-blue to-accent-purple border-4 border-brand-dark mt-6 relative z-10" />
                    <div className="flex-1" />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-6">
          <div className="max-w-3xl mx-auto text-center glass-panel rounded-3xl p-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Build Something <span className="text-gradient-primary">Extraordinary?</span></h2>
            <p className="text-light-gray/55 mb-8 leading-relaxed">Let&apos;s collaborate and bring your vision to life with design and engineering that sets you apart.</p>
            <Link href="/#contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-primary-blue to-accent-purple text-white font-semibold hover:shadow-lg hover:shadow-primary-blue/20 transition-all hover:scale-105">
              Start Your Project <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
