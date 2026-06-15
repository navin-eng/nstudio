'use client';

import { FormEvent, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Bell,
  CheckCircle,
  Clock,
  CreditCard,
  FileText,
  FolderKanban,
  LogOut,
  MessageSquareCode,
  Paperclip,
  PlusCircle,
  Send,
  Upload,
  User,
} from 'lucide-react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: FolderKanban },
  { id: 'brief', label: 'New Brief', icon: PlusCircle },
  { id: 'projects', label: 'Projects', icon: Clock },
  { id: 'assets', label: 'Files', icon: Paperclip },
  { id: 'messages', label: 'Messages', icon: MessageSquareCode },
  { id: 'billing', label: 'Billing', icon: CreditCard },
];

const projectData = [
  {
    name: 'Vespera Rebranding',
    progress: 80,
    status: 'REVISION',
    team: 'Prajwal Shrestha',
    next: 'Review final logo lockup and approve social templates.',
    due: 'Jun 24, 2026',
  },
  {
    name: 'Himalayan Expeditions Web',
    progress: 45,
    status: 'DEVELOPMENT',
    team: 'Niraj Thapa',
    next: 'Upload trekking package copy and seasonal pricing.',
    due: 'Jul 08, 2026',
  },
];

const invoices = [
  { id: 'INV-2026-004', project: 'Vespera Branding', amount: 'NPR 45,000', status: 'PAID', due: 'Paid Jun 10' },
  { id: 'INV-2026-012', project: 'Himalayan Expeditions Web', amount: 'NPR 120,000', status: 'PENDING', due: 'Due Jun 30' },
];

const files = [
  { name: 'Brand guideline draft.pdf', project: 'Vespera Rebranding', size: '8.4 MB', status: 'Approved' },
  { name: 'Homepage wireframes.fig', project: 'Himalayan Expeditions Web', size: '22 MB', status: 'Review needed' },
  { name: 'Social launch pack.zip', project: 'Vespera Rebranding', size: '146 MB', status: 'Ready' },
];

const milestones = ['Inquiry', 'Quotation', 'Design', 'Development', 'Revision', 'Testing', 'Delivered'];

