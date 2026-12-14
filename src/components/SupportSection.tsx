import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { STUDIO_EMAIL } from '../data/studio';
import { navigateTo } from '../lib/router';

export function SupportSection() {
  const [copied, setCopied] = useState(false);
  const [topic, setTopic] = useState('Game Support — Chicken Buddy');
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = STUDIO_EMAIL;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      } catch {
        setCopied(false);
      }
    }
  };

  const handleComposeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setSubmittedNotice(false);

    if (!senderName.trim()) {
      setFormError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setFormError('Please write a short message before sending.');
      return;
    }

    const subject = encodeURIComponent(`[Horizon Soft Pixel] ${topic}`);
    const body = encodeURIComponent(
      `Name: ${senderName.trim()}\nEmail: ${senderEmail.trim()}\nTopic: ${topic}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${STUDIO_EMAIL}?subject=${subject}&body=${body}`;
    setSubmittedNotice(true);
  };

  return (
    <section id="contact" className="py-20 sm:py-24 px-5 sm:px-8 bg-[#15171c]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-3">
              Contact & Support
            </h2>
            <p className="text-base text-zinc-300 leading-relaxed">
              Get in touch with Horizon Soft Pixel for Chicken Buddy support, general inquiries, or software questions.
            </p>
          </div>

          <div className="p-5 bg-[#1a1c22] border border-zinc-800 rounded-sm">
            <div className="text-xs font-medium text-zinc-400 mb-2">Studio Email</div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <a
                href={`mailto:${STUDIO_EMAIL}`}
                className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-white hover:text-[#e5a93b] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#e5a93b]" aria-hidden="true" />
                <span>{STUDIO_EMAIL}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-sm border border-zinc-700 bg-[#121316] text-zinc-200 hover:border-zinc-500 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="p-5 bg-[#1a1c22] border border-zinc-800 rounded-sm space-y-2.5 text-sm">
            <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1">
              Dedicated Pages
            </div>
            <a
              href="/chicken-buddy/"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/chicken-buddy/');
              }}
              className="block text-zinc-200 hover:text-[#e5a93b] transition-colors"
            >
              Chicken Buddy Overview
            </a>
            <a
              href="/chicken-buddy/support.html"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/chicken-buddy/support.html');
              }}
              className="block text-zinc-200 hover:text-[#e5a93b] transition-colors"
            >
              Game Support
            </a>
            <a
              href="/chicken-buddy/privacy-policy.html"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/chicken-buddy/privacy-policy.html');
              }}
              className="block text-zinc-200 hover:text-[#e5a93b] transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/chicken-buddy/terms-and-conditions.html"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/chicken-buddy/terms-and-conditions.html');
              }}
              className="block text-zinc-200 hover:text-[#e5a93b] transition-colors"
            >
              Terms and Conditions
            </a>
          </div>
        </div>

        {/* Right Column: Clean Contact Form */}
        <div className="lg:col-span-7 p-6 sm:p-8 bg-[#1a1c22] border border-zinc-800 rounded-sm">
          <h3 className="text-xl font-semibold text-white mb-1.5">
            Send a Message
          </h3>
          <p className="text-sm text-zinc-400 mb-6">
            This form opens a prepared email draft to {STUDIO_EMAIL} in your mail app.
          </p>

          <form onSubmit={handleComposeSubmit} className="space-y-4" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 text-sm text-white bg-[#121316] border border-zinc-700 rounded-sm focus:outline-none focus:border-[#e5a93b]"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 text-sm text-white bg-[#121316] border border-zinc-700 rounded-sm focus:outline-none focus:border-[#e5a93b]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-topic" className="block text-xs font-medium text-zinc-300 mb-1.5">
                Topic
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm text-white bg-[#121316] border border-zinc-700 rounded-sm focus:outline-none focus:border-[#e5a93b]"
              >
                <option value="Game Support — Chicken Buddy">Game Support — Chicken Buddy</option>
                <option value="Software & Applications Inquiry">Software & Applications Inquiry</option>
                <option value="Legal & Privacy Inquiry">Legal & Privacy Inquiry</option>
                <option value="General Studio Inquiry">General Studio Inquiry</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-300 mb-1.5">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message..."
                className="w-full px-3.5 py-2.5 text-sm text-white bg-[#121316] border border-zinc-700 rounded-sm focus:outline-none focus:border-[#e5a93b] resize-y"
              />
            </div>

            {formError && (
              <p className="text-sm text-rose-400" role="alert">
                {formError}
              </p>
            )}

            {submittedNotice && (
              <p className="text-sm text-emerald-400" role="status">
                Your email client has been opened with your draft to {STUDIO_EMAIL}.
              </p>
            )}

            <div className="pt-2">
              <button
                type="submit"
                className="px-6 py-2.5 text-sm font-semibold text-[#121316] bg-[#e5a93b] hover:bg-[#f0b94d] rounded-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e5a93b]"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
