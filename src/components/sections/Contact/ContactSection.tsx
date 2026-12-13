import React, { useState } from 'react';
import {
  Mail,
  Github,
  Linkedin,
  MapPin,
  Copy,
  Check,
  Send,
  ArrowUpRight,
} from 'lucide-react';
import { PROFILE } from '../../../data/profile';
import { SectionHeader } from '../../common/SectionHeader';
import { MagneticButton } from '../../common/MagneticButton';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: open mail client if clipboard permission denied
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleMailtoCompose = (e: React.FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${senderName.trim() || 'Visitor'}`
    );
    const bodyLines = [
      senderName.trim() ? `From: ${senderName.trim()}` : '',
      '',
      message.trim() || 'Hi Yash, I reviewed your portfolio and would like to connect.',
    ]
      .filter(Boolean)
      .join('\n');
    const mailBody = encodeURIComponent(bodyLines);
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <footer
      id="contact"
      className="bg-carbon-weave relative overflow-hidden border-t border-white/10 pt-20 text-white md:pt-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          sector="SECTOR 09 // START THE NEXT JOURNEY"
          heading="READY FOR THE NEXT BUILD?"
          subheading="Whether it's building software, exploring data or creating something intelligent, I'm always interested in meaningful opportunities and ideas."
          theme="dark"
          rightMeta="PIT RADIO // OPEN"
        />

        <div className="grid grid-cols-1 gap-10 pb-16 lg:grid-cols-12">
          {/* Left: Direct Channels */}
          <div className="space-y-6 lg:col-span-5">
            <div className="border border-white/12 bg-[#171717] p-6">
              <div className="font-mono-telemetry text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FFD43B]">
                DIRECT PIT RADIO
              </div>
              <h3 className="font-headline mt-2 text-3xl tracking-wider text-white">
                {PROFILE.name.toUpperCase()}
              </h3>
              <p className="mt-1 flex items-center gap-2 text-sm text-[#A8A29E]">
                <MapPin className="h-4 w-4 text-[#C8102E]" />
                {PROFILE.location}
              </p>

              <div className="mt-6 space-y-3">
                {/* Functional Email Link + Copy */}
                <div className="flex flex-wrap items-center justify-between gap-2 border border-white/10 bg-[#111111] p-3.5">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex items-center gap-2.5 text-sm font-medium text-white transition-colors hover:text-[#FFD43B]"
                  >
                    <Mail className="h-4 w-4 text-[#C8102E]" />
                    <span>{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 border border-white/15 px-2.5 py-1 font-mono-telemetry text-[10px] uppercase tracking-[0.14em] text-[#A8A29E] transition-colors hover:border-[#FFD43B] hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-[#FFD43B]" />
                        COPIED
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        COPY
                      </>
                    )}
                  </button>
                </div>

                {/* LinkedIn */}
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="cta"
                  className="flex items-center justify-between border border-white/10 bg-[#111111] p-3.5 text-sm font-medium text-white transition-colors hover:border-[#C8102E]"
                >
                  <span className="flex items-center gap-2.5">
                    <Linkedin className="h-4 w-4 text-[#C8102E]" />
                    LinkedIn Profile
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#A8A29E]" />
                </a>

                {/* GitHub */}
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="cta"
                  className="flex items-center justify-between border border-white/10 bg-[#111111] p-3.5 text-sm font-medium text-white transition-colors hover:border-[#C8102E]"
                >
                  <span className="flex items-center gap-2.5">
                    <Github className="h-4 w-4 text-[#C8102E]" />
                    github.com/yashkanire27
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#A8A29E]" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Real Mailto Inquiry Composer (Never fakes submission) */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleMailtoCompose}
              className="border border-white/12 bg-[#171717] p-6 sm:p-8"
            >
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <span className="font-mono-telemetry text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FFD43B]">
                  COMPOSE DIRECT MESSAGE
                </span>
                <span className="font-mono-telemetry text-[10px] uppercase tracking-[0.14em] text-[#77716B]">
                  OPENS VERIFIED EMAIL CLIENT
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="font-mono-telemetry mb-1.5 block text-[10px] uppercase tracking-[0.16em] text-[#A8A29E]"
                  >
                    YOUR NAME
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Recruiter / Engineer / Founder"
                    className="w-full border border-white/15 bg-[#111111] px-3.5 py-2.5 text-sm text-white placeholder:text-[#77716B] focus:border-[#C8102E] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="font-mono-telemetry mb-1.5 block text-[10px] uppercase tracking-[0.16em] text-[#A8A29E]"
                  >
                    TOPIC / OPPORTUNITY
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Software Role, Internship, Collaboration"
                    className="w-full border border-white/15 bg-[#111111] px-3.5 py-2.5 text-sm text-white placeholder:text-[#77716B] focus:border-[#C8102E] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="font-mono-telemetry mb-1.5 block text-[10px] uppercase tracking-[0.16em] text-[#A8A29E]"
                >
                  MESSAGE BRIEF
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about the role, project, or conversation..."
                  className="w-full border border-white/15 bg-[#111111] px-3.5 py-2.5 text-sm text-white placeholder:text-[#77716B] focus:border-[#C8102E] focus:outline-none"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono-telemetry text-[11px] text-[#77716B]">
                  DISPATCHES TO {PROFILE.email}
                </span>
                <MagneticButton type="submit" variant="primary" cursorLabel="SEND">
                  OPEN EMAIL DRAFT
                  <Send className="h-3.5 w-3.5" />
                </MagneticButton>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Racing Kerb Bottom Divider + Editorial Footer */}
      <div className="racing-kerb-stripe-dark h-2 w-full" aria-hidden="true" />
      <div className="border-t border-white/10 bg-[#0B0B0B] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <div className="font-display text-2xl tracking-wider text-white">
              {PROFILE.name.toUpperCase()}
            </div>
            <div className="font-mono-telemetry text-[11px] uppercase tracking-[0.18em] text-[#C8102E]">
              {PROFILE.headlineLine1} {PROFILE.headlineLine2}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 font-mono-telemetry text-[11px] uppercase tracking-[0.16em] text-[#77716B]">
            <a
              href={PROFILE.portfolioRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              SOURCE REPOSITORY
            </a>
            <span className="text-white/20">|</span>
            <span className="text-white/85">PORTFOLIO / {PROFILE.year}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
