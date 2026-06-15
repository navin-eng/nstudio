'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

const sections = [
  {
    title: '1. Information We Collect',
    content: `We collect information you provide directly to us, such as when you fill out our contact form, request a quote, or communicate with us. This includes:

• Name and contact details (email, phone number)
• Business information (company name, industry, project details)
• Communication records and project files
• Payment information processed securely through our payment partners

We also collect certain information automatically when you visit our website, including IP addresses, browser type, pages viewed, and time spent on the site (via analytics tools).`,
  },
  {
    title: '2. How We Use Your Information',
    content: `We use the information we collect to:

• Respond to your inquiries and provide our services
• Send project updates, invoices, and communications related to your engagement with us
• Improve our website and services through analytics
• Send occasional marketing communications (you may opt out at any time)
• Comply with legal obligations and protect our rights

We never sell your personal data to third parties.`,
  },
  {
    title: '3. Information Sharing',
    content: `We may share your information with:

• Trusted service providers who assist in our operations (e.g., cloud hosting, payment processing, email services) — these providers are bound by confidentiality agreements
• Professional advisors (lawyers, accountants) where required
• Law enforcement or government authorities when required by law

We do not share your information with advertisers or data brokers.`,
  },
  {
    title: '4. Data Security',
    content: `We implement industry-standard security measures to protect your data, including:

• SSL/TLS encryption for data in transit
• Secure servers with restricted access controls
• Regular security audits and vulnerability assessments
• Strong password policies and multi-factor authentication for internal systems

While we take all reasonable precautions, no method of transmission over the Internet is 100% secure.`,
  },
  {
    title: '5. Cookies',
    content: `We use cookies and similar technologies to enhance your browsing experience, analyze site traffic, and personalize content. You can control cookie preferences through your browser settings.

Types of cookies we use:
• Essential cookies: Required for the website to function properly
• Analytics cookies: Help us understand how visitors interact with the site (e.g., Google Analytics)
• Preference cookies: Remember your settings and preferences`,
  },
  {
    title: '6. Your Rights',
    content: `Depending on your location, you may have the following rights regarding your personal data:

• Right to access: Request a copy of the data we hold about you
• Right to correction: Request correction of inaccurate data
• Right to deletion: Request deletion of your personal data
• Right to restrict processing: Request that we limit how we use your data
• Right to data portability: Request your data in a machine-readable format
• Right to object: Object to certain types of processing

To exercise any of these rights, contact us at privacy@nstudio.com.`,
  },
  {
    title: '7. Retention',
    content: `We retain personal data only as long as necessary to fulfill the purposes outlined in this policy, or as required by law. Client project data is retained for 5 years after project completion for reference and dispute resolution purposes. Marketing communications data is retained until you opt out.`,
  },
  {
    title: '8. Changes to This Policy',
    content: `We may update this Privacy Policy from time to time. We will notify you of significant changes by posting the new policy on this page with an updated effective date. We encourage you to review this policy periodically.`,
  },
  {
    title: '9. Contact Us',
    content: `If you have any questions about this Privacy Policy or our data practices, please contact us:

NStudio
Email: privacy@nstudio.com
Address: Kathmandu, Nepal
Phone: +977-01-XXXXXXX`,
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="bg-brand-dark text-light-gray min-h-screen">
        <section className="relative pt-32 pb-16 px-6 text-center overflow-hidden">
          <div className="absolute top-0 left-1/3 w-[350px] h-[350px] rounded-full bg-primary-blue/8 blur-[100px] -translate-y-1/2" />
          <div className="relative max-w-3xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8">
              <span className="text-xs font-semibold tracking-wider text-light-gray/80 uppercase">Legal</span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
              Privacy <span className="text-gradient-primary">Policy</span>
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
                At NStudio, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and protect your personal information when you visit our website or use our services. By using our services, you agree to the practices described in this policy.
              </p>
            </div>
            <div className="space-y-6">
              {sections.map((section, i) => (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                  className="glass-panel rounded-2xl p-8"
                >
                  <h2 className="text-xl font-bold mb-4 text-white">{section.title}</h2>
                  <div className="text-light-gray/60 leading-relaxed whitespace-pre-line text-sm">{section.content}</div>
                </motion.div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <p className="text-light-gray/40 text-sm mb-4">Have questions about your privacy?</p>
              <Link href="mailto:privacy@nstudio.com" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-primary-blue to-accent-purple text-white text-sm font-semibold hover:shadow-lg transition-all">
                Contact Privacy Team
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
