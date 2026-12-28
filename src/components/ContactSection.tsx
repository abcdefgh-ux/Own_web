import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, ArrowUpRight, Check, Copy, Droplets } from 'lucide-react';
import { PORTFOLIO_CONTENT } from '../content/portfolio';
import { LiquidGlassCard } from './LiquidGlassCard';

gsap.registerPlugin(ScrollTrigger);

interface ContactSectionProps {
  reducedMotion: boolean;
  waterActive: boolean;
  onToggleWater: () => void;
  onOpenInquiry: () => void;
  onNavigate: (href: string) => void;
}

export function ContactSection({
  reducedMotion,
  waterActive,
  onToggleWater,
  onOpenInquiry,
  onNavigate,
}: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !stageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        stageRef.current,
        { scale: 0.96, opacity: 0.72, y: 28 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 88%',
            end: 'top 35%',
            scrub: 0.4,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_CONTENT.identity.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      window.location.href = `mailto:${PORTFOLIO_CONTENT.identity.email.toLowerCase()}`;
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="surface-inverted relative overflow-hidden text-[#04152D]"
    >
      {/* Animated dual-layer water wave crest bridging ocean blue -> glacier ice */}
      <div
        aria-hidden="true"
        className="relative -mb-px h-24 w-full overflow-hidden bg-transparent sm:h-32"
      >
        <div className="anim-wave-slow absolute inset-y-0 left-0 flex w-[200%] opacity-65">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="h-full w-1/2">
            <path
              d="M0,60 C240,120 480,0 720,60 C960,120 1200,0 1440,60 L1440,120 L0,120 Z"
              fill="#7DD3FC"
            />
          </svg>
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="h-full w-1/2">
            <path
              d="M0,60 C240,120 480,0 720,60 C960,120 1200,0 1440,60 L1440,120 L0,120 Z"
              fill="#7DD3FC"
            />
          </svg>
        </div>

        <div className="anim-wave-fast absolute inset-y-0 left-0 flex w-[200%]">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="h-full w-1/2">
            <path
              d="M0,74 C360,18 720,118 1080,62 C1260,34 1380,64 1440,74 L1440,120 L0,120 Z"
              fill="#F2F8FC"
            />
          </svg>
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="h-full w-1/2">
            <path
              d="M0,74 C360,18 720,118 1080,62 C1260,34 1380,64 1440,74 L1440,120 L0,120 Z"
              fill="#F2F8FC"
            />
          </svg>
        </div>
      </div>

      {/* Inverted glacier-ice stage body */}
      <div className="relative bg-gradient-to-b from-[#F2F8FC] via-[#E8F4FC] to-[#DCEEFB] pb-10">
        {/* Subtle refreshing pale blue atmospheric pools */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="anim-mercury-a absolute -left-24 top-20 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(14,165,233,0.14),transparent_70%)] blur-2xl" />
          <div className="anim-mercury-b absolute -right-20 bottom-16 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(14,92,173,0.12),transparent_70%)] blur-2xl" />
        </div>

        <div
          ref={stageRef}
          className="relative z-10 mx-auto w-full max-w-[1320px] px-5 pt-12 sm:px-8 lg:px-12 lg:pt-16 will-change-transform"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="mb-4 text-[12px] font-semibold tracking-[0.06em] uppercase text-[#0E5CAD]">
                {PORTFOLIO_CONTENT.contact.eyebrow}
              </p>

              <h2
                className="flex flex-nowrap items-center gap-x-3 whitespace-nowrap font-display font-black uppercase leading-[0.92] tracking-[-0.045em] text-[#04152D] sm:gap-x-4"
                style={{
                  fontSize: 'clamp(2.35rem, 6.4vw, 6.6rem)',
                }}
              >
                <span>{PORTFOLIO_CONTENT.contact.heading}</span>
                <span
                  role="img"
                  aria-label="Waving hand"
                  className="inline-block shrink-0 text-[0.76em] leading-none"
                >
                  {PORTFOLIO_CONTENT.contact.emoji}
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-[15px] leading-[1.65] text-[#1E3A5F]">
                {PORTFOLIO_CONTENT.contact.subheading}
              </p>
            </div>

          {/* Monumental spinning deep-ocean orb CTA with wave emoji */}
          <div className="flex justify-start lg:col-span-4 lg:justify-end">
            <button
              type="button"
              onClick={onOpenInquiry}
              data-cursor="BRIEF"
              aria-label="Say hello and start a project"
              className="group relative flex h-44 w-44 items-center justify-center rounded-full bg-gradient-to-br from-[#04152D] via-[#0A3C78] to-[#0E5CAD] text-[#F4F9FD] shadow-[0_24px_54px_-14px_rgba(4,21,45,0.42)] sm:h-52 sm:w-52"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 180 180"
                className="pointer-events-none absolute inset-0 h-full w-full animate-orb-spin"
              >
                <defs>
                  <path
                    id="liquidOrbPath"
                    d="M 90, 90 m -68, 0 a 68,68 0 1,1 136,0 a 68,68 0 1,1 -136,0"
                  />
                </defs>
                <text
                  fill="#E0F2FE"
                  fontSize="10.5"
                  fontWeight="700"
                  letterSpacing="2.8"
                  className="font-display uppercase opacity-90 transition-colors duration-200 group-hover:fill-[#04152D]"
                >
                  <textPath href="#liquidOrbPath" startOffset="0%">
                    SAY HELLO • LET&apos;S TALK •
                  </textPath>
                </text>
              </svg>

              {/* Smooth ice-white hover fill */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-2.5 scale-0 rounded-full bg-[#F2F8FC] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-100"
              />

              <span className="relative z-10 flex flex-col items-center gap-1 transition-colors duration-200 group-hover:text-[#04152D]">
                <ArrowUpRight className="h-7 w-7 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                <span className="font-display text-[10px] font-bold tracking-[0.14em] uppercase">
                  Inquire
                </span>
              </span>
            </button>
          </div>
        </div>

        {/* Sleek inverted ocean-glass email dock */}
        <LiquidGlassCard
          inverted
          reducedMotion={reducedMotion}
          className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-[30px] p-4 sm:rounded-full sm:p-2.5 sm:pl-6"
        >
          <a
            href={`mailto:${PORTFOLIO_CONTENT.identity.email.toLowerCase()}`}
            data-cursor="MAIL"
            className="truncate font-display text-[14px] font-bold tracking-[0.01em] text-[#04152D] transition-opacity hover:opacity-75 sm:text-[17px]"
          >
            {PORTFOLIO_CONTENT.identity.email}
          </a>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyEmail}
              data-cursor={copied ? 'DONE' : 'COPY'}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[#0E5CAD]/20 bg-white/85 px-5 text-[12px] font-bold text-[#04152D] transition-colors hover:bg-white"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenInquiry}
              data-cursor="BRIEF"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-[#04152D] to-[#0E5CAD] px-6 text-[12px] font-bold text-[#F4F9FD] transition-transform duration-200 hover:scale-[1.03]"
            >
              <span>Send Brief</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </LiquidGlassCard>

        {/* Quiet 1-line ocean-tinted footer */}
        <footer className="mt-14 flex flex-col gap-4 border-t border-[#0E5CAD]/15 pt-7 text-[12px] text-[#1E3A5F] sm:flex-row sm:items-center sm:justify-between">
          <p className="font-semibold text-[#04152D]">
            © {new Date().getFullYear()} {PORTFOLIO_CONTENT.footer.copyrightHolder}
          </p>

          <div className="flex flex-wrap items-center gap-5">
            {PORTFOLIO_CONTENT.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="font-semibold text-[#04152D] transition-opacity hover:opacity-65 whitespace-nowrap"
              >
                {social.label}
              </a>
            ))}

            {!reducedMotion && (
              <button
                type="button"
                onClick={onToggleWater}
                aria-pressed={waterActive}
                aria-label={waterActive ? 'Pause water ripples' : 'Resume water ripples'}
                title={waterActive ? 'Pause water ripples' : 'Resume water ripples'}
                className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                  waterActive
                    ? 'border-[#04152D] bg-[#04152D] text-white'
                    : 'border-[#0E5CAD]/25 text-[#04152D]'
                }`}
              >
                <Droplets className="h-3.5 w-3.5" />
              </button>
            )}

            <button
              type="button"
              onClick={() => onNavigate('#top')}
              aria-label="Back to top"
              data-cursor="TOP"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#0E5CAD]/25 text-[#04152D] transition-colors hover:bg-[#04152D] hover:text-white"
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
          </footer>
        </div>
      </div>
    </section>
  );
}
