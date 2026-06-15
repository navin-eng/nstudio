'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, Users, Award, Clock } from 'lucide-react';

export default function StatsTimeline() {
  const stats = [
    { label: 'Completed Projects', value: '150+', icon: CheckCircle2, color: 'text-primary-blue' },
    { label: 'Creative Specialists', value: '15+', icon: Users, color: 'text-accent-purple' },
    { label: 'Client Satisfaction', value: '98%', icon: Award, color: 'text-accent-orange' },
    { label: 'Years in Design & Code', value: '6+', icon: Clock, color: 'text-primary-blue' },
  ];

  const steps = [
    { stage: '01', title: 'Inquiry', description: 'We align on your digital concept, targets, and creative expectations.' },
    { stage: '02', title: 'Quotation', description: 'We provide structured scopes of work, sprint plans, and pricing contracts.' },
    { stage: '03', title: 'Approved', description: 'Contracts signed, timelines set, and project workspace environments deployed.' },
    { stage: '04', title: 'Design', description: 'Wireframing, mood boards, Figma prototypes, and cinematic outlines are made.' },
    { stage: '05', title: 'Development', description: 'Clean Next.js coding, asset rendering, and database integrations are built.' },
    { stage: '06', title: 'Revision', description: 'We hold direct visual audits and refine layout alignments based on feedback.' },
    { stage: '07', title: 'Testing', description: 'Multi-device responsive tests, load speed diagnostics, and security auditing.' },
    { stage: '08', title: 'Completed', description: 'The code is finalized, assets exported, and staging build verified.' },
    { stage: '09', title: 'Delivered', description: 'We launch production servers, hand over credentials, and transition to support.' },
  ];

  return (
    <section id="process" className="relative py-24 bg-brand-dark/30 px-6 border-t border-white/5">
      {/* Background radial accent */}
      <div className="absolute top-[30%] left-[50%] -translate-x-1/2 w-[400px] h-[400px] rounded-full bg-primary-blue/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl">
        {/* Statistics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-28">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-panel p-6 rounded-2xl text-center flex flex-col items-center justify-center"
              >
                <div className={`p-3 rounded-full bg-white/5 mb-4 ${stat.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-4xl font-extrabold text-white tracking-tight mb-1">
                  {stat.value}
                </span>
                <span className="text-xs text-light-gray/50 uppercase tracking-widest font-medium">
                  {stat.label}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Process Timeline */}
        <div className="max-w-4xl mx-auto">
          {/* Timeline Title */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-extrabold mb-4 font-sans">
              Our <span className="text-gradient-primary">Project Delivery Pipeline</span>
            </h2>
            <p className="text-sm sm:text-base text-light-gray/60 max-w-lg mx-auto leading-relaxed">
              We design and develop projects through 9 standardized lifecycle statuses to ensure pixel-perfect delivery.
            </p>
          </div>

          {/* Timeline Steps */}
          <div className="relative pl-6 sm:pl-8 border-l border-white/10 space-y-12">
            {steps.map((step) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: 0.05 }}
                className="relative group"
              >
                {/* Connector Dot */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-[11px] h-[11px] rounded-full bg-brand-dark border-2 border-primary-blue group-hover:bg-primary-blue group-hover:scale-125 transition-all duration-300 shadow-[0_0_8px_rgba(29,161,217,0.5)]" />

                {/* Stage Header */}
                <div className="flex items-center space-x-3 mb-2">
                  <span className="text-xs font-bold font-mono text-primary-blue/70">
                    {step.stage}
                  </span>
                  <h3 className="text-xl font-bold text-white group-hover:text-primary-blue transition-colors">
                    {step.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-light-gray/60 leading-relaxed max-w-2xl">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
