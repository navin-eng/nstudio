'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  Archive,
  Briefcase,
  CalendarCheck,
  ChevronRight,
  ClipboardList,
  CreditCard,
  DollarSign,
  FileText,
  FolderOpen,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Search,
  Shield,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';

type Lead = {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  source: string;
  status: string;
  notes?: string | null;
  createdAt?: string;
};

const STATIC_LEADS: Lead[] = [
  {
    id: '1',
    name: 'Sunita Pradhan',
    email: 'sunita@creativeinn.com',
    phone: '+977-9841223344',
    source: 'WEBSITE',
    status: 'NEW',
    notes: 'Interested in a full rebranding package and social media content creation.',
  },
  {
    id: '2',
    name: 'John Doe',
    email: 'john@alphacorp.com',
    phone: '+1-555-0199',
    source: 'REFERRAL',
    status: 'CONTACTED',
    notes: 'Needs a high-performance e-commerce website using Next.js.',
  },
  {
    id: '3',
    name: 'Tsering Sherpa',
    email: 'ops@himalayanexpeditions.com',
    phone: '+977-9800001122',
    source: 'INSTAGRAM',
    status: 'PROPOSAL',
    notes: 'Tour operator wants booking UX, SEO content, and a launch campaign.',
  },
];

const projects = [
  { name: 'Vespera Rebrand', client: 'Vespera Cafe', owner: 'Prajwal', status: 'REVISION', progress: 82, due: 'Jun 24' },
  { name: 'Himalayan Expeditions Web', client: 'Himalayan Expeditions', owner: 'Niraj', status: 'DEVELOPMENT', progress: 48, due: 'Jul 08' },
  { name: 'AeroFin Mobile MVP', client: 'AeroFin', owner: 'Aasha', status: 'DESIGN', progress: 31, due: 'Jul 18' },
];

const kanban = [
  { title: 'TODO', count: 8, items: ['Collect brand questionnaire', 'Prepare SEO keyword set'] },
  { title: 'IN PROGRESS', count: 11, items: ['Landing page visual system', 'Invoice automation flow'] },
  { title: 'REVIEW', count: 5, items: ['Photography color grade', 'Proposal deck copy'] },
  { title: 'DONE', count: 24, items: ['CRM seed import', 'Client portal billing UI'] },
];

const team = [
  { name: 'Prajwal Shrestha', role: 'Brand Designer', load: '82%', status: 'Present' },
  { name: 'Niraj Thapa', role: 'Full-stack Developer', load: '68%', status: 'Present' },
  { name: 'Aasha Gurung', role: 'Project Manager', load: '74%', status: 'Client Call' },
  { name: 'Mina Rai', role: 'Accountant', load: '46%', status: 'Present' },
];

const invoices = [
  { id: 'INV-2026-012', client: 'Himalayan Expeditions', amount: 'NPR 120,000', status: 'PENDING', due: 'Jun 30' },
  { id: 'INV-2026-009', client: 'Vespera Cafe', amount: 'NPR 45,000', status: 'PAID', due: 'Jun 10' },
  { id: 'INV-2026-014', client: 'AeroFin', amount: 'NPR 210,000', status: 'DRAFT', due: 'Jul 05' },
];

const assets = [
  { name: 'Vespera logo source pack', type: 'AI, SVG, PNG', version: 'v4', project: 'Vespera Rebrand' },
  { name: 'Expeditions hero photography', type: 'RAW, JPG', version: 'v2', project: 'Himalayan Expeditions Web' },
  { name: 'AeroFin product wireframes', type: 'Figma', version: 'v1', project: 'AeroFin Mobile MVP' },
];

const cmsItems = [
  { title: '2026 Creative Website Budget Guide', type: 'Blog', state: 'Scheduled' },
  { title: 'Vespera Cafe Identity Refresh', type: 'Case Study', state: 'Draft' },
  { title: 'Mobile MVP Sprint Offer', type: 'Pricing', state: 'Published' },
];

const modules = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'crm', label: 'CRM', icon: Users },
  { id: 'projects', label: 'Projects', icon: Briefcase },
  { id: 'hr', label: 'HR', icon: CalendarCheck },
  { id: 'finance', label: 'Accounting', icon: CreditCard },
  { id: 'assets', label: 'DAM', icon: Archive },
  { id: 'cms', label: 'CMS', icon: FileText },
];

