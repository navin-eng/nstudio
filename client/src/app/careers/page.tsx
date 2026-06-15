'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Briefcase, MapPin, Clock, ArrowRight, ChevronRight, Users, Zap, Heart, Globe } from 'lucide-react';
import Link from 'next/link';

const openRoles = [
  {
    title: 'Senior UI/UX Designer',
    department: 'Design',
    type: 'Full-Time',
    location: 'Kathmandu / Remote',
    desc: 'Lead the design of premium digital products. You will own the full design process — from wireframes to polished Figma prototypes.',
    requirements: ['3+ years in UI/UX design', 'Figma expertise', 'Portfolio of shipped products', 'Understanding of design systems'],
    color: 'from-primary-blue to-accent-purple',
  },
  {
    title: 'Full-Stack Developer',
    department: 'Engineering',
    type: 'Full-Time',
    location: 'Kathmandu / Remote',
    desc: 'Build exceptional web applications with React, Next.js, and Node.js. You will work on client projects ranging from marketing sites to full SaaS platforms.',
    requirements: ['4+ years React / Next.js', 'Node.js & REST APIs', 'TypeScript proficiency', 'PostgreSQL / Prisma experience'],
    color: 'from-accent-purple to-accent-orange',
  },
  {
    title: 'Brand Strategist',
    department: 'Strategy',
    type: 'Full-Time',
    location: 'Kathmandu',
    desc: 'Shape the visual and verbal identity of our clients\' brands. You will run discovery workshops, develop brand guidelines, and craft compelling brand stories.',
    requirements: ['Proven branding portfolio', 'Adobe Creative Suite', 'Workshop facilitation', 'Copywriting skills'],
    color: 'from-accent-orange to-primary-blue',
  },
  {
    title: 'Digital Marketing Specialist',
    department: 'Marketing',
    type: 'Full-Time',
    location: 'Kathmandu / Remote',
    desc: 'Drive measurable growth for clients through data-driven digital marketing campaigns across SEO, social media, and paid advertising.',
    requirements: ['SEO & SEM experience', 'Google Ads & Meta Ads', 'Analytics & reporting', 'Content strategy skills'],
    color: 'from-primary-blue to-accent-orange',
  },
  {
    title: 'Motion Graphics Designer',
    department: 'Design',
    type: 'Contract',
    location: 'Remote',
    desc: 'Create captivating motion graphics, animated ads, and video content for our clients\' social media and digital campaigns.',
    requirements: ['After Effects proficiency', 'Video editing skills', 'Animation portfolio', 'Creative storytelling'],
    color: 'from-accent-purple to-primary-blue',
  },
  {
    title: 'Project Coordinator',
    department: 'Operations',
    type: 'Full-Time',
    location: 'Kathmandu',
    desc: 'Coordinate client projects from kickoff to delivery, ensuring timelines are met and communication flows smoothly between the studio and clients.',
    requirements: ['Project management experience', 'Excellent communication', 'Proficiency in Notion / Trello', 'Problem-solving mindset'],
    color: 'from-accent-orange to-accent-purple',
  },
];

const perks = [
  { icon: <Zap className="w-5 h-5" />, title: 'Creative Freedom', desc: 'Work on diverse, challenging projects that push creative boundaries.' },
  { icon: <Globe className="w-5 h-5" />, title: 'Remote Friendly', desc: 'Flexible work arrangements — office, remote, or hybrid.' },
  { icon: <Heart className="w-5 h-5" />, title: 'Health Benefits', desc: 'Full health insurance for you and your family.' },
  { icon: <Users className="w-5 h-5" />, title: 'Great Team Culture', desc: 'Collaborative, inclusive, and growth-focused environment.' },
  { icon: <Briefcase className="w-5 h-5" />, title: 'Learning Budget', desc: 'NPR 50,000/year for courses, books, and conferences.' },
  { icon: <ArrowRight className="w-5 h-5" />, title: 'Career Growth', desc: 'Clear paths for advancement, with regular performance reviews.' },
];

