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
  Loader2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { PROFILE } from '../../../data/profile';
import { SectionHeader } from '../../common/SectionHeader';
import { MagneticButton } from '../../common/MagneticButton';

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success'; detail: string }
  | { status: 'activation_pending'; detail: string }
  | { status: 'error'; detail: string };

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const buildMailtoHref = () => {
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${senderName.trim() || 'Visitor'}`
    );
    const bodyLines = [
      senderName.trim() ? `From: ${senderName.trim()}` : '',
      senderEmail.trim() ? `Reply-To: ${senderEmail.trim()}` : '',
      '',
      message.trim() || 'Hi Yash, I reviewed your portfolio and would like to connect.',
    ]
      .filter((line, idx, arr) => line !== '' || (idx > 0 && arr[idx - 1] !== ''))
      .join('\n');
    return `mailto:${PROFILE.email}?subject=${mailSubject}&body=${encodeURIComponent(bodyLines)}`;
  };

  const handleDirectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedName = senderName.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setSubmitState({
        status: 'error',
        detail: 'Please complete your name, email address, and message before sending.',
      });
      return;
    }

    if (trimmedMessage.length < 10) {
      setSubmitState({
        status: 'error',
        detail: 'Please enter a slightly longer message (at least 10 characters).',
      });
      return;
    }

    // Silent drop if bot filled the hidden honeypot field
    if (honeypot) {
      return;
    }

    setSubmitState({ status: 'submitting' });

    const customEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;
    const web3FormsKey = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;

    try {
      let endpoint = `https://formsubmit.co/ajax/${PROFILE.email}`;
      let payload: Record<string, string> = {
        name: trimmedName,
        email: trimmedEmail,
        topic: trimmedSubject || 'Portfolio Direct Message',
        message: trimmedMessage,
        _replyto: trimmedEmail,
        _subject: trimmedSubject
          ? `[Portfolio] ${trimmedSubject} — from ${trimmedName}`
          : `[Portfolio] New Message from ${trimmedName}`,
        _template: 'table',
        _honey: honeypot,
      };

      if (customEndpoint) {
        endpoint = customEndpoint;
      } else if (web3FormsKey) {
        endpoint = 'https://api.web3forms.com/submit';
        payload = {
          access_key: web3FormsKey,
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject || `Portfolio Message from ${trimmedName}`,
          message: trimmedMessage,
        };
      }

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => ({}))) as {
        success?: boolean | string;
        message?: string;
      };

      const isSuccess =
        response.ok && (data.success === true || data.success === 'true');

      if (isSuccess) {
        setSubmitState({
          status: 'success',
          detail:
            data.message ||
            `Your message has been delivered to ${PROFILE.email}.`,
        });
        setSenderName('');
        setSenderEmail('');
        setSubject('');
        setMessage('');
        return;
      }

      const serverMsg = data.message || `Server responded with status ${response.status}.`;
      if (serverMsg.toLowerCase().includes('activat')) {
        setSubmitState({
          status: 'activation_pending',
          detail: serverMsg,
        });
        return;
      }

      setSubmitState({
        status: 'error',
        detail: serverMsg,
      });
    } catch {
      setSubmitState({
        status: 'error',
        detail:
          'Unable to reach the mail relay right now. Please check your connection or use your email client below.',
      });
    }
  };

  return (
    <footer
      id="contact"
      className="bg-carbon-weave relative overflow-hidden border-t border-white/10 pt-20 text-white md:pt-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          sector="06 / NEXT DESTINATION"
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

          {/* Right: Live Direct Message Form (Real AJAX Email Relay + Mailto Fallback) */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleDirectSubmit}
              noValidate
              className="border border-white/12 bg-[#171717] p-6 sm:p-8"
            >
              {/* Anti-spam honeypot */}
              <input
                type="text"
                name="_honey"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <span className="font-mono-telemetry text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FFD43B]">
                  COMPOSE DIRECT MESSAGE
                </span>
                <span className="font-mono-telemetry flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-[#A8A29E]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C8102E] animate-telemetry-pulse" />
                  LIVE DIRECT DISPATCH
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="font-mono-telemetry mb-1.5 block text-[10px] uppercase tracking-[0.16em] text-[#A8A29E]"
                  >
                    YOUR NAME <span className="text-[#C8102E]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Recruiter / Engineer / Founder"
                    className="w-full border border-white/15 bg-[#111111] px-3.5 py-2.5 text-sm text-white placeholder:text-[#77716B] focus:border-[#C8102E] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="font-mono-telemetry mb-1.5 block text-[10px] uppercase tracking-[0.16em] text-[#A8A29E]"
                  >
                    YOUR EMAIL <span className="text-[#C8102E]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full border border-white/15 bg-[#111111] px-3.5 py-2.5 text-sm text-white placeholder:text-[#77716B] focus:border-[#C8102E] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="font-mono-telemetry mb-1.5 block text-[10px] uppercase tracking-[0.16em] text-[#A8A29E]"
                >
                  TOPIC / OPPORTUNITY
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Software Role, Internship, Collaboration"
                  className="w-full border border-white/15 bg-[#111111] px-3.5 py-2.5 text-sm text-white placeholder:text-[#77716B] focus:border-[#C8102E] focus:outline-none"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="font-mono-telemetry mb-1.5 block text-[10px] uppercase tracking-[0.16em] text-[#A8A29E]"
                >
                  MESSAGE BRIEF <span className="text-[#C8102E]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about the role, project, or conversation..."
                  className="w-full border border-white/15 bg-[#111111] px-3.5 py-2.5 text-sm text-white placeholder:text-[#77716B] focus:border-[#C8102E] focus:outline-none"
                />
              </div>

              {/* Honest Live Delivery Status Feedback */}
              {submitState.status === 'success' && (
                <div
                  role="status"
                  className="mt-4 flex items-start justify-between gap-3 border border-emerald-500/40 bg-emerald-950/40 p-3.5 text-xs text-emerald-200"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <div>
                      <div className="font-mono-telemetry font-semibold uppercase tracking-[0.14em] text-emerald-300">
                        MESSAGE DELIVERED
                      </div>
                      <p className="mt-1 leading-relaxed">{submitState.detail}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitState({ status: 'idle' })}
                    className="font-mono-telemetry shrink-0 border border-emerald-400/30 px-2 py-1 text-[10px] uppercase hover:bg-emerald-400/15"
                  >
                    NEW
                  </button>
                </div>
              )}

              {submitState.status === 'activation_pending' && (
                <div
                  role="status"
                  className="mt-4 border border-[#FFD43B]/45 bg-[#FFD43B]/10 p-3.5 text-xs text-[#FFD43B]"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <div>
                      <div className="font-mono-telemetry font-semibold uppercase tracking-[0.14em]">
                        ONE-TIME RELAY ACTIVATION SENT
                      </div>
                      <p className="mt-1 leading-relaxed text-[#F0E9DF]/90">
                        {submitState.detail} Meanwhile, you can send directly via your email app:
                      </p>
                      <a
                        href={buildMailtoHref()}
                        className="mt-2 inline-flex items-center gap-1.5 border border-[#FFD43B] px-3 py-1.5 font-mono-telemetry text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FFD43B] hover:bg-[#FFD43B] hover:text-[#111111]"
                      >
                        SEND VIA EMAIL APP
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {submitState.status === 'error' && (
                <div
                  role="alert"
                  className="mt-4 border border-[#C8102E]/60 bg-[#C8102E]/12 p-3.5 text-xs text-white"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B7F]" />
                    <div>
                      <div className="font-mono-telemetry font-semibold uppercase tracking-[0.14em] text-[#FF6B7F]">
                        DELIVERY NOTICE
                      </div>
                      <p className="mt-1 leading-relaxed text-[#F0E9DF]/90">
                        {submitState.detail}
                      </p>
                      <a
                        href={buildMailtoHref()}
                        className="mt-2 inline-flex items-center gap-1.5 border border-white/25 px-3 py-1.5 font-mono-telemetry text-[10px] font-semibold uppercase tracking-[0.14em] text-white hover:border-[#FFD43B] hover:text-[#FFD43B]"
                      >
                        SEND VIA EMAIL APP
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono-telemetry text-[11px] text-[#77716B]">
                    DELIVERS TO {PROFILE.email}
                  </span>
                  <a
                    href={buildMailtoHref()}
                    className="font-mono-telemetry inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.14em] text-[#A8A29E] underline underline-offset-4 transition-colors hover:text-[#FFD43B]"
                  >
                    OR USE EMAIL APP
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>

                <MagneticButton
                  type="submit"
                  variant="primary"
                  cursorLabel="SEND"
                  disabled={submitState.status === 'submitting'}
                >
                  {submitState.status === 'submitting' ? (
                    <>
                      TRANSMITTING...
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    </>
                  ) : (
                    <>
                      SEND DIRECT MESSAGE
                      <Send className="h-3.5 w-3.5" />
                    </>
                  )}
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
