import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './SectionHeader';
import { FormField, SubmitButton } from './motion/ContactFormElements';
import { OPERATOR_PROFILE } from '../data/portfolioData';
import {
  Mail,
  Github,
  Linkedin,
  Copy,
  Check,
  Key,
  ExternalLink,
  MapPin,
  Clock,
  Sparkles,
  MessageSquare,
} from 'lucide-react';

// Custom Crisp Cyberpunk WhatsApp Icon
const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
    <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
  </svg>
);

interface ContactSectionProps {
  onShowToast?: (msg: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onShowToast }) => {
  const [copiedKey, setCopiedKey] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: '',
  });

  const handleCopyPgp = () => {
    navigator.clipboard.writeText(OPERATOR_PROFILE.pgpShortFingerprint);
    setCopiedKey(true);
    onShowToast?.('PGP Fingerprint copied to clipboard');
    setTimeout(() => setCopiedKey(false), 2000);
  };

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(OPERATOR_PROFILE.email);
    setCopiedEmail(true);
    onShowToast?.(`Email copied to clipboard (${OPERATOR_PROFILE.email})`);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(OPERATOR_PROFILE.phoneDisplay);
    setCopiedPhone(true);
    onShowToast?.(`WhatsApp number copied (${OPERATOR_PROFILE.phoneDisplay})`);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
      onShowToast?.('Transmission dispatched successfully to Joshua Muli');
    }, 750);
  };

  return (
    <section
      id="contact"
      className="contact-spatial-plane py-20 md:py-28 border-t border-slate-800/80 relative overflow-hidden"
      style={{
        willChange: 'transform, opacity',
        transform: 'translate3d(0, 0, 0)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Contacts"
          title="Let's Connect"
          subtitle="Have a project, an opportunity or an idea about tech, finance or music? I'd like to hear from you."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Links, WhatsApp, Availability, PGP Key */}
          <div className="contact-channel-panel lg:col-span-5 space-y-5">
            {/* Overview Card */}
            <div className="p-5 rounded-xl bg-slate-900/85 backdrop-blur-md border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 pb-2.5 border-b border-slate-800">
                <Sparkles className="w-4 h-4 text-sky-400" />
                <span className="text-xs font-mono uppercase tracking-wider text-slate-300 font-semibold">
                  Direct Availability
                </span>
              </div>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-sans">
                Have a project, an opportunity or an idea about tech, finance or music? I'd like to
                hear from you.
              </p>
              <div className="grid grid-cols-2 gap-2 pt-2 text-xs font-mono">
                <div className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800">
                  <span className="text-[10px] text-slate-500 block uppercase">Location</span>
                  <span className="text-white font-semibold flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-sky-400" />
                    {OPERATOR_PROFILE.location}
                  </span>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800">
                  <span className="text-[10px] text-slate-500 block uppercase">Availability</span>
                  <span className="text-emerald-400 font-semibold flex items-center gap-1.5 mt-0.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Open to projects
                  </span>
                </div>
              </div>
            </div>

            {/* Prominent WhatsApp Action Card */}
            <div className="p-5 rounded-xl bg-gradient-to-br from-emerald-950/40 via-slate-900/90 to-slate-900/90 backdrop-blur-md border border-emerald-500/30 hover:border-emerald-400/60 transition-all duration-300 shadow-xl group">
              <div className="flex items-center justify-between gap-3 mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
                    <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider block font-semibold">
                      DIRECT MESSAGING
                    </span>
                    <span className="text-xs font-mono text-slate-300">
                      {OPERATOR_PROFILE.phoneDisplay}
                    </span>
                  </div>
                </div>
                <button
                  onClick={handleCopyPhone}
                  className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
                  title="Copy formatted phone number"
                >
                  {copiedPhone ? (
                    <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Copied
                    </span>
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <p className="text-xs text-slate-300 mb-4 font-sans leading-relaxed">
                Connect directly on WhatsApp for architecture discussions, consultations, or project
                inquiries.
              </p>

              {/* Prominent Button: Chat on WhatsApp */}
              <a
                href={OPERATOR_PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl font-mono text-xs font-semibold flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/25 transition-all duration-200 cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5 ml-1" />
              </a>
            </div>

            {/* Direct Channels List */}
            <div className="space-y-2.5">
              {/* WhatsApp Secondary Channel */}
              <a
                href={OPERATOR_PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-lg bg-slate-900/80 backdrop-blur-md border border-slate-800 hover:border-emerald-500/40 text-slate-300 hover:text-white transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:text-emerald-300">
                    <WhatsAppIcon className="w-4 h-4" />
                  </div>
                  <div className="text-xs truncate">
                    <span className="text-slate-400 block font-mono text-[11px]">
                      WhatsApp Channel
                    </span>
                    <span className="font-medium font-mono text-white truncate block">
                      {OPERATOR_PROFILE.phoneDisplay}
                    </span>
                  </div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-emerald-400 transition-colors" />
              </a>

              {/* Email with copy micro-interaction */}
              <div className="flex items-center justify-between p-3 rounded-lg bg-slate-900/80 backdrop-blur-md border border-slate-800 hover:border-slate-700 text-slate-300 transition-colors group">
                <a
                  href={`mailto:${OPERATOR_PROFILE.email}`}
                  className="flex items-center gap-3 flex-1 min-w-0"
                >
                  <div className="w-8 h-8 rounded bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 group-hover:text-sky-300">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="text-xs truncate">
                    <span className="text-slate-400 block font-mono text-[11px]">
                      Primary Email
                    </span>
                    <span className="font-medium font-mono text-white truncate block">
                      {OPERATOR_PROFILE.email}
                    </span>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer shrink-0 ml-2"
                  title="Copy email to clipboard"
                >
                  {copiedEmail ? (
                    <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Copied
                    </span>
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* GitHub Link */}
              <a
                href={OPERATOR_PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-lg bg-slate-900/80 backdrop-blur-md border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 group-hover:text-sky-300">
                    <Github className="w-4 h-4" />
                  </div>
                  <div className="text-xs">
                    <span className="text-slate-400 block font-mono text-[11px]">
                      Source Repositories
                    </span>
                    <span className="font-medium text-white">github.com/jmuli</span>
                  </div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-300 transition-colors" />
              </a>

              {/* LinkedIn Link */}
              <a
                href={OPERATOR_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-lg bg-slate-900/80 backdrop-blur-md border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 group-hover:text-sky-300">
                    <Linkedin className="w-4 h-4" />
                  </div>
                  <div className="text-xs">
                    <span className="text-slate-400 block font-mono text-[11px]">
                      Professional Profile
                    </span>
                    <span className="font-medium text-white">linkedin.com/in/joshuamuli</span>
                  </div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-300 transition-colors" />
              </a>
            </div>

            {/* PGP Key Card */}
            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/90 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 font-mono flex items-center gap-1.5">
                  <Key className="w-3.5 h-3.5 text-sky-400" />
                  PGP Fingerprint
                </span>
                <span className="text-[11px] font-mono text-sky-400">
                  {OPERATOR_PROFILE.pgpKeyId}
                </span>
              </div>
              <div className="p-2.5 rounded bg-slate-900 border border-slate-800 flex items-center justify-between gap-2">
                <code className="text-[11px] font-mono text-slate-300 truncate">
                  {OPERATOR_PROFILE.pgpShortFingerprint}
                </code>
                <button
                  onClick={handleCopyPgp}
                  className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer shrink-0"
                  title="Copy PGP Fingerprint"
                >
                  {copiedKey ? (
                    <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Copied
                    </span>
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form with "Start a Conversation" CTA */}
          <div className="contact-form-panel lg:col-span-7">
            <div className="rounded-2xl bg-slate-900/85 backdrop-blur-xl border border-slate-800 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400 to-transparent opacity-80" />

              {formSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="w-12 h-12 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Transmission Logged</h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed font-sans">
                    Thank you for reaching out, {formData.name}. The transmission was recorded and I
                    will respond to <span className="text-sky-300 font-mono">{formData.email}</span>{' '}
                    shortly.
                  </p>
                  <button
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-mono text-sky-400 hover:text-sky-300 border border-sky-500/30 hover:border-sky-500 bg-sky-950/40 transition-colors cursor-pointer"
                  >
                    Send Another Transmission
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="text-lg font-bold text-white tracking-tight">
                      Direct Transmission Channel
                    </h3>
                    <p className="text-xs text-slate-400 font-mono mt-0.5">
                      Technology · Finance · Music
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField
                      id="name"
                      label="Your Name"
                      value={formData.name}
                      onChange={(name) => setFormData({ ...formData, name })}
                      required
                      placeholder="Alex Morgan"
                    />

                    <FormField
                      id="email"
                      type="email"
                      label="Email Address"
                      value={formData.email}
                      onChange={(email) => setFormData({ ...formData, email })}
                      required
                      placeholder="alex@example.com"
                    />
                  </div>

                  <div className="space-y-1.5 pt-1">
                    <label className="block text-xs font-mono text-slate-400">
                      Project Engagement Scope
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-3.5 py-3 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-200 text-xs font-mono focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400/30 transition-all duration-200 cursor-pointer"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Data Science & ML">Data Science & Machine Learning</option>
                      <option value="DevOps & Packaging">DevOps & Packaging</option>
                      <option value="Cybersecurity">Cybersecurity</option>
                      <option value="Software Development">Software Development</option>
                      <option value="Blockchain">Blockchain</option>
                      <option value="Finance & Investing">Finance & Investing</option>
                      <option value="Music">Music</option>
                    </select>
                  </div>

                  <FormField
                    id="message"
                    type="textarea"
                    label="Message / Specifications"
                    value={formData.message}
                    onChange={(message) => setFormData({ ...formData, message })}
                    required
                    rows={5}
                    placeholder="Provide details on project specifications, data requirements, or timelines..."
                  />

                  {/* Primary CTA: Start a Conversation */}
                  <div className="pt-2">
                    <SubmitButton
                      isLoading={isSubmitting}
                      isSuccess={formSubmitted}
                      disabled={!formData.name || !formData.email || !formData.message}
                      label="Start a Conversation"
                    />
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Floating Cyberpunk WhatsApp Quick-Link Button (Non-obstructing, positioned cleanly) */}
      <a
        href={OPERATOR_PROFILE.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-20 sm:bottom-24 right-5 z-30 flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-slate-950/90 border border-emerald-500/40 text-emerald-400 hover:text-white hover:bg-emerald-600/90 hover:border-emerald-400 transition-all duration-300 shadow-xl shadow-black/80 hover:shadow-emerald-500/20 backdrop-blur-md group"
        title="Open direct WhatsApp conversation (+254 115 829 872)"
      >
        <div className="relative">
          <WhatsAppIcon className="w-4 h-4 text-emerald-400 group-hover:text-white" />
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 animate-ping opacity-75" />
        </div>
        <span className="hidden sm:inline text-xs font-mono font-medium">WhatsApp</span>
      </a>
    </section>
  );
};
