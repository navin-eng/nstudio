'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Clock, ArrowRight, Tag } from 'lucide-react';

const categories = ['All', 'Design', 'Development', 'Branding', 'Marketing', 'Photography'];

const posts = [
  {
    slug: 'apple-design-principles',
    category: 'Design',
    title: 'The 7 Apple Design Principles Every Studio Should Follow',
    excerpt: 'Apple has defined the gold standard of digital product design. We break down the core principles that make their products feel magical — and how to apply them.',
    readTime: '6 min read',
    date: 'June 10, 2024',
    tag: 'Featured',
    gradient: 'from-primary-blue to-accent-purple',
  },
  {
    slug: 'brand-identity-2024',
    category: 'Branding',
    title: 'What Makes a Great Brand Identity in 2024?',
    excerpt: 'Brand identity has evolved far beyond a logo. We explore the full visual language strategy needed to build a brand that resonates in today\'s hyper-connected market.',
    readTime: '8 min read',
    date: 'May 28, 2024',
    tag: 'Popular',
    gradient: 'from-accent-purple to-accent-orange',
  },
  {
    slug: 'nextjs-for-agencies',
    category: 'Development',
    title: 'Why We Build Every Client Website with Next.js',
    excerpt: 'After testing every modern framework, we settled on Next.js as our default. Here\'s the technical and business case for our decision.',
    readTime: '10 min read',
    date: 'May 15, 2024',
    tag: 'Technical',
    gradient: 'from-accent-orange to-primary-blue',
  },
  {
    slug: 'seo-mistakes-2024',
    category: 'Marketing',
    title: '12 SEO Mistakes Killing Your Website\'s Growth',
    excerpt: 'We audit dozens of websites every month. These are the most common SEO mistakes we find — and the exact fixes that drive real organic traffic results.',
    readTime: '7 min read',
    date: 'May 2, 2024',
    tag: null,
    gradient: 'from-primary-blue to-accent-orange',
  },
  {
    slug: 'product-photography-tips',
    category: 'Photography',
    title: 'Professional Product Photography: A Studio Guide',
    excerpt: 'Great product photos dramatically increase conversion rates. Our lead photographer shares the gear, lighting techniques, and post-processing workflow we use for clients.',
    readTime: '9 min read',
    date: 'April 20, 2024',
    tag: null,
    gradient: 'from-accent-purple to-primary-blue',
  },
  {
    slug: 'color-psychology-branding',
    category: 'Branding',
    title: 'Color Psychology: How Color Shapes Brand Perception',
    excerpt: 'Every color choice in your brand communicates something — often subconsciously. We dive deep into color psychology and how we use it to craft powerful brand identities.',
    readTime: '5 min read',
    date: 'April 8, 2024',
    tag: null,
    gradient: 'from-accent-orange to-accent-purple',
  },
  {
    slug: 'ui-animation-guide',
    category: 'Design',
    title: 'The Art of UI Micro-Animations: Less Is More',
    excerpt: 'Micro-animations, done well, elevate UX from functional to delightful. Here\'s our guide to using motion purposefully without overwhelming the user.',
    readTime: '6 min read',
    date: 'March 25, 2024',
    tag: null,
    gradient: 'from-primary-blue to-accent-purple',
  },
  {
    slug: 'social-media-strategy',
    category: 'Marketing',
    title: 'Building a Social Media Strategy That Actually Works',
    excerpt: 'Posting consistently is not a strategy. We break down the content matrix, platform-specific tactics, and analytics frameworks we use for our top-performing clients.',
    readTime: '11 min read',
    date: 'March 10, 2024',
    tag: null,
    gradient: 'from-accent-purple to-accent-orange',
  },
  {
    slug: 'mobile-first-design',
    category: 'Development',
    title: 'Mobile-First Design: Building for the 6 Billion',
    excerpt: 'Over 60% of web traffic is mobile. Yet most websites are still designed desktop-first. We explain why this matters and how to fix your design process.',
    readTime: '7 min read',
    date: 'February 22, 2024',
    tag: null,
    gradient: 'from-accent-orange to-primary-blue',
  },
];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const filtered = activeCategory === 'All' ? posts : posts.filter(p => p.category === activeCategory);
  const featured = posts[0];
  const rest = filtered.filter(p => p.slug !== featured.slug);

  return (
    <>
      <Navbar />
      <main className="bg-brand-dark text-light-gray min-h-screen">

        {/* Hero */}
        <section className="relative pt-32 pb-16 px-6 text-center overflow-hidden">
          <div className="absolute top-0 left-1/4 w-[400px] h-[400px] rounded-full bg-accent-purple/10 blur-[120px] -translate-y-1/2" />
          <div className="relative max-w-3xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8">
              <span className="text-xs font-semibold tracking-wider text-light-gray/80 uppercase">Insights & Ideas</span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="text-5xl md:text-6xl font-extrabold tracking-tight mb-4">
              The NStudio <span className="text-gradient-primary">Blog</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="text-xl text-light-gray/60">
              Design thinking, development insights, and creative strategy — straight from our studio.
            </motion.p>
          </div>
        </section>

        {/* Featured Post */}
        {activeCategory === 'All' && (
          <section className="px-6 pb-16">
            <div className="max-w-6xl mx-auto">
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                className="relative glass-panel rounded-3xl p-8 md:p-12 overflow-hidden group hover:border-white/20 transition-all cursor-pointer">
                <div className={`absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-gradient-to-br ${featured.gradient} opacity-10 blur-[80px] -translate-y-1/2 translate-x-1/4`} />
                <div className="relative">
                  <div className="flex flex-wrap items-center gap-3 mb-6">
                    <span className="px-3 py-1 rounded-full bg-gradient-to-r from-primary-blue to-accent-purple text-white text-xs font-bold">Featured</span>
                    <span className="flex items-center gap-1.5 text-xs text-light-gray/50"><Tag className="w-3 h-3" /> {featured.category}</span>
                    <span className="flex items-center gap-1.5 text-xs text-light-gray/50"><Clock className="w-3 h-3" /> {featured.readTime}</span>
                    <span className="text-xs text-light-gray/40">{featured.date}</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-4 group-hover:text-primary-blue transition-colors max-w-2xl">{featured.title}</h2>
                  <p className="text-light-gray/60 leading-relaxed mb-6 max-w-2xl">{featured.excerpt}</p>
                  <div className="flex items-center gap-2 text-primary-blue font-semibold text-sm group-hover:gap-4 transition-all">
                    Read Article <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        )}

        {/* Category Filters */}
        <section className="px-6 pb-8">
          <div className="max-w-6xl mx-auto flex flex-wrap gap-3">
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

        {/* Post Grid */}
        <section className="px-6 pb-24">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(activeCategory === 'All' ? rest : filtered).map((post, i) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                className="glass-panel rounded-2xl overflow-hidden hover:border-white/20 transition-all group cursor-pointer flex flex-col"
              >
                {/* Color band */}
                <div className={`h-1.5 bg-gradient-to-r ${post.gradient} w-full`} />
                <div className="p-7 flex flex-col flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    {post.tag && (
                      <span className="px-2.5 py-0.5 rounded-full bg-primary-blue/10 text-primary-blue text-xs font-semibold">{post.tag}</span>
                    )}
                    <span className="flex items-center gap-1.5 text-xs text-light-gray/50"><Tag className="w-3 h-3" /> {post.category}</span>
                  </div>
                  <h3 className="text-lg font-bold mb-3 leading-snug group-hover:text-primary-blue transition-colors">{post.title}</h3>
                  <p className="text-sm text-light-gray/55 leading-relaxed mb-5 flex-1">{post.excerpt}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <span className="flex items-center gap-1.5 text-xs text-light-gray/40"><Clock className="w-3 h-3" /> {post.readTime}</span>
                    <span className="text-xs text-light-gray/40">{post.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-primary-blue font-semibold text-sm mt-4 group-hover:gap-4 transition-all">
                    Read More <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="py-24 px-6 bg-white/[0.02]">
          <div className="max-w-2xl mx-auto glass-panel rounded-3xl p-10 text-center">
            <h2 className="text-2xl font-bold mb-3">Get fresh insights <span className="text-gradient-primary">every week</span></h2>
            <p className="text-light-gray/55 mb-6 text-sm">Join 1,200+ designers and founders who get our best articles delivered to their inbox.</p>
            <form className="flex gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-primary-blue outline-none text-sm text-white placeholder-light-gray/30 transition-colors"
              />
              <button
                type="submit"
                className="px-5 py-3 rounded-xl bg-gradient-to-r from-primary-blue to-accent-purple text-white font-semibold text-sm hover:shadow-lg hover:shadow-primary-blue/20 transition-all flex-shrink-0"
              >
                Subscribe
              </button>
            </form>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
