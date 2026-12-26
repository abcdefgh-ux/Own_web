import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PORTFOLIO_CONTENT } from '../content/portfolio';
import { computeHeroMorphState } from '../utils/portfolioMath';

interface HeaderProps {
  heroScrollProgress: number;
  onNavigate: (href: string) => void;
  onOpenInquiry: () => void;
}

export function Header({ heroScrollProgress, onNavigate, onOpenInquiry }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const morph = computeHeroMorphState(heroScrollProgress);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50 h-16 transition-colors duration-200"
        style={{
          backgroundColor: `rgba(10, 10, 10, ${0.88 * morph.navBackgroundOpacity})`,
          borderBottom: `1px solid rgba(245, 245, 243, ${0.12 * morph.navBackgroundOpacity})`,
          backdropFilter: morph.navBackgroundOpacity > 0.08 ? 'blur(10px)' : 'none',
        }}
      >
        <div className="mx-auto flex h-full w-full max-w-[1440px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
          {/* Zone 1: Single-line brand wordmark revealed as hero name shrinks on scroll */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#top');
            }}
            data-testid="nav-wordmark"
            style={{
              opacity: morph.navWordmarkOpacity,
              transform: `translate3d(0, ${morph.navWordmarkTranslateY}px, 0)`,
            }}
            className="font-display text-sm font-black tracking-[-0.02em] text-[#F5F5F3] uppercase whitespace-nowrap shrink-0 transition-none focus-visible:opacity-100"
            aria-label={`${PORTFOLIO_CONTENT.identity.fullName} — back to top`}
          >
            {PORTFOLIO_CONTENT.identity.fullName}
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8"
          >
            {PORTFOLIO_CONTENT.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                data-cursor=""
                className="group relative text-[13px] font-medium text-[#D4D4D0] hover:text-[#F5F5F3] transition-colors whitespace-nowrap shrink-0 py-1"
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#F5F5F3] transition-transform duration-200 ease-out group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action on desktop, compact toggle on mobile */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenInquiry}
              data-cursor="OPEN"
              className="hidden md:inline-flex items-center justify-center border border-[#F5F5F3]/35 bg-transparent px-4 py-2 text-[12px] font-semibold tracking-[0.02em] text-[#F5F5F3] hover:bg-[#F5F5F3] hover:text-[#0A0A0A] transition-colors whitespace-nowrap shrink-0"
            >
              Inquire
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center border border-[#F5F5F3]/25 text-[#F5F5F3] hover:bg-[#F5F5F3] hover:text-[#0A0A0A] transition-colors md:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-height menu drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0A0A0A] px-6 pt-24 pb-10 md:hidden"
        >
          <nav className="flex flex-col border-t border-[#F5F5F3]/15" aria-label="Mobile navigation">
            {PORTFOLIO_CONTENT.navigation.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="flex items-baseline justify-between border-b border-[#F5F5F3]/15 py-6 font-display text-3xl font-bold tracking-[-0.03em] text-[#F5F5F3]"
              >
                <span>{item.label}</span>
                <span className="font-sans text-xs font-medium text-[#A3A3A0] tabular-nums">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="space-y-4">
            <p className="text-sm text-[#A3A3A0]">{PORTFOLIO_CONTENT.identity.role}</p>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenInquiry();
              }}
              className="flex h-12 w-full items-center justify-center bg-[#F5F5F3] text-sm font-semibold text-[#0A0A0A]"
            >
              {PORTFOLIO_CONTENT.contact.primaryButton}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