export default function CareersPage() {
  const [selectedRole, setSelectedRole] = useState<typeof openRoles[0] | null>(null);

  return (
    <>
      <Navbar />
      <main className="bg-brand-dark text-light-gray min-h-screen">

        {/* Hero */}
        <section className="relative pt-32 pb-20 px-6 overflow-hidden text-center">
          <div className="absolute top-0 right-1/4 w-[450px] h-[450px] rounded-full bg-primary-blue/10 blur-[120px] -translate-y-1/2" />
          <div className="relative max-w-4xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8">
              <span className="text-xs font-semibold tracking-wider text-light-gray/80 uppercase">We&apos;re Hiring</span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
              Build the <span className="text-gradient-primary">Future of Design</span> With Us
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="text-xl text-light-gray/60 max-w-2xl mx-auto leading-relaxed">
              Join a passionate team of creatives and engineers on a mission to craft the world&apos;s most compelling digital experiences.
            </motion.p>
          </div>
        </section>

        {/* Perks */}
        <section className="py-20 px-6 bg-white/[0.02]">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-3">Why <span className="text-gradient-blue-purple">NStudio?</span></h2>
              <p className="text-light-gray/50">We invest in our people as much as our craft.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {perks.map((p, i) => (
                <motion.div key={p.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                  className="glass-panel rounded-2xl p-6 flex items-start gap-4 hover:border-white/20 transition-all group">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-blue to-accent-purple flex items-center justify-center text-white flex-shrink-0 group-hover:scale-110 transition-transform">
                    {p.icon}
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">{p.title}</h3>
                    <p className="text-sm text-light-gray/55">{p.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Open Roles */}
        <section className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-3">Open <span className="text-gradient-primary">Positions</span></h2>
              <p className="text-light-gray/50">{openRoles.length} roles currently open</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {openRoles.map((role, i) => (
                <motion.div
                  key={role.title}
                  initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  onClick={() => setSelectedRole(selectedRole?.title === role.title ? null : role)}
                  className="glass-panel rounded-2xl p-7 cursor-pointer hover:border-white/20 transition-all group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold mb-2 group-hover:text-primary-blue transition-colors">{role.title}</h3>
                      <div className="flex flex-wrap gap-2">
                        <span className="inline-flex items-center gap-1 text-xs text-light-gray/60 bg-white/5 rounded-full px-3 py-1">
                          <Briefcase className="w-3 h-3" /> {role.department}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-light-gray/60 bg-white/5 rounded-full px-3 py-1">
                          <Clock className="w-3 h-3" /> {role.type}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-light-gray/60 bg-white/5 rounded-full px-3 py-1">
                          <MapPin className="w-3 h-3" /> {role.location}
                        </span>
                      </div>
                    </div>
                    <ChevronRight className={`w-5 h-5 text-light-gray/30 transition-transform group-hover:text-primary-blue ${selectedRole?.title === role.title ? 'rotate-90' : ''}`} />
                  </div>
                  <p className="text-sm text-light-gray/60 leading-relaxed mb-4">{role.desc}</p>
                  {selectedRole?.title === role.title && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="border-t border-white/5 pt-4 mt-2">
                      <h4 className="text-sm font-semibold mb-3 text-light-gray/80">Requirements</h4>
                      <ul className="space-y-2 mb-5">
                        {role.requirements.map((r) => (
                          <li key={r} className="flex items-center gap-2 text-sm text-light-gray/60">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary-blue flex-shrink-0" />
                            {r}
                          </li>
                        ))}
                      </ul>
                      <Link
                        href={`mailto:careers@nstudio.com?subject=Application: ${role.title}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary-blue to-accent-purple text-white text-sm font-semibold hover:shadow-lg hover:shadow-primary-blue/20 transition-all"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Apply for This Role <ArrowRight className="w-4 h-4" />
                      </Link>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Open Application */}
        <section className="py-16 px-6">
          <div className="max-w-3xl mx-auto glass-panel rounded-3xl p-10 text-center">
            <h2 className="text-2xl font-bold mb-3">Don&apos;t see your <span className="text-gradient-primary">role listed?</span></h2>
            <p className="text-light-gray/55 mb-6 text-sm leading-relaxed">We&apos;re always looking for exceptional talent. Send us your portfolio and a note about what you&apos;d bring to NStudio.</p>
            <Link href="mailto:careers@nstudio.com" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-brand-dark font-semibold text-sm hover:bg-light-gray transition-all">
              Send Open Application <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
