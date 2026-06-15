'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Check, ArrowRight, Zap, Shield, Star } from 'lucide-react';
import Link from 'next/link';

const plans = [
  {
    name: 'Starter',
    subtitle: 'Perfect for small businesses',
    price: { monthly: 299, annual: 249 },
    color: 'border-white/10',
    badge: null,
    features: [
      'Brand Identity (Logo + Colors)',
      '5-Page Website Design',
      'Basic SEO Setup',
      'Social Media Kit (3 platforms)',
      '2 Revision Rounds',
      '14-Day Delivery',
      'Email Support',
    ],
    cta: 'Get Started',
    ctaStyle: 'bg-white/5 border border-white/15 hover:border-white/30 text-white',
  },
  {
    name: 'Growth',
    subtitle: 'For scaling businesses',
    price: { monthly: 699, annual: 579 },
    color: 'border-primary-blue/40',
    badge: 'Most Popular',
    features: [
      'Complete Brand Identity System',
      '10-Page Website + CMS',
      'Advanced SEO & Analytics',
      'Social Media Strategy (6 platforms)',
      'UI/UX Design (up to 15 screens)',
      '5 Revision Rounds',
      '30-Day Delivery',
      'Priority Support',
      'Monthly Performance Report',
    ],
    cta: 'Start Growing',
    ctaStyle: 'bg-gradient-to-r from-primary-blue to-accent-purple text-white shadow-lg hover:shadow-primary-blue/30',
  },
  {
    name: 'Enterprise',
    subtitle: 'Full-scale digital transformation',
    price: { monthly: 1499, annual: 1249 },
    color: 'border-accent-purple/30',
    badge: 'Best Value',
    features: [
      'Full Brand + Visual Identity System',
      'Custom Web App / Mobile App',
      'E-commerce Integration',
      'Full Digital Marketing Suite',
      'Photography & Video Production',
      'Motion Graphics Package',
      'Dedicated Project Manager',
      'Unlimited Revisions',
      '24/7 Priority Support',
      'Quarterly Strategy Reviews',
    ],
    cta: 'Contact Sales',
    ctaStyle: 'bg-white text-brand-dark hover:bg-light-gray font-bold',
  },
];

const addons = [
  { name: 'Logo Design', price: '$149', desc: 'Premium logo with 3 concepts' },
  { name: 'Extra Web Page', price: '$79/page', desc: 'Additional website pages' },
  { name: 'Video Ad (30s)', price: '$399', desc: 'Script, shoot & edit' },
  { name: 'Social Content Pack', price: '$199/mo', desc: '20 posts/month across platforms' },
  { name: 'Photography Session', price: '$249', desc: '4-hour shoot with editing' },
  { name: 'SEO Monthly', price: '$299/mo', desc: 'Ongoing optimization & reporting' },
];

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main className="bg-brand-dark text-light-gray min-h-screen">

        {/* Hero */}
        <section className="relative pt-32 pb-20 px-6 overflow-hidden text-center">
          <div className="absolute top-0 left-1/3 w-[400px] h-[400px] rounded-full bg-primary-blue/10 blur-[100px] -translate-y-1/2" />
          <div className="absolute top-0 right-1/3 w-[400px] h-[400px] rounded-full bg-accent-purple/10 blur-[100px] -translate-y-1/3" />
          <div className="relative max-w-4xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8">
              <span className="text-xs font-semibold tracking-wider text-light-gray/80 uppercase">Transparent Pricing</span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
              Simple, <span className="text-gradient-primary">Honest</span> Pricing
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="text-xl text-light-gray/60 max-w-2xl mx-auto leading-relaxed">
              No hidden fees. No surprises. Pick the plan that fits your goals — or build a custom package with our team.
            </motion.p>
          </div>
        </section>

        {/* Plans */}
        <section className="py-16 px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className={`relative glass-panel rounded-3xl p-8 border ${plan.color} flex flex-col`}
              >
                {plan.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1.5 rounded-full bg-gradient-to-r from-primary-blue to-accent-purple text-white text-xs font-bold shadow-lg">
                      {plan.badge}
                    </span>
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-1">{plan.name}</h3>
                  <p className="text-light-gray/50 text-sm">{plan.subtitle}</p>
                </div>
                <div className="mb-8">
                  <div className="flex items-end gap-1">
                    <span className="text-5xl font-extrabold">${plan.price.monthly}</span>
                    <span className="text-light-gray/40 mb-2">/project</span>
                  </div>
                  <p className="text-sm text-primary-blue mt-1">Save ${(plan.price.monthly - plan.price.annual) * 12}/yr with annual billing</p>
                </div>
                <ul className="space-y-3 mb-10 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <Check className="w-4 h-4 text-primary-blue flex-shrink-0 mt-0.5" />
                      <span className="text-light-gray/75">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/#contact"
                  className={`w-full py-3.5 rounded-2xl text-center text-sm font-semibold transition-all hover:scale-[1.02] flex items-center justify-center gap-2 ${plan.ctaStyle}`}
                >
                  {plan.cta} <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Trust indicators */}
        <section className="py-12 px-6">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: <Zap className="w-5 h-5" />, title: 'Fast Turnaround', desc: 'Agile delivery with weekly check-ins and milestone updates.' },
              { icon: <Shield className="w-5 h-5" />, title: 'Money-Back Guarantee', desc: 'Not satisfied? Get a full refund within the first 7 days.' },
              { icon: <Star className="w-5 h-5" />, title: '5-Star Quality', desc: 'Every project is reviewed by our senior quality team before delivery.' },
            ].map((item) => (
              <div key={item.title} className="glass-panel rounded-2xl p-6 flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-blue to-accent-purple flex items-center justify-center text-white flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-bold mb-1">{item.title}</h3>
                  <p className="text-sm text-light-gray/55">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Add-ons */}
        <section className="py-24 px-6 bg-white/[0.02]">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-3">À La Carte <span className="text-gradient-purple-orange">Add-ons</span></h2>
              <p className="text-light-gray/50">Customize your plan with individual services.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {addons.map((addon, i) => (
                <motion.div key={addon.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                  className="glass-panel rounded-2xl p-6 flex items-center justify-between hover:border-white/20 transition-all group">
                  <div>
                    <div className="font-semibold mb-0.5">{addon.name}</div>
                    <div className="text-xs text-light-gray/50">{addon.desc}</div>
                  </div>
                  <div className="text-primary-blue font-bold text-sm ml-4 flex-shrink-0">{addon.price}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ teaser */}
        <section className="py-24 px-6">
          <div className="max-w-3xl mx-auto text-center glass-panel rounded-3xl p-12">
            <h2 className="text-3xl font-bold mb-4">Still have <span className="text-gradient-primary">questions?</span></h2>
            <p className="text-light-gray/55 mb-8">Check out our FAQ or talk directly to our team — we&apos;re happy to build a custom package for you.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/faq" className="px-6 py-3 rounded-full bg-white/5 border border-white/10 hover:border-white/25 text-sm font-semibold transition-all">
                View FAQ
              </Link>
              <Link href="/#contact" className="px-6 py-3 rounded-full bg-gradient-to-r from-primary-blue to-accent-purple text-white text-sm font-semibold hover:shadow-lg hover:shadow-primary-blue/20 transition-all flex items-center gap-2">
                Get a Custom Quote <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
