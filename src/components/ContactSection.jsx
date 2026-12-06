import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Compass,
  Copy,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

function LinkedinIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function GithubIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  );
}

function InstagramIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    handle: 'linkedin.com/in/fikri-kdf',
    href: PROFILE.linkedin,
    icon: LinkedinIcon,
  },
  {
    name: 'Instagram',
    handle: PROFILE.instagramHandle,
    href: PROFILE.instagram,
    icon: InstagramIcon,
  },
  {
    name: 'Email',
    handle: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    icon: Mail,
  },
  {
    name: 'WhatsApp',
    handle: PROFILE.phone,
    href: PROFILE.whatsappUrl,
    icon: MessageSquare,
  },
  {
    name: 'GitHub',
    handle: 'github.com/fikrikadafi',
    href: PROFILE.github,
    icon: GithubIcon,
  },
];

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    formData.subject || `Portfolio Inquiry from ${formData.name || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
  )}`;

  return (
    <section id="contact" className="relative z-10 px-5 pt-24 pb-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#6c935c]/45 bg-gradient-to-r from-zinc-900/90 to-[#1f2c1c]/80 px-4 py-1 font-mono text-xs tracking-widest text-[#bfd4b2] uppercase">
            <Compass className="h-3.5 w-3.5 text-[#7ea46d]" />
            Direct Collaboration
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Get In <span className="font-tnr italic text-[#8ab076]">Touch</span>
          </h2>
          <p className="text-copy-justify mx-auto mt-3 max-w-2xl text-sm text-zinc-400 sm:text-base">
            Have an engineering project, technical inspection requirement, CAE simulation task,
            or workflow automation inquiry? Reach out directly using the channels below.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Info & Social Links */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between gap-6 lg:col-span-5"
          >
            <div className="glass-panel rounded-3xl border border-zinc-800 p-7">
              <h3 className="font-tnr text-2xl font-bold text-white">
                Let&rsquo;s Connect
              </h3>
              <p className="text-copy-justify mt-2 text-sm leading-relaxed text-zinc-400">
                Available for Mechanical Engineering, 3D CAD &amp; CAE/FEA simulation, OHS
                technical inspection, and automated spreadsheet &amp; bot workflow systems.
              </p>

              <div className="mt-6 space-y-3.5">
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-3.5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-zinc-800 to-[#2e4429] text-[#bfd4b2]">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] text-zinc-400 uppercase">
                        Email
                      </p>
                      <p className="text-sm font-medium text-white">
                        {PROFILE.email}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    title="Copy email"
                    className="rounded-lg border border-zinc-700 bg-zinc-900 p-2 text-zinc-300 transition hover:border-[#7ea46d] hover:text-white"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-[#8eb67c]" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-zinc-800 to-[#2e4429] text-[#bfd4b2]">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] text-zinc-400 uppercase">
                      Phone / WhatsApp
                    </p>
                    <p className="text-sm font-medium text-white">
                      {PROFILE.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-zinc-800 to-[#2e4429] text-[#bfd4b2]">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] text-zinc-400 uppercase">
                      Location
                    </p>
                    <p className="text-sm font-medium text-white">
                      {PROFILE.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media Links Grid */}
            <div className="grid grid-cols-2 gap-3">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ y: -3 }}
                    className="glass-panel group flex items-center gap-3 rounded-2xl border border-zinc-800 p-4 transition last:col-span-2 hover:border-[#6c935c]/70 hover:shadow-[0_8px_24px_rgba(79,114,68,0.28)]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#557a46]/25 text-[#bfd4b2] transition group-hover:bg-[#557a46] group-hover:text-white">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-white">{social.name}</p>
                      <p className="truncate font-mono text-[10px] text-zinc-400">
                        {social.handle}
                      </p>
                    </div>
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-panel rounded-3xl border border-[#6c935c]/35 p-7 shadow-[0_12px_40px_rgba(0,0,0,0.45)] sm:p-8 lg:col-span-7"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex h-full min-h-[360px] flex-col items-center justify-center text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#557a46]/25 text-[#bfd4b2] ring-2 ring-[#6c935c] shadow-[0_0_28px_rgba(85,122,70,0.45)]">
                  <Send className="h-7 w-7" />
                </div>
                <h3 className="mt-5 font-tnr text-2xl font-bold text-white">
                  Inquiry Prepared!
                </h3>
                <p className="text-copy-justify mt-2 max-w-md text-sm text-zinc-300">
                  Thank you, <span className="font-semibold text-white">{formData.name}</span>.
                  Your message is ready to send directly to{' '}
                  <span className="font-mono text-[#a5bf97]">{PROFILE.email}</span>.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#3f5936] via-[#557a46] to-[#688f57] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(79,114,68,0.45)] transition hover:brightness-110"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Open in Email Client</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', subject: '', message: '' });
                    }}
                    className="rounded-full border border-zinc-700 bg-zinc-900/70 px-5 py-3 text-sm font-medium text-zinc-300 transition hover:border-[#7ea46d] hover:text-white"
                  >
                    Send Another
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block font-mono text-xs text-zinc-300 uppercase"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full rounded-xl border border-zinc-800 bg-[#0b0d0b]/90 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-[#6c935c] focus:shadow-[0_0_16px_rgba(85,122,70,0.3)]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block font-mono text-xs text-zinc-300 uppercase"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-zinc-800 bg-[#0b0d0b]/90 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-[#6c935c] focus:shadow-[0_0_16px_rgba(85,122,70,0.3)]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block font-mono text-xs text-zinc-300 uppercase"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Collaboration / Engineering Inquiry"
                    className="w-full rounded-xl border border-zinc-800 bg-[#0b0d0b]/90 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-[#6c935c] focus:shadow-[0_0_16px_rgba(85,122,70,0.3)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block font-mono text-xs text-zinc-300 uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project, simulation requirement, or opportunity..."
                    className="w-full resize-none rounded-xl border border-zinc-800 bg-[#0b0d0b]/90 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-[#6c935c] focus:shadow-[0_0_16px_rgba(85,122,70,0.3)]"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3a5232] via-[#557a46] to-[#6b9459] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(79,114,68,0.45)] transition hover:brightness-110 hover:shadow-[0_10px_34px_rgba(95,138,79,0.6)]"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