export default function ClientPortal() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [messages, setMessages] = useState([
    { sender: 'NStudio Support', text: 'Hi Ram! We have completed the branding mockups. Let us know your thoughts.', time: '10:30 AM' },
    { sender: 'You', text: 'Looks great. I will review and upload the source assets.', time: '11:15 AM' },
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [brief, setBrief] = useState({
    project: '',
    budget: '',
    timeline: '',
    goals: '',
  });

  const unpaidTotal = useMemo(() => invoices.filter((invoice) => invoice.status === 'PENDING').length, []);
  const completedTasks = 14;
  const totalTasks = 18;

  const handleSendMessage = (event: FormEvent) => {
    event.preventDefault();
    if (!newMessage.trim()) return;
    setMessages((prev) => [...prev, { sender: 'You', text: newMessage, time: 'Just now' }]);
    setNewMessage('');
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { sender: 'NStudio Bot', text: 'Thanks. Your project specialist has been notified.', time: 'Just now' },
      ]);
    }, 800);
  };

  const handleBriefSubmit = (event: FormEvent) => {
    event.preventDefault();
    setBrief({ project: '', budget: '', timeline: '', goals: '' });
    setActiveTab('dashboard');
  };

  return (
    <div className="min-h-screen bg-brand-dark text-light-gray md:flex">
      <aside className="glass-panel flex w-full shrink-0 flex-col justify-between border-b border-white/5 p-5 md:min-h-screen md:w-72 md:border-b-0 md:border-r">
        <div>
          <div className="mb-8 flex items-center justify-between">
            <Link href="/" className="text-2xl font-extrabold tracking-tight">
              N<span className="text-primary-blue">S</span>tudio
            </Link>
            <span className="rounded-full border border-primary-blue/20 bg-primary-blue/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-primary-blue">
              Portal
            </span>
          </div>

          <nav className="grid grid-cols-2 gap-2 md:block md:space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const selected = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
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
          <div className="mb-4 rounded-2xl border border-white/5 bg-white/[0.03] p-4">
            <p className="text-xs font-bold text-white">Next action</p>
            <p className="mt-1 text-xs leading-relaxed text-light-gray/50">Approve the Vespera logo set or request one final revision.</p>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
                <User className="h-4 w-4 text-primary-blue" />
              </div>
              <div>
                <span className="block text-xs font-bold text-white">Ram Karki</span>
                <span className="block text-[10px] text-light-gray/50">Client Account</span>
              </div>
            </div>
            <Link href="/" className="rounded-lg bg-white/5 p-2 text-light-gray transition-all hover:bg-rose-500/10 hover:text-rose-400">
              <LogOut className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto p-5 md:p-10">
        <header className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.28em] text-primary-blue">Client workspace</p>
            <h1 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">Welcome back, Ram</h1>
            <p className="mt-2 max-w-2xl text-sm text-light-gray/50">
              Track projects, submit briefs, approve files, message the team, and manage invoices.
            </p>
          </div>
          <div className="flex gap-3">
            <button className="relative rounded-xl border border-white/10 bg-white/5 p-3 text-white transition-all hover:bg-white/10">
              <Bell className="h-5 w-5" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-accent-orange" />
            </button>
            <button onClick={() => setActiveTab('brief')} className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-brand-dark transition-all hover:bg-light-gray">
              <PlusCircle className="h-4 w-4" />
              New Brief
            </button>
          </div>
        </header>

        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <section className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              <PortalMetric label="Active Projects" value={String(projectData.length)} tone="text-white" />
              <PortalMetric label="Completed Tasks" value={`${completedTasks} / ${totalTasks}`} tone="text-primary-blue" />
              <PortalMetric label="Unpaid Invoices" value={String(unpaidTotal)} tone="text-accent-orange" />
            </section>

            <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1.2fr_0.8fr]">
              <div className="glass-panel rounded-3xl p-6">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-white">Active Progress</h2>
                    <p className="text-xs text-light-gray/50">Milestones and next decisions across current projects.</p>
                  </div>
                  <FolderKanban className="h-5 w-5 text-primary-blue" />
                </div>
                <div className="space-y-6">
                  {projectData.map((project) => (
                    <ProjectProgress key={project.name} project={project} />
                  ))}
                </div>
              </div>

              <div className="glass-panel rounded-3xl p-6">
                <h2 className="mb-4 text-xl font-bold text-white">Approval Queue</h2>
                <div className="space-y-3">
                  {['Vespera logo lockup', 'Homepage hero copy', 'Photo color treatment'].map((item) => (
                    <button key={item} className="flex w-full items-center justify-between rounded-2xl border border-white/5 bg-white/[0.03] p-4 text-left text-sm text-light-gray/70 transition-all hover:border-white/15 hover:text-white">
                      <span>{item}</span>
                      <CheckCircle className="h-4 w-4 text-light-gray/30" />
                    </button>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'brief' && (
          <form onSubmit={handleBriefSubmit} className="glass-panel max-w-4xl rounded-3xl p-6">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-white">Submit a New Project Brief</h2>
              <p className="text-xs text-light-gray/50">This creates an inquiry-ready brief for the studio team.</p>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <PortalInput label="Project name" value={brief.project} onChange={(value) => setBrief((prev) => ({ ...prev, project: value }))} />
              <PortalInput label="Estimated budget" value={brief.budget} onChange={(value) => setBrief((prev) => ({ ...prev, budget: value }))} />
              <PortalInput label="Preferred timeline" value={brief.timeline} onChange={(value) => setBrief((prev) => ({ ...prev, timeline: value }))} />
              <PortalInput label="Primary goal" value={brief.goals} onChange={(value) => setBrief((prev) => ({ ...prev, goals: value }))} />
            </div>
            <button className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary-blue to-accent-purple px-5 py-3 text-sm font-bold text-white">
              <Send className="h-4 w-4" />
              Send Brief
            </button>
          </form>
        )}

        {activeTab === 'projects' && (
          <div className="space-y-6">
            {projectData.map((project) => (
              <div key={project.name} className="glass-panel rounded-3xl p-6">
                <div className="mb-5 flex flex-col gap-3 border-b border-white/5 pb-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-white">{project.name}</h2>
                    <p className="text-xs text-light-gray/50">Specialist assigned: {project.team}</p>
                  </div>
                  <span className="w-fit rounded-full border border-accent-purple/20 bg-accent-purple/10 px-3 py-1 text-[11px] font-bold text-accent-purple">{project.status}</span>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-7">
                  {milestones.map((step, index) => {
                    const complete = index <= Math.floor(project.progress / 15);
                    return (
                      <div key={step} className="rounded-2xl border border-white/5 bg-white/[0.03] p-3 text-center">
                        <CheckCircle className={`mx-auto mb-2 h-4 w-4 ${complete ? 'text-emerald-400' : 'text-light-gray/20'}`} />
                        <span className={`text-[10px] font-bold ${complete ? 'text-white' : 'text-light-gray/30'}`}>{step}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'assets' && (
          <section className="glass-panel rounded-3xl p-6">
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-bold text-white">Shared Files</h2>
                <p className="text-xs text-light-gray/50">Review deliverables and upload missing source material.</p>
              </div>
              <button className="inline-flex w-fit items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-brand-dark">
                <Upload className="h-4 w-4" />
                Upload
              </button>
            </div>
            <div className="space-y-3">
              {files.map((file) => (
                <div key={file.name} className="grid gap-3 rounded-2xl border border-white/5 bg-white/[0.03] p-4 text-sm text-light-gray/65 md:grid-cols-4">
                  <span className="font-bold text-white">{file.name}</span>
                  <span>{file.project}</span>
                  <span>{file.size}</span>
                  <span>{file.status}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'messages' && (
          <section className="glass-panel flex h-[560px] max-w-4xl flex-col overflow-hidden rounded-3xl">
            <div className="flex items-center gap-3 border-b border-white/5 bg-white/5 p-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-blue/20 text-xs font-bold text-primary-blue">NS</div>
              <div>
                <h2 className="text-sm font-bold text-white">NStudio Design Room</h2>
                <span className="text-[10px] text-emerald-400">Online Support</span>
              </div>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-5">
              {messages.map((message, index) => (
                <div key={`${message.time}-${index}`} className={`flex max-w-sm flex-col ${message.sender === 'You' ? 'ml-auto items-end' : 'mr-auto items-start'}`}>
                  <div className={`rounded-2xl p-3.5 text-sm leading-relaxed ${message.sender === 'You' ? 'rounded-tr-none bg-gradient-to-r from-primary-blue to-accent-purple text-white' : 'rounded-tl-none bg-white/5 text-light-gray'}`}>
                    {message.text}
                  </div>
                  <span className="mt-1 text-[9px] text-light-gray/40">{message.time}</span>
                </div>
              ))}
            </div>

            <form onSubmit={handleSendMessage} className="flex gap-3 border-t border-white/5 bg-brand-dark p-4">
              <input
                type="text"
                placeholder="Type your feedback message..."
                value={newMessage}
                onChange={(event) => setNewMessage(event.target.value)}
                className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-light-gray/35 focus:border-primary-blue"
              />
              <button type="submit" className="rounded-xl bg-primary-blue p-3 text-white transition-all hover:bg-primary-blue/90">
                <Send className="h-4 w-4" />
              </button>
            </form>
          </section>
        )}

        {activeTab === 'billing' && (
          <div className="space-y-4">
            {invoices.map((invoice) => (
              <div key={invoice.id} className="glass-panel flex flex-col gap-4 rounded-3xl p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="mb-1 flex items-center gap-2">
                    <FileText className="h-4 w-4 text-primary-blue" />
                    <span className="text-sm font-bold text-white">{invoice.id}</span>
                    <span className={`rounded px-2 py-0.5 text-[9px] font-bold ${invoice.status === 'PAID' ? 'border border-emerald-500/20 bg-emerald-500/10 text-emerald-400' : 'border border-rose-500/20 bg-rose-500/10 text-rose-400'}`}>
                      {invoice.status}
                    </span>
                  </div>
                  <p className="text-xs text-light-gray/60">{invoice.project}</p>
                  <p className="mt-1 text-[11px] text-light-gray/40">{invoice.due}</p>
                </div>
                <div className="text-left sm:text-right">
                  <span className="mb-2 block text-base font-bold text-white">{invoice.amount}</span>
                  {invoice.status === 'PENDING' && (
                    <button className="rounded-lg bg-primary-blue px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-primary-blue/90">
                      Pay with Khalti/Stripe
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

function PortalMetric({ label, value, tone }: { label: string; value: string; tone: string }) {
  return (
    <div className="glass-panel rounded-2xl p-6">
      <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-light-gray/40">{label}</span>
      <span className={`text-3xl font-extrabold ${tone}`}>{value}</span>
    </div>
  );
}

function ProjectProgress({ project }: { project: (typeof projectData)[number] }) {
  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-sm">
        <span className="font-bold text-white">{project.name}</span>
        <span className="rounded-full bg-primary-blue/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-blue">{project.status}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/5">
        <div className="h-full rounded-full bg-gradient-to-r from-primary-blue to-accent-purple transition-all duration-500" style={{ width: `${project.progress}%` }} />
      </div>
      <div className="mt-2 flex flex-col justify-between gap-1 text-[11px] text-light-gray/50 sm:flex-row">
        <span>{project.next}</span>
        <span>{project.progress}% complete</span>
      </div>
    </div>
  );
}

function PortalInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-light-gray/45">{label}</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-light-gray/30 focus:border-primary-blue"
      />
    </label>
  );
}
