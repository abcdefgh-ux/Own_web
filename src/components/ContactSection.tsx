import { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Snowflake } from 'lucide-react';
import { PORTFOLIO_CONTENT } from '../content/portfolio';
import { MagneticButton } from './MagneticButton';
import { SnowLedge } from './SnowLedge';

interface ContactSectionProps {
  reducedMotion: boolean;
  snowActive: boolean;
  onToggleSnow: () => void;
  onOpenInquiry: () => void;
  onNavigate: (href: string) => void;
}

export function ContactSection({
  reducedMotion,
  snowActive,
  onToggleSnow,
  onOpenInquiry,
  onNavigate,
}: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_CONTENT.identity.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback: open default mail client if clipboard permissions are denied
      window.location.href = `mailto:${PORTFOLIO_CONTENT.identity.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="surface-inverted relative bg-[#F5F5F3] text-[#0A0A0A] pb-10 lg:pb-10"
    >
      {/* Organic snowbank transition bridging dark Services canvas into stark white Contact */}
      <SnowLedge variant="inverted" className="bg-[#0D0D0D] -mt-px mb-16 lg:mb-20" />

      {/* Fine inverted dark architectural grid */}
      <div
        aria-hidden="true"
        className="editorial-grid-inverted pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0A0A0A]/15 pb-5 text-[12px] font-medium text-[#52524F]">
          <p className="text-[#0A0A0A]">{PORTFOLIO_CONTENT.contact.eyebrow}</p>
          <p>{PORTFOLIO_CONTENT.contact.availabilityNote}</p>
        </div>

        {/* Oversized inverted Call to Action */}
        <div className="py-12 lg:py-16">
          <h2
            className="balance-text font-display font-black uppercase leading-[0.9] tracking-[-0.045em] text-[#0A0A0A]"
            style={{ fontSize: 'clamp(2.65rem, 8.6vw, 8.2rem)' }}
          >
            {PORTFOLIO_CONTENT.contact.heading}
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#0A0A0A]/15 pt-10 lg:mt-14 lg:grid-cols-12 lg:items-end">
            <p className="max-w-[54ch] text-[15px] leading-[1.68] text-[#3F3F3C] sm:text-[16px] lg:col-span-6">
              {PORTFOLIO_CONTENT.contact.subheading}
            </p>

            <div className="flex flex-wrap items-center gap-4 lg:col-span-6 lg:justify-end">
              <MagneticButton
                onClick={onOpenInquiry}
                reducedMotion={reducedMotion}
                cursorLabel="BRIEF"
                className="h-14 bg-[#0A0A0A] px-8 text-[13px] font-bold tracking-[0.02em] text-[#F5F5F3] hover:bg-[#1F1F1D]"
              >
                <span>{PORTFOLIO_CONTENT.contact.primaryButton}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton
                onClick={handleCopyEmail}
                reducedMotion={reducedMotion}
                cursorLabel={copied ? 'DONE' : 'COPY'}
                className="h-14 border border-[#0A0A0A]/30 bg-transparent px-7 text-[13px] font-semibold tracking-[0.01em] text-[#0A0A0A] hover:border-[#0A0A0A] hover:bg-[#0A0A0A]/5"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>{PORTFOLIO_CONTENT.contact.copiedEmailLabel}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>{PORTFOLIO_CONTENT.contact.copyEmailLabel}</span>
                  </>
                )}
              </MagneticButton>
            </div>
          </div>

          {/* Direct email display line */}
          <div className="mt-10">
            <a
              href={`mailto:${PORTFOLIO_CONTENT.identity.email}`}
              data-cursor="MAIL"
              className="group inline-flex max-w-full items-center gap-3 font-display text-lg font-bold tracking-[-0.02em] text-[#0A0A0A] underline decoration-[#0A0A0A]/30 underline-offset-8 transition-colors hover:decoration-[#0A0A0A] sm:text-2xl lg:text-3xl break-all"
            >
              <span>{PORTFOLIO_CONTENT.identity.email}</span>
              <ArrowUpRight
                className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Quiet Editorial Footer */}
        <footer className="mt-8 flex flex-col gap-6 border-t border-[#0A0A0A]/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1 text-[13px] text-[#52524F]">
            <p className="font-semibold text-[#0A0A0A]">
              © {new Date().getFullYear()} {PORTFOLIO_CONTENT.footer.copyrightHolder}
            </p>
            <p>{PORTFOLIO_CONTENT.footer.note}</p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            {PORTFOLIO_CONTENT.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="text-[13px] font-semibold text-[#0A0A0A] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                {social.label}
              </a>
            ))}

            {!reducedMotion && (
              <button
                type="button"
                onClick={onToggleSnow}
                aria-pressed={snowActive}
                aria-label={snowActive ? 'Pause winter snowfall' : 'Resume winter snowfall'}
                title={snowActive ? 'Pause snowfall' : 'Resume snowfall'}
                data-cursor={snowActive ? 'PAUSE' : 'SNOW'}
                className={`inline-flex h-10 w-10 items-center justify-center border transition-colors shrink-0 ${
                  snowActive
                    ? 'border-[#0A0A0A] bg-[#0A0A0A] text-[#F5F5F3] hover:bg-[#1F1F1D]'
                    : 'border-[#0A0A0A]/25 text-[#0A0A0A] hover:border-[#0A0A0A]'
                }`}
              >
                <Snowflake className="h-4 w-4" aria-hidden="true" />
              </button>
            )}

            <button
              type="button"
              onClick={() => onNavigate('#top')}
              aria-label="Back to top"
              data-cursor="TOP"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#0A0A0A]/25 text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#F5F5F3] transition-colors shrink-0"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}
