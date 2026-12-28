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
    if (initialMessage) setMessage(initialMessage);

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
  }, [open, onClose, initialMessage]);

  if (!open) return null;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validation = validateInquiryForm({ name, email, company, message });
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const link = buildMailtoLink(PORTFOLIO_CONTENT.identity.email.toLowerCase(), {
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

  const fieldClasses =
    'mt-2 h-12 w-full rounded-[16px] border border-white/15 bg-white/[0.06] px-4 text-[14px] text-white placeholder:text-white/35 focus:border-white/55 focus:bg-white/[0.09] focus:outline-none transition-colors';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      className="fixed inset-0 z-[85] flex items-center justify-center bg-[#04152D]/78 p-4 backdrop-blur-xl sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) resetAndClose();
      }}
    >
      <div className="liquid-glass-strong relative w-full max-w-[540px] rounded-[32px] p-6 sm:p-9">
        <div className="flex items-start justify-between gap-4 border-b border-sky-200/15 pb-5">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.06em] uppercase text-[#7DD3FC]">
              Project Brief
            </p>
            <h2
              id="inquiry-modal-title"
              className="mt-1 font-display text-2xl font-black tracking-[-0.03em] text-white"
            >
              Let&apos;s Talk {PORTFOLIO_CONTENT.contact.emoji}
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close inquiry form"
            data-cursor="CLOSE"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/12 text-white transition-colors hover:bg-white hover:text-[#04152D]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {submittedMailto ? (
          <div className="mt-8 space-y-6">
            <div className="liquid-glass-white inline-flex h-12 w-12 items-center justify-center rounded-full">
              <Check className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-white">Draft ready</h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-white/68">
                Open your email app to send this brief directly to{' '}
                <span className="text-white">{PORTFOLIO_CONTENT.identity.email}</span>.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={submittedMailto}
                className="liquid-glass-white inline-flex h-12 items-center gap-2 rounded-full px-7 text-[13px] font-bold"
              >
                <span>Open Email</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={resetAndClose}
                className="liquid-glass-pill inline-flex h-12 items-center rounded-full px-6 text-[13px] font-semibold text-white"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="inquiry-name" className="block text-[12px] font-semibold text-white/75">
                  Name *
                </label>
                <input
                  ref={nameInputRef}
                  id="inquiry-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  className={fieldClasses}
                />
                {errors.name && (
                  <p className="mt-1.5 text-[12px] text-white/90">{errors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="inquiry-email" className="block text-[12px] font-semibold text-white/75">
                  Email *
                </label>
                <input
                  id="inquiry-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  placeholder="you@brand.com"
                  aria-invalid={Boolean(errors.email)}
                  className={fieldClasses}
                />
                {errors.email && (
                  <p className="mt-1.5 text-[12px] text-white/90">{errors.email}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="inquiry-company" className="block text-[12px] font-semibold text-white/75">
                Brand (optional)
              </label>
              <input
                id="inquiry-company"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                autoComplete="organization"
                placeholder="Company name"
                className={fieldClasses}
              />
            </div>

            <div>
              <label htmlFor="inquiry-message" className="block text-[12px] font-semibold text-white/75">
                Goal *
              </label>
              <textarea
                id="inquiry-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="What are we scaling or fixing?"
                aria-invalid={Boolean(errors.message)}
                className="mt-2 w-full resize-none rounded-[18px] border border-white/15 bg-white/[0.06] p-4 text-[14px] leading-[1.6] text-white placeholder:text-white/35 focus:border-white/55 focus:bg-white/[0.09] focus:outline-none transition-colors"
              />
              {errors.message && (
                <p className="mt-1.5 text-[12px] text-white/90">{errors.message}</p>
              )}
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="liquid-glass-white inline-flex h-12 items-center gap-2 rounded-full px-8 text-[13px] font-bold transition-transform hover:scale-[1.03]"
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
