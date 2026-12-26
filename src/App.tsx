import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import type { CaseStudy } from './content/portfolio';
import { useReducedMotion } from './hooks/useReducedMotion';
import { clamp } from './utils/portfolioMath';
import { CustomCursor } from './components/CustomCursor';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { WorkSection } from './components/WorkSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ContactSection } from './components/ContactSection';
import { WinterAtmosphere } from './components/WinterAtmosphere';

gsap.registerPlugin(ScrollTrigger);

// Lazy-load interactive overlays to keep initial critical bundle lean
const CaseStudyModal = lazy(() =>
  import('./components/CaseStudyModal').then((m) => ({ default: m.CaseStudyModal }))
);
const InquiryModal = lazy(() =>
  import('./components/InquiryModal').then((m) => ({ default: m.InquiryModal }))
);

export default function App() {
  const reducedMotion = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);
  const [heroScrollProgress, setHeroScrollProgress] = useState(0);
  const [selectedProject, setSelectedProject] = useState<CaseStudy | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [initialBrief, setInitialBrief] = useState('');
  const [snowActive, setSnowActive] = useState(true);

  // Sync Lenis smooth scroll with GSAP ScrollTrigger (bypassed under prefers-reduced-motion)
  useEffect(() => {
    if (reducedMotion) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  // Pause smooth scrolling when modal dialogs are open
  useEffect(() => {
    const anyModalOpen = Boolean(selectedProject) || inquiryOpen;
    if (anyModalOpen) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [selectedProject, inquiryOpen]);

  // Track hero scroll progress to morph giant hero name into fixed navigation wordmark
  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const heroThreshold = Math.max(360, window.innerHeight * 0.62);
      const next = clamp(window.scrollY / heroThreshold, 0, 1);
      setHeroScrollProgress((prev) => (Math.abs(prev - next) < 0.004 ? prev : next));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleNavigate = useCallback(
    (href: string) => {
      if (href === '#top') {
        if (lenisRef.current && !reducedMotion) {
          lenisRef.current.scrollTo(0, { duration: 1.0 });
        } else {
          window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
        }
        return;
      }

      const target = document.querySelector<HTMLElement>(href);
      if (!target) return;

      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(target, { offset: -64, duration: 1.0 });
      } else {
        const top = target.getBoundingClientRect().top + window.scrollY - 64;
        window.scrollTo({ top, behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [reducedMotion]
  );

  return (
    <div className="relative min-h-screen bg-[#0A0A0A] text-[#F5F5F3]">
      {/* Accessible keyboard skip link */}
      <a
        href="#work"
        onClick={(e) => {
          e.preventDefault();
          handleNavigate('#work');
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[90] focus:bg-[#F5F5F3] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#0A0A0A]"
      >
        Skip to selected work
      </a>

      {/* Subtle analog film grain overlay */}
      <div aria-hidden="true" className="film-grain" />

      {/* Monochrome falling snow, scroll-wind parallax & click-to-crack frost bursts */}
      <WinterAtmosphere active={snowActive && !reducedMotion} />

      {/* Desktop-only custom cursor */}
      <CustomCursor reducedMotion={reducedMotion} />

      {/* Fixed 3-zone header receiving shrinking hero wordmark on scroll */}
      <Header
        heroScrollProgress={heroScrollProgress}
        onNavigate={handleNavigate}
        onOpenInquiry={() => {
          setInitialBrief('');
          setInquiryOpen(true);
        }}
      />

      <main id="main-content">
        <HeroSection
          heroScrollProgress={heroScrollProgress}
          reducedMotion={reducedMotion}
          onNavigate={handleNavigate}
          onOpenInquiry={() => {
            setInitialBrief('');
            setInquiryOpen(true);
          }}
          onSubmitQuickDraft={(draft) => {
            setInitialBrief(draft);
            setInquiryOpen(true);
          }}
        />

        <WorkSection
          reducedMotion={reducedMotion}
          onSelectProject={(project) => setSelectedProject(project)}
        />

        <AboutSection reducedMotion={reducedMotion} />

        <ServicesSection />

        <ContactSection
          reducedMotion={reducedMotion}
          snowActive={snowActive}
          onToggleSnow={() => setSnowActive((prev) => !prev)}
          onOpenInquiry={() => {
            setInitialBrief('');
            setInquiryOpen(true);
          }}
          onNavigate={handleNavigate}
        />
      </main>

      <Suspense fallback={null}>
        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onSelectProject={(project) => setSelectedProject(project)}
        />
        <InquiryModal
          open={inquiryOpen}
          initialMessage={initialBrief}
          onClose={() => setInquiryOpen(false)}
        />
      </Suspense>
    </div>
  );
}
