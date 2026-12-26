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
  const [orbOffset, setOrbOffset] = useState({ x: 0, y: 0 });
  const [headlineShift, setHeadlineShift] = useState({ x: 0, skew: 0 });
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !stageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        stageRef.current,
        { scale: 0.94, opacity: 0.65, y: 40 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 86%',
            end: 'top 30%',
            scrub: 0.6,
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
      window.location.href = `mailto:${PORTFOLIO_CONTENT.identity.email}`;
    }
  };

  const handleHeadlineMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    setHeadlineShift({
      x: Number((normX * 22).toFixed(1)),
      skew: Number((normX * -4).toFixed(2)),
    });
  };

  const handleOrbMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== 'mouse' || reducedMotion || !orbRef.current) return;
    const rect = orbRef.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOrbOffset({
      x: Number((dx * 0.28).toFixed(1)),
      y: Number((dy * 0.28).toFixed(1)),
    });
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="surface-inverted relative overflow-hidden bg-[#F4F4F2] text-[#0A0A0A] pb-10"
    >
      {/* Animated dual-layer liquid water wave crest bridging obsidian -> pearl white */}
      <div
        aria-hidden="true"
        className="relative -mt-px h-24 w-full overflow-hidden bg-[#050506] sm:h-32"
      >
        <div className="anim-wave-slow absolute inset-y-0 left-0 flex w-[200%] opacity-45">
          <svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="h-full w-1/2"
          >
            <path
              d="M0,60 C240,120 480,0 720,60 C960,120 1200,0 1440,60 L1440,120 L0,120 Z"
              fill="#F4F4F2"
            />
          </svg>
          <svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="h-full w-1/2"
          >
            <path
              d="M0,60 C240,120 480,0 720,60 C960,120 1200,0 1440,60 L1440,120 L0,120 Z"
              fill="#F4F4F2"
            />
          </svg>
        </div>

        <div className="anim-wave-fast absolute inset-y-0 left-0 flex w-[200%]">
          <svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="h-full w-1/2"
          >
            <path
              d="M0,74 C360,18 720,118 1080,62 C1260,34 1380,64 1440,74 L1440,120 L0,120 Z"
              fill="#F4F4F2"
            />
          </svg>
          <svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="h-full w-1/2"
          >
            <path
              d="M0,74 C360,18 720,118 1080,62 C1260,34 1380,64 1440,74 L1440,120 L0,120 Z"
              fill="#F4F4F2"
            />
          </svg>
        </div>
      </div>

      {/* Subtle drifting pale liquid caustic pools under inverted white glass */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="anim-mercury-a absolute -left-24 top-32 h-[420px] w-[420px] bg-[radial-gradient(circle,rgba(10,10,12,0.08),transparent_68%)] blur-3xl" />
        <div className="anim-mercury-b absolute -right-20 bottom-16 h-[460px] w-[460px] bg-[radial-gradient(circle,rgba(10,10,12,0.07),transparent_68%)] blur-3xl" />
      </div>

      <div
        ref={stageRef}
        className="relative z-10 mx-auto w-full max-w-[1320px] px-5 pt-12 sm:px-8 lg:px-12 lg:pt-16 will-change-transform"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div
            className="lg:col-span-8"
            onPointerMove={handleHeadlineMove}
            onPointerLeave={() => setHeadlineShift({ x: 0, skew: 0 })}
          >
            <span className="liquid-glass-inverted mb-6 inline-flex items-center rounded-full px-4 py-1.5 text-[11px] font-semibold tracking-[0.05em] uppercase text-[#0A0A0A]/70">
              {PORTFOLIO_CONTENT.contact.eyebrow}
            </span>

            <h2
              className="balance-text font-display font-black uppercase leading-[0.88] tracking-[-0.048em] text-[#0A0A0A] transition-transform duration-500 ease-out will-change-transform"
              style={{
                fontSize: 'clamp(3.2rem, 9.8vw, 8.8rem)',
                transform: reducedMotion
                  ? 'none'
                  : `translate3d(${headlineShift.x}px, 0, 0) skewX(${headlineShift.skew}deg)`,
              }}
            >
              Let&apos;s Talk.
            </h2>
          </div>

          {/* Monumental spinning liquid-mercury orb CTA */}
          <div className="flex justify-start lg:col-span-4 lg:justify-end">
            <button
              ref={orbRef}
              type="button"
              onClick={onOpenInquiry}
              onPointerMove={handleOrbMove}
              onPointerLeave={() => setOrbOffset({ x: 0, y: 0 })}
              data-cursor="BRIEF"
              aria-label="Start a project"
              style={{
                transform: reducedMotion
                  ? 'none'
                  : `translate3d(${orbOffset.x}px, ${orbOffset.y}px, 0)`,
              }}
              className="group relative flex h-44 w-44 items-center justify-center rounded-full bg-[#0A0A0A] text-[#F4F4F2] shadow-[0_28px_64px_-16px_rgba(10,10,12,0.45)] transition-transform duration-300 ease-out sm:h-52 sm:w-52 will-change-transform"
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
                  fill="#F4F4F2"
                  fontSize="10.5"
                  fontWeight="700"
                  letterSpacing="2.8"
                  className="font-display uppercase opacity-80 transition-colors duration-300 group-hover:fill-[#0A0A0A]"
                >
                  <textPath href="#liquidOrbPath" startOffset="0%">
                    START A PROJECT • LET&apos;S TALK •
                  </textPath>
                </text>
              </svg>

              {/* Specular inner liquid wipe */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-2.5 scale-0 rounded-full bg-[#F4F4F2] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-100"
              />

              <span className="relative z-10 flex flex-col items-center gap-1 transition-colors duration-300 group-hover:text-[#0A0A0A]">
                <ArrowUpRight className="h-7 w-7 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                <span className="font-display text-[10px] font-bold tracking-[0.14em] uppercase">
                  Inquire
                </span>
              </span>
            </button>
          </div>
        </div>

        {/* Sleek inverted liquid-glass contact pill dock */}
        <LiquidGlassCard
          inverted
          tiltMaxDeg={2}
          reducedMotion={reducedMotion}
          className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-[32px] p-4 sm:rounded-full sm:p-2.5 sm:pl-6"
        >
          <a
            href={`mailto:${PORTFOLIO_CONTENT.identity.email}`}
            data-cursor="MAIL"
            className="truncate font-display text-[15px] font-bold tracking-[-0.02em] text-[#0A0A0A] hover:opacity-70 transition-opacity sm:text-lg"
          >
            {PORTFOLIO_CONTENT.identity.email}
          </a>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyEmail}
              data-cursor={copied ? 'DONE' : 'COPY'}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[#0A0A0A]/15 bg-white/75 px-5 text-[12px] font-bold text-[#0A0A0A] transition-all hover:bg-white"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenInquiry}
              data-cursor="BRIEF"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0A0A0A] px-6 text-[12px] font-bold text-[#F4F4F2] transition-transform hover:scale-[1.03]"
            >
              <span>Send Brief</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </LiquidGlassCard>

        {/* Quiet 1-line liquid footer */}
        <footer className="mt-14 flex flex-col gap-4 border-t border-[#0A0A0A]/10 pt-7 text-[12px] text-[#525256] sm:flex-row sm:items-center sm:justify-between">
          <p className="font-semibold text-[#0A0A0A]">
            © {new Date().getFullYear()} {PORTFOLIO_CONTENT.footer.copyrightHolder}
          </p>

          <div className="flex flex-wrap items-center gap-5">
            {PORTFOLIO_CONTENT.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="font-semibold text-[#0A0A0A] hover:opacity-65 transition-opacity whitespace-nowrap"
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
                    ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white'
                    : 'border-[#0A0A0A]/20 text-[#0A0A0A]'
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
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#0A0A0A]/20 text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white transition-colors"
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}
