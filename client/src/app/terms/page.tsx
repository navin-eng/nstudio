'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

const sections = [
  {
    title: '1. Acceptance of Terms',
    content: `By accessing or using NStudio&apos;s website, services, or products, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services. These terms constitute a legally binding agreement between you and NStudio.`,
  },
  {
    title: '2. Services',
    content: `NStudio provides creative digital services including but not limited to graphic design, branding, UI/UX design, web development, mobile app development, photography, videography, video editing, social media marketing, motion graphics, and content creation.

Service details, deliverables, timelines, and pricing are outlined in individual project proposals or service agreements, which form part of these Terms when agreed upon.`,
  },
  {
    title: '3. Payment Terms',
    content: `Payment terms are as follows:

• A non-refundable deposit (typically 50%) is required before project commencement
• The remaining balance is due upon project completion and before final file delivery
• Invoices are payable within 14 days of issue
• Late payments may incur a 2% monthly interest charge
• All prices are in USD unless otherwise stated in the project agreement
• Additional revision rounds beyond those included in your plan will be billed at our standard hourly rate`,
  },
  {
    title: '4. Intellectual Property',
    content: `Upon receipt of full payment, NStudio transfers ownership of final deliverables (designs, source code, creative assets) to the client. Until full payment is received, all work remains the intellectual property of NStudio.

NStudio retains the right to display completed work in our portfolio, marketing materials, and case studies unless the client requests confidentiality in writing.

NStudio retains ownership of its proprietary tools, templates, frameworks, and methodologies used in project delivery.`,
  },
  {
    title: '5. Client Responsibilities',
    content: `Clients are responsible for:

• Providing timely feedback and approvals within agreed timelines
• Supplying all required content, assets, and information for project completion
• Ensuring they have the right to use any content or assets provided to NStudio
• Maintaining the confidentiality of login credentials and access details provided

Project delays caused by the client may result in adjusted timelines and additional fees.`,
  },
  {
    title: '6. Revisions & Changes',
    content: `Each plan includes a specified number of revision rounds. Revisions must be requested within the scope of the original brief. Requests for significant changes to the project scope may require a new proposal and additional fees. After final approval and project delivery, additional changes are considered new work and will be quoted separately.`,
  },
  {
    title: '7. Confidentiality',
    content: `Both parties agree to maintain the confidentiality of any sensitive or proprietary information shared during the course of the project. NStudio will not disclose client business information, strategies, or data to third parties without prior written consent, except as required by law.`,
  },
  {
    title: '8. Limitation of Liability',
    content: `NStudio&apos;s liability is limited to the total fees paid for the specific project giving rise to the claim. We are not liable for indirect, incidental, or consequential damages, including loss of business, revenue, or profits.

NStudio is not responsible for third-party services, platforms, or integrations used in project delivery (e.g., hosting providers, payment gateways, CMS platforms).`,
  },
  {
    title: '9. Termination',
    content: `Either party may terminate a project engagement with 14 days written notice. In the event of termination:

• The client is liable for payment of all work completed up to the termination date
• The deposit is non-refundable
• NStudio will deliver all completed work and files upon receipt of outstanding payment`,
  },
  {
    title: '10. Governing Law',
    content: `These Terms of Service are governed by the laws of Nepal. Any disputes arising from these terms or our services shall be subject to the exclusive jurisdiction of the courts of Kathmandu, Nepal.`,
  },
  {
    title: '11. Amendments',
    content: `NStudio reserves the right to update these Terms of Service at any time. Updated terms will be posted on our website with an updated effective date. Continued use of our services after any changes constitutes acceptance of the revised terms.`,
  },
];

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="bg-brand-dark text-light-gray min-h-screen">
        <section className="relative pt-32 pb-16 px-6 text-center overflow-hidden">
          <div className="absolute top-0 right-1/3 w-[350px] h-[350px] rounded-full bg-accent-purple/8 blur-[100px] -translate-y-1/2" />
          <div className="relative max-w-3xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8">
              <span className="text-xs font-semibold tracking-wider text-light-gray/80 uppercase">Legal</span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
              Terms of <span className="text-gradient-primary">Service</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="text-light-gray/50 text-sm">
              Effective Date: January 1, 2024 · Last Updated: June 1, 2024
            </motion.p>
          </div>
        </section>

        <section className="py-12 px-6 pb-24">
          <div className="max-w-3xl mx-auto">
            <div className="glass-panel rounded-3xl p-8 md:p-12 mb-8">
              <p className="text-light-gray/70 leading-relaxed">
                Please read these Terms of Service carefully before using NStudio&apos;s website or engaging our services. These terms outline the rules and regulations for using our services and the legal agreement between you (the client) and NStudio.
              </p>
            </div>
            <div className="space-y-6">
              {sections.map((section, i) => (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
                  className="glass-panel rounded-2xl p-8"
                >
                  <h2 className="text-xl font-bold mb-4 text-white">{section.title}</h2>
                  <div className="text-light-gray/60 leading-relaxed whitespace-pre-line text-sm">{section.content}</div>
                </motion.div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <p className="text-light-gray/40 text-sm mb-4">Questions about our Terms?</p>
              <Link href="mailto:legal@nstudio.com" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-primary-blue to-accent-purple text-white text-sm font-semibold hover:shadow-lg transition-all">
                Contact Legal Team
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
