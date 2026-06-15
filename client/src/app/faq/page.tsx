'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ChevronDown, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const categories = ['All', 'Services', 'Pricing', 'Process', 'Technical', 'Support'];

const faqs = [
  {
    category: 'Services',
    question: 'What services does NStudio offer?',
    answer: 'NStudio provides a comprehensive suite of 11 creative digital services: Graphic Design, Branding, UI/UX Design, Web Development, Mobile App Development, Photography, Videography, Video Editing, Social Media Marketing, Motion Graphics, and Content Creation.',
  },
  {
    category: 'Services',
    question: 'Can you handle end-to-end projects from design to development?',
    answer: 'Absolutely. Our studio is structured to handle complete digital projects — from initial brand strategy and design through to full-stack web or mobile development, launch, and ongoing support. We are a true one-stop creative studio.',
  },
  {
    category: 'Pricing',
    question: 'How is your pricing structured?',
    answer: 'We offer three main plans (Starter, Growth, Enterprise) as well as custom quotes for unique projects. Pricing is transparent with no hidden fees. We also offer à la carte add-ons for individual services.',
  },
  {
    category: 'Pricing',
    question: 'Do you offer payment plans or installments?',
    answer: 'Yes! For projects over $500, we offer flexible payment schedules — typically 50% upfront and 50% upon final delivery. For enterprise projects, we can arrange milestone-based payment structures.',
  },
  {
    category: 'Pricing',
    question: 'Is there a money-back guarantee?',
    answer: 'We offer a 7-day satisfaction guarantee after project delivery. If you are not satisfied with the initial deliverables, we will work to resolve your concerns or refund your payment.',
  },
  {
    category: 'Process',
    question: 'What does your design process look like?',
    answer: 'Our process follows 5 key phases: Discovery (understanding your goals and vision), Strategy (defining approach and architecture), Design (creating high-fidelity mockups and prototypes), Development (building and testing), and Launch (deployment and handover). Each phase includes client check-ins and revision rounds.',
  },
  {
    category: 'Process',
    question: 'How long does a typical project take?',
    answer: 'Project timelines vary by scope: Logo design typically takes 5–7 days, a 5-page website 14–21 days, a full brand identity 3–4 weeks, and a custom web application 6–12 weeks. We always provide a detailed timeline at project kickoff.',
  },
  {
    category: 'Process',
    question: 'How many revision rounds are included?',
    answer: 'Revision rounds depend on your plan: Starter includes 2 rounds, Growth includes 5 rounds, and Enterprise includes unlimited revisions. We can also add revision packs as an add-on for any plan.',
  },
  {
    category: 'Technical',
    question: 'What technologies do you build with?',
    answer: 'Our development stack includes React, Next.js, TypeScript, Node.js, and React Native for apps. We also work with WordPress, Shopify, and Webflow for CMS projects. Our cloud deployments use Vercel, AWS, and DigitalOcean.',
  },
  {
    category: 'Technical',
    question: 'Will I own all the files and source code after delivery?',
    answer: 'Yes, upon final payment you receive full ownership of all design files (Figma, Adobe Illustrator/Photoshop), source code, and assets. We hand over all project files along with setup documentation.',
  },
  {
    category: 'Support',
    question: 'Do you offer post-launch support and maintenance?',
    answer: 'Yes. We offer monthly maintenance plans starting at $99/month that cover security updates, content updates, performance monitoring, and bug fixes. All Enterprise plans include 3 months of free post-launch support.',
  },
  {
    category: 'Support',
    question: 'How do I get started with NStudio?',
    answer: 'Simply fill out our contact form or email us at hello@nstudio.com. We will schedule a free 30-minute discovery call to understand your needs, then send you a tailored proposal within 48 hours.',
  },
];

function FAQItem({ faq, index }: { faq: typeof faqs[0]; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }}
      className="glass-panel rounded-2xl overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-6 text-left hover:bg-white/[0.03] transition-colors"
        id={`faq-${index}`}
      >
        <span className="font-semibold text-light-gray pr-4">{faq.question}</span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3 }} className="flex-shrink-0">
          <ChevronDown className="w-5 h-5 text-light-gray/50" />
        </motion.div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 text-light-gray/60 leading-relaxed border-t border-white/5 pt-4">
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const filtered = activeCategory === 'All' ? faqs : faqs.filter(f => f.category === activeCategory);

  return (
    <>
      <Navbar />
      <main className="bg-brand-dark text-light-gray min-h-screen">

        {/* Hero */}
        <section className="relative pt-32 pb-20 px-6 text-center overflow-hidden">
          <div className="absolute top-0 left-1/4 w-[400px] h-[400px] rounded-full bg-accent-purple/10 blur-[120px] -translate-y-1/2" />
          <div className="relative max-w-3xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8">
              <span className="text-xs font-semibold tracking-wider text-light-gray/80 uppercase">Got Questions?</span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
              Frequently Asked <span className="text-gradient-primary">Questions</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="text-xl text-light-gray/60 leading-relaxed">
              Everything you need to know about working with NStudio.
            </motion.p>
          </div>
        </section>

        {/* Category Filters */}
        <section className="px-6 pb-6">
          <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-primary-blue to-accent-purple text-white shadow-lg'
                    : 'bg-white/5 border border-white/10 text-light-gray/70 hover:border-white/25'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="py-12 px-6">
          <div className="max-w-4xl mx-auto space-y-4">
            <AnimatePresence mode="wait">
              {filtered.map((faq, i) => (
                <FAQItem key={faq.question} faq={faq} index={i} />
              ))}
            </AnimatePresence>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-6">
          <div className="max-w-3xl mx-auto text-center glass-panel rounded-3xl p-12">
            <h2 className="text-3xl font-bold mb-4">Can&apos;t find your <span className="text-gradient-primary">answer?</span></h2>
            <p className="text-light-gray/55 mb-8">Our team is always ready to help. Reach out and we&apos;ll get back to you within 2 business hours.</p>
            <Link href="/#contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-primary-blue to-accent-purple text-white font-semibold hover:shadow-lg hover:shadow-primary-blue/20 transition-all hover:scale-105">
              Contact Us <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
