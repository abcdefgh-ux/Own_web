import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { PORTFOLIO_CONTENT } from '../content/portfolio';
import {
  buildMailtoLink,
  validateInquiryForm,
  type InquiryValidationErrors,
} from '../utils/portfolioMath';

interface InquiryModalProps {
  open: boolean;
  initialMessage?: string;
  onClose: () => void;
}

export function InquiryModal({ open, initialMessage = '', onClose }: InquiryModalProps) {
  const nameInputRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState(initialMessage);
  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [submittedMailto, setSubmittedMailto] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    if (initialMessage) {
      setMessage(initialMessage);
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => nameInputRef.current?.focus(), 40);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validation = validateInquiryForm({ name, email, company, message });
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      return;
    }

    const link = buildMailtoLink(PORTFOLIO_CONTENT.identity.email, {
      name,
      email,
      company,
      message,
    });
    setSubmittedMailto(link);
  };

  const resetAndClose = () => {
    setSubmittedMailto(null);
    setErrors({});
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      className="fixed inset-0 z-[85] flex items-center justify-center bg-[#050505]/88 p-4 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) resetAndClose();
      }}
    >
      <div className="relative w-full max-w-[580px] overflow-hidden border border-[#F5F5F3]/24 bg-[#0A0A0A]/96 p-6 backdrop-blur-md sm:p-10">
        {/* Subtle frost corner crack filaments */}
        <svg
          viewBox="0 0 200 120"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-20 w-36 opacity-35"
        >
          <path
            d="M200,0 L166,24 L152,20 L132,48 M166,24 L178,52 M200,28 L174,34"
            stroke="#F5F5F3"
            strokeWidth="0.9"
            fill="none"
          />
        </svg>
        <div className="flex items-start justify-between gap-4 border-b border-[#F5F5F3]/14 pb-5">
          <div>
            <p className="text-[12px] font-medium text-[#A3A3A0]">Project Brief</p>
            <h2
              id="inquiry-modal-title"
              className="mt-1 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#F5F5F3]"
            >
              Start a conversation
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close inquiry form"
            data-cursor="CLOSE"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#F5F5F3]/25 text-[#F5F5F3] hover:bg-[#F5F5F3] hover:text-[#0A0A0A] transition-colors"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {submittedMailto ? (
          <div className="mt-8 space-y-6">
            <div className="inline-flex h-11 w-11 items-center justify-center bg-[#F5F5F3] text-[#0A0A0A]">
              <Check className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-[#F5F5F3]">
                Brief ready to send
              </h3>
              <p className="mt-2 text-[14px] leading-[1.65] text-[#C8C8C4]">
                Thank you, {name.trim()}. Because this portfolio runs purely client-side with zero backend storage, click below to open your pre-filled draft in your email client and send it straight to{' '}
                <span className="text-[#F5F5F3]">{PORTFOLIO_CONTENT.identity.email}</span>.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={submittedMailto}
                className="inline-flex h-12 items-center gap-2 bg-[#F5F5F3] px-6 text-[13px] font-bold text-[#0A0A0A] hover:bg-[#FFFFFF] transition-colors"
              >
                <span>Open Email Draft</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={resetAndClose}
                className="inline-flex h-12 items-center border border-[#F5F5F3]/25 px-6 text-[13px] font-semibold text-[#F5F5F3] hover:bg-[#F5F5F3]/10 transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="inquiry-name"
                  className="block text-[12px] font-semibold text-[#C8C8C4]"
                >
                  Name *
                </label>
                <input
                  ref={nameInputRef}
                  id="inquiry-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'inquiry-name-error' : undefined}
                  className="mt-2 h-11 w-full border border-[#F5F5F3]/22 bg-[#111111] px-3.5 text-[14px] text-[#F5F5F3] placeholder:text-[#6E6E6B] focus:border-[#F5F5F3] focus:outline-none"
                />
                {errors.name && (
                  <p id="inquiry-name-error" className="mt-1.5 text-[12px] text-[#F5F5F3]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="inquiry-email"
                  className="block text-[12px] font-semibold text-[#C8C8C4]"
                >
                  Email *
                </label>
                <input
                  id="inquiry-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  placeholder="you@company.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'inquiry-email-error' : undefined}
                  className="mt-2 h-11 w-full border border-[#F5F5F3]/22 bg-[#111111] px-3.5 text-[14px] text-[#F5F5F3] placeholder:text-[#6E6E6B] focus:border-[#F5F5F3] focus:outline-none"
                />
                {errors.email && (
                  <p id="inquiry-email-error" className="mt-1.5 text-[12px] text-[#F5F5F3]">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="inquiry-company"
                className="block text-[12px] font-semibold text-[#C8C8C4]"
              >
                Company / Brand (optional)
              </label>
              <input
                id="inquiry-company"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                autoComplete="organization"
                placeholder="Brand or team name"
                className="mt-2 h-11 w-full border border-[#F5F5F3]/22 bg-[#111111] px-3.5 text-[14px] text-[#F5F5F3] placeholder:text-[#6E6E6B] focus:border-[#F5F5F3] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="inquiry-message"
                className="block text-[12px] font-semibold text-[#C8C8C4]"
              >
                What are you trying to grow or fix? *
              </label>
              <textarea
                id="inquiry-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your goals, current channels, and target timeline."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'inquiry-message-error' : undefined}
                className="mt-2 w-full resize-none border border-[#F5F5F3]/22 bg-[#111111] p-3.5 text-[14px] leading-[1.6] text-[#F5F5F3] placeholder:text-[#6E6E6B] focus:border-[#F5F5F3] focus:outline-none"
              />
              {errors.message && (
                <p id="inquiry-message-error" className="mt-1.5 text-[12px] text-[#F5F5F3]">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <p className="text-[12px] text-[#8E8E8A]">No backend · opens a ready email draft.</p>
              <button
                type="submit"
                className="inline-flex h-12 items-center gap-2 bg-[#F5F5F3] px-7 text-[13px] font-bold text-[#0A0A0A] hover:bg-[#FFFFFF] transition-colors"
              >
                <span>Prepare Brief</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
