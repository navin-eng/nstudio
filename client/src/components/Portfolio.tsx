'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, FolderOpen, ArrowRight } from 'lucide-react';

type CaseStudy = {
  client?: string;
  duration?: string;
  services?: string[];
};

type PortfolioItem = {
  id: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  caseStudy?: CaseStudy | string | null;
};

// Static fallbacks in case API server is starting up or offline
const STATIC_FALLBACKS: PortfolioItem[] = [
  {
    id: '1',
    title: 'Vespera - Premium Brand Identity',
    description: 'A complete brand redesign for an eco-conscious luxury cosmetic label, featuring custom hand-lettered logomarks and sustainable packaging guidelines.',
    category: 'BRANDING',
    imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
    caseStudy: {
      client: 'Vespera Organics',
      duration: '4 Weeks',
      services: ['Brand Strategy', 'Logo Design', 'Packaging'],
    },
  },
  {
    id: '2',
    title: 'AeroBank Mobile App Interface',
    description: 'UX and UI overhaul for Nepal’s leading digital banking portal. We simplified transactions into a sleek 3-tap action pipeline.',
    category: 'UI_UX',
    imageUrl: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80',
    caseStudy: {
      client: 'AeroBank Ltd.',
      duration: '8 Weeks',
      services: ['UX Research', 'Figma Prototyping', 'UI Design'],
    },
  },
  {
    id: '3',
    title: 'Himalayan Expeditions Web Platform',
    description: 'An interactive tour reservation portal featuring 3D route previews, real-time weather integration, and secure Stripe payment processing.',
    category: 'WEB_DEV',
    imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
    caseStudy: {
      client: 'Himalayan Expeditions Inc.',
      duration: '12 Weeks',
      services: ['Next.js App', 'REST API', 'Postgres Database'],
    },
  },
];

export default function Portfolio() {
  const [portfolios, setPortfolios] = useState<PortfolioItem[]>(STATIC_FALLBACKS);
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  const categories = [
    { name: 'All Works', value: 'ALL' },
    { name: 'Branding', value: 'BRANDING' },
    { name: 'UI/UX Design', value: 'UI_UX' },
    { name: 'Web Dev', value: 'WEB_DEV' },
  ];

  useEffect(() => {
    const fetchPortfolios = async () => {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams();
        if (selectedCategory !== 'ALL') queryParams.append('category', selectedCategory);
        if (searchTerm) queryParams.append('search', searchTerm);

        const res = await fetch(`http://localhost:5000/api/portfolio?${queryParams.toString()}`);
        if (res.ok) {
          const data = await res.json();
          // Parse stringified caseStudy if needed
          const formatted = (data as PortfolioItem[]).map((item) => ({
            ...item,
            caseStudy: typeof item.caseStudy === 'string' ? JSON.parse(item.caseStudy) : item.caseStudy,
          }));
          setPortfolios(formatted.length > 0 ? formatted : STATIC_FALLBACKS.filter(item => {
            const matchesCat = selectedCategory === 'ALL' || item.category === selectedCategory;
            const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) || item.description.toLowerCase().includes(searchTerm.toLowerCase());
            return matchesCat && matchesSearch;
          }));
        } else {
          throw new Error('API server returned error');
        }
      } catch {
        // Fallback filtering on client-side static list
        const filtered = STATIC_FALLBACKS.filter((item) => {
          const matchesCat = selectedCategory === 'ALL' || item.category === selectedCategory;
          const matchesSearch =
            item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.description.toLowerCase().includes(searchTerm.toLowerCase());
          return matchesCat && matchesSearch;
        });
        setPortfolios(filtered);
      } finally {
        setLoading(false);
      }
    };

    const delayDebounceFn = setTimeout(() => {
      fetchPortfolios();
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [selectedCategory, searchTerm]);

  return (
    <section id="portfolio" className="relative py-24 bg-brand-dark px-6 border-t border-white/5">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-3xl sm:text-5xl font-extrabold mb-4 font-sans">
              Case <span className="text-gradient-primary">Studies & Projects</span>
            </h2>
            <p className="text-sm sm:text-base text-light-gray/60 max-w-lg leading-relaxed">
              Explore how we have engineered commercial growth for client projects across design, video, and web technologies.
            </p>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-light-gray/45" />
            <input
              type="text"
              placeholder="Search case studies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-full bg-white/5 border border-white/10 text-sm focus:outline-none focus:border-primary-blue text-white placeholder-light-gray/40 transition-colors"
            />
          </div>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap gap-2.5 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 ${
                selectedCategory === cat.value
                  ? 'bg-gradient-to-r from-primary-blue to-accent-purple text-white shadow-lg shadow-primary-blue/15'
                  : 'bg-white/5 hover:bg-white/10 text-light-gray/70 hover:text-white border border-white/5'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Grid List */}
        {loading && (
          <div className="mb-8 text-center text-xs font-semibold uppercase tracking-wider text-light-gray/40">
            Loading portfolio collection...
          </div>
        )}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {portfolios.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="glass-panel group overflow-hidden rounded-2xl flex flex-col justify-between"
              >
                <div>
                  {/* Image Showcase */}
                  <div className="relative h-56 w-full overflow-hidden bg-white/5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-brand-dark/80 backdrop-blur-md border border-white/10 text-[10px] font-bold tracking-widest uppercase text-primary-blue">
                      {item.category.replace('_', ' ')}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary-blue transition-colors leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-light-gray/60 leading-relaxed mb-6 line-clamp-3">
                      {item.description}
                    </p>

                    {/* Metadata attributes */}
                    {item.caseStudy && (
                      <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-4 text-[11px] text-light-gray/50 font-medium">
                        <div>
                          <span className="block text-[9px] uppercase tracking-wider text-light-gray/30 mb-0.5">CLIENT</span>
                          <span className="text-white/80">{typeof item.caseStudy === 'object' && item.caseStudy?.client ? item.caseStudy.client : 'NStudio Client'}</span>
                        </div>
                        <div>
                          <span className="block text-[9px] uppercase tracking-wider text-light-gray/30 mb-0.5">DURATION</span>
                          <span className="text-white/80">{typeof item.caseStudy === 'object' && item.caseStudy?.duration ? item.caseStudy.duration : '2-4 Weeks'}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <a
                    href={`/portfolio/${item.id}`}
                    onClick={(e) => e.preventDefault()} // Block dummy links
                    className="inline-flex items-center space-x-1.5 text-xs font-bold text-primary-blue hover:text-white transition-colors"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {portfolios.length === 0 && (
          <div className="text-center py-20 glass-panel rounded-2xl">
            <FolderOpen className="w-12 h-12 text-light-gray/30 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-white mb-1">No Projects Found</h3>
            <p className="text-sm text-light-gray/50">Try broadening your search term or select another category.</p>
          </div>
        )}
      </div>
    </section>
  );
}