export default function AdminDashboard() {
  const [activeModule, setActiveModule] = useState('overview');
  const [leads, setLeads] = useState<Lead[]>(STATIC_LEADS);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');

  const metrics = [
    { label: 'Total Revenue', value: 'NPR 845,000', change: '+12.5%', icon: DollarSign, color: 'text-emerald-400' },
    { label: 'Active Leads', value: String(leads.length), change: '+4 today', icon: Users, color: 'text-primary-blue' },
    { label: 'Active Projects', value: String(projects.length), change: '2 at risk', icon: Briefcase, color: 'text-accent-purple' },
    { label: 'Conversion Rate', value: '38.4%', change: '+3.2%', icon: TrendingUp, color: 'text-accent-orange' },
  ];

  const filteredLeads = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return leads;
    return leads.filter((lead) =>
      [lead.name, lead.email, lead.source, lead.status, lead.notes ?? ''].some((value) =>
        value.toLowerCase().includes(normalized),
      ),
    );
  }, [leads, query]);

  useEffect(() => {
    const autoAdminLogin = async () => {
      try {
        const loginRes = await fetch('http://localhost:5000/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: 'admin@nstudio.com', password: 'nstudio123' }),
        });

        if (!loginRes.ok) return;

        const loginData = await loginRes.json();
        const leadsRes = await fetch('http://localhost:5000/api/leads', {
          headers: { Authorization: `Bearer ${loginData.token}` },
        });

        if (leadsRes.ok) {
          const leadsData = await leadsRes.json();
          setLeads(leadsData.length > 0 ? leadsData : STATIC_LEADS);
        }
      } catch {
        setLeads(STATIC_LEADS);
      } finally {
        setLoading(false);
      }
    };

    autoAdminLogin();
  }, []);

  return (
    <div className="min-h-screen bg-brand-dark text-light-gray md:flex">
      <aside className="glass-panel flex w-full shrink-0 flex-col justify-between border-b border-white/5 p-5 md:min-h-screen md:w-72 md:border-b-0 md:border-r">
        <div>
          <div className="mb-8 flex items-center justify-between">
            <Link href="/" className="text-2xl font-extrabold tracking-tight">
              N<span className="text-primary-blue">S</span>tudio
            </Link>
            <span className="inline-flex items-center gap-1 rounded-full border border-accent-purple/20 bg-accent-purple/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-accent-purple">
              <Shield className="h-3 w-3" />
              Admin
            </span>
          </div>

          <nav className="grid grid-cols-2 gap-2 md:block md:space-y-2">
            {modules.map((item) => {
              const Icon = item.icon;
              const selected = activeModule === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveModule(item.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition-all ${
                    selected
                      ? 'bg-gradient-to-r from-primary-blue to-accent-purple text-white shadow-lg shadow-primary-blue/10'
                      : 'text-light-gray/60 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-6 border-t border-white/5 pt-5">
          <div className="mb-4 rounded-2xl border border-primary-blue/10 bg-primary-blue/5 p-4">
            <div className="mb-2 flex items-center gap-2 text-xs font-bold text-white">
              <Sparkles className="h-4 w-4 text-primary-blue" />
              Studio OS demo mode
            </div>
            <p className="text-xs leading-relaxed text-light-gray/50">
              Live leads load from the Express API when it is running; the rest uses seeded operational data for review.
            </p>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <span className="block text-xs font-bold text-white">Admin Staff</span>
              <span className="block text-[10px] text-emerald-400">Superuser Mode</span>
            </div>
            <Link href="/" className="rounded-lg bg-white/5 p-2 text-light-gray transition-all hover:bg-rose-500/10 hover:text-rose-400">
              <LogOut className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto p-5 md:p-10">
        <header className="mb-8 flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.28em] text-primary-blue">Studio management</p>
            <h1 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">Operations Command Center</h1>
            <p className="mt-2 max-w-2xl text-sm text-light-gray/50">
              CRM, project delivery, HR, accounting, assets, and content management in one polished workspace.
            </p>
          </div>
          <div className="flex max-w-md items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            <Search className="h-4 w-4 text-light-gray/40" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search leads, status, source..."
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-light-gray/35"
            />
          </div>
        </header>

        <section className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <div key={metric.label} className="glass-panel rounded-2xl p-5">
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-light-gray/45">{metric.label}</span>
                  <Icon className={`h-5 w-5 ${metric.color}`} />
                </div>
                <div className="text-2xl font-extrabold text-white">{metric.value}</div>
                <div className="mt-1 text-xs text-light-gray/45">{metric.change} vs last month</div>
              </div>
            );
          })}
        </section>

        {activeModule === 'overview' && (
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            <section className="glass-panel rounded-3xl p-6">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-white">Delivery Timeline</h2>
                  <p className="text-xs text-light-gray/50">Active project health and near-term due dates.</p>
                </div>
                <Activity className="h-5 w-5 text-primary-blue" />
              </div>
              <div className="space-y-5">
                {projects.map((project) => (
                  <div key={project.name}>
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-sm">
                      <div>
                        <span className="font-bold text-white">{project.name}</span>
                        <span className="ml-2 text-xs text-light-gray/40">{project.client}</span>
                      </div>
                      <span className="text-xs text-light-gray/45">Due {project.due}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/5">
                      <div className="h-full rounded-full bg-gradient-to-r from-primary-blue via-accent-purple to-accent-orange" style={{ width: `${project.progress}%` }} />
                    </div>
                    <div className="mt-2 flex justify-between text-[11px] text-light-gray/45">
                      <span>{project.owner} owns next action</span>
                      <span>{project.progress}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="glass-panel rounded-3xl p-6">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-white">Today&apos;s Priorities</h2>
                  <p className="text-xs text-light-gray/50">A practical queue for studio leadership.</p>
                </div>
                <ClipboardList className="h-5 w-5 text-accent-orange" />
              </div>
              <div className="space-y-3">
                {['Approve Vespera final logo lockup', 'Call 3 new website inquiries', 'Review July payroll preview', 'Publish blog draft after SEO pass'].map((item) => (
                  <button key={item} className="flex w-full items-center justify-between rounded-2xl border border-white/5 bg-white/[0.03] p-4 text-left text-sm text-light-gray/70 transition-all hover:border-white/15 hover:text-white">
                    <span>{item}</span>
                    <ChevronRight className="h-4 w-4 text-light-gray/30" />
                  </button>
                ))}
              </div>
            </section>
          </div>
        )}

        {activeModule === 'crm' && (
          <section className="glass-panel rounded-3xl p-6">
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-bold text-white">Inquiries & Leads Pipeline</h2>
                <p className="text-xs text-light-gray/50">Contact form submissions load from the backend when available.</p>
              </div>
              <span className="rounded-full border border-primary-blue/20 bg-primary-blue/15 px-3 py-1 text-[10px] font-mono text-primary-blue">
                {loading ? 'Syncing...' : `${filteredLeads.length} visible leads`}
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-xs font-semibold uppercase tracking-wider text-light-gray/50">
                    <th className="px-4 py-4">Contact</th>
                    <th className="px-4 py-4">Source</th>
                    <th className="px-4 py-4">Status</th>
                    <th className="px-4 py-4">Requirements</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLeads.map((lead) => (
                    <tr key={lead.id} className="border-b border-white/5 transition-all hover:bg-white/[0.02]">
                      <td className="px-4 py-4">
                        <span className="block font-bold text-white">{lead.name}</span>
                        <span className="block text-xs text-light-gray/50">{lead.email}</span>
                        {lead.phone && <span className="block text-xs text-light-gray/40">{lead.phone}</span>}
                      </td>
                      <td className="px-4 py-4 text-xs font-medium text-light-gray/60">{lead.source}</td>
                      <td className="px-4 py-4">
                        <span className="rounded-full bg-primary-blue/10 px-2.5 py-1 text-[10px] font-bold text-primary-blue">{lead.status}</span>
                      </td>
                      <td className="max-w-sm px-4 py-4 text-xs leading-relaxed text-light-gray/60">{lead.notes || 'No description provided.'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {activeModule === 'projects' && (
          <section className="grid grid-cols-1 gap-5 xl:grid-cols-4">
            {kanban.map((column) => (
              <div key={column.title} className="glass-panel rounded-3xl p-5">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-sm font-bold text-white">{column.title}</h2>
                  <span className="rounded-full bg-white/5 px-2 py-1 text-[10px] text-light-gray/50">{column.count}</span>
                </div>
                <div className="space-y-3">
                  {column.items.map((item) => (
                    <div key={item} className="rounded-2xl border border-white/5 bg-white/[0.03] p-4 text-sm text-light-gray/70">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </section>
        )}

        {activeModule === 'hr' && <AdminList title="Employee Directory" subtitle="Workload, attendance, and studio capacity." icon={Users} rows={team.map((item) => [item.name, item.role, item.load, item.status])} />}
        {activeModule === 'finance' && <AdminList title="Invoices & Tax Queue" subtitle="Receivables and payment readiness." icon={CreditCard} rows={invoices.map((item) => [item.id, item.client, item.amount, item.status, `Due ${item.due}`])} />}
        {activeModule === 'assets' && <AdminList title="Digital Asset Management" subtitle="Project files, versions, and delivery-ready packages." icon={FolderOpen} rows={assets.map((item) => [item.name, item.project, item.type, item.version])} />}
        {activeModule === 'cms' && <AdminList title="Website CMS" subtitle="Blog, portfolio, pricing, and campaign content." icon={Megaphone} rows={cmsItems.map((item) => [item.title, item.type, item.state])} />}
      </main>
    </div>
  );
}

function AdminList({
  title,
  subtitle,
  icon: Icon,
  rows,
}: {
  title: string;
  subtitle: string;
  icon: typeof Users;
  rows: string[][];
}) {
  return (
    <section className="glass-panel rounded-3xl p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">{title}</h2>
          <p className="text-xs text-light-gray/50">{subtitle}</p>
        </div>
        <Icon className="h-5 w-5 text-primary-blue" />
      </div>
      <div className="grid grid-cols-1 gap-3">
        {rows.map((row) => (
          <div key={row.join('-')} className="grid gap-3 rounded-2xl border border-white/5 bg-white/[0.03] p-4 text-sm text-light-gray/65 md:grid-cols-4">
            {row.map((cell, index) => (
              <span key={`${cell}-${index}`} className={index === 0 ? 'font-bold text-white' : ''}>
                {cell}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
