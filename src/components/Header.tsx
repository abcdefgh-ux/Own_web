import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PORTFOLIO_CONTENT } from '../content/portfolio';
import { computeHeroMorphState } from '../utils/portfolioMath';

interface HeaderProps {
  heroScrollProgress: number;
  onNavigate: (href: string) => void;
  onOpenInquiry: () => void;
}

const FOCUSED_LINKS = [
  { label: 'Core', href: '#work', id: 'work' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Projects', href: '#services', id: 'services' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export function Header({ heroScrollProgress, onNavigate, onOpenInquiry }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('top');
  const morph = computeHeroMorphState(heroScrollProgress);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const midY = window.innerHeight * 0.45;
      const nearBottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 80;

      let current = 'top';
      if (nearBottom) {
        current = 'contact';
      } else {
        for (const item of FOCUSED_LINKS) {
          const el = document.getElementById(item.id);
          if (el && el.getBoundingClientRect().top <= midY) {
            current = item.id;
          }
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    onNavigate(href);
  };

  return (
    <>
      {/* Floating iOS 26 Liquid Glass Capsule Dock */}
      <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4 sm:top-5">
        <div className="liquid-glass-strong pointer-events-auto flex h-14 w-full max-w-[780px] items-center justify-between gap-3 rounded-full px-2.5 pl-4 text-[#F4F4F2] sm:gap-5">
          {/* Brand mark: crisp SZ monogram at scroll top, smoothly expanding into full wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#top');
            }}
            data-testid="nav-wordmark"
            className="relative flex h-9 shrink-0 items-center whitespace-nowrap font-display text-[13px] font-black uppercase tracking-[-0.02em] sm:text-[14px]"
            aria-label={`${PORTFOLIO_CONTENT.identity.fullName} — back to top`}
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-[11px] font-black tracking-tight sm:hidden">
              {PORTFOLIO_CONTENT.identity.monogram}
            </span>
            <span
              style={{ opacity: Math.max(0, 1 - morph.navWordmarkOpacity * 1.4) }}
              className="hidden h-8 w-8 items-center justify-center rounded-full bg-white/10 text-[11px] font-black tracking-tight transition-none sm:inline-flex"
            >
              {PORTFOLIO_CONTENT.identity.monogram}
            </span>
            <span
              style={{
                opacity: morph.navWordmarkOpacity,
                transform: `translate3d(0, ${morph.navWordmarkTranslateY}px, 0)`,
              }}
              className="hidden sm:inline -ml-8 pl-1 transition-none"
            >
              {PORTFOLIO_CONTENT.identity.fullName}
            </span>
          </a>

          {/* Focused single-line floating glass nav pills */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {FOCUSED_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  data-cursor=""
                  className={`relative rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-sky-300/22 text-white shadow-[inset_0_1px_0_rgba(224,242,254,0.45)]'
                      : 'text-[#BAE6FD]/80 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Primary liquid pill action + mobile drawer trigger */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onOpenInquiry}
              data-cursor="OPEN"
              className="liquid-glass-white hidden h-9 items-center justify-center rounded-full px-5 text-[12px] font-bold tracking-[0.01em] transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] md:inline-flex whitespace-nowrap shrink-0"
            >
              Let&apos;s Talk
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors md:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Frosted iOS Full-Screen Mobile Glass Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-[#04152D]/92 px-6 pt-28 pb-10 backdrop-blur-2xl md:hidden"
        >
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {FOCUSED_LINKS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="liquid-glass flex items-baseline justify-between rounded-[28px] px-7 py-6 font-display text-3xl font-bold tracking-[-0.03em] text-white"
              >
                <span>{item.label}</span>
                <span className="font-sans text-xs font-semibold text-white/50 tabular-nums">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onOpenInquiry();
            }}
            className="liquid-glass-white flex h-14 w-full items-center justify-center rounded-full text-sm font-bold"
          >
            Start a Project
          </button>
        </div>
      )}
    </>
  );
}
