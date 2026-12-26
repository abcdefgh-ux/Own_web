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
import { LiquidWaterCanvas } from './components/LiquidWaterCanvas';

gsap.registerPlugin(ScrollTrigger);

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
  const [waterActive, setWaterActive] = useState(true);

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
      touchMultiplier: 1.35,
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

  useEffect(() => {
    const anyModalOpen = Boolean(selectedProject) || inquiryOpen;
    if (anyModalOpen) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [selectedProject, inquiryOpen]);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const heroThreshold = Math.max(360, window.innerHeight * 0.6);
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
        lenisRef.current.scrollTo(target, { offset: -24, duration: 1.0 });
      } else {
        const top = target.getBoundingClientRect().top + window.scrollY - 24;
        window.scrollTo({ top, behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [reducedMotion]
  );

  return (
    <div className="relative min-h-screen bg-[#050506] text-[#F4F4F2]">
      <a
        href="#work"
        onClick={(e) => {
          e.preventDefault();
          handleNavigate('#work');
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[90] focus:rounded-full focus:bg-white focus:px-5 focus:py-2 focus:text-sm focus:font-bold focus:text-[#050506]"
      >
        Skip to selected work
      </a>

      {/* Subtle analog film grain */}
      <div aria-hidden="true" className="film-grain" />

      {/* Interactive liquid-water ripples, drifting caustics & mercury splash droplets */}
      <LiquidWaterCanvas active={waterActive && !reducedMotion} />

      {/* Desktop-only custom cursor */}
      <CustomCursor reducedMotion={reducedMotion} />

      {/* Floating iOS Liquid Glass navigation dock */}
      <Header
        heroScrollProgress={heroScrollProgress}
        onNavigate={handleNavigate}
        onOpenInquiry={() => setInquiryOpen(true)}
      />

      <main id="main-content" className="relative z-10">
        <HeroSection
          heroScrollProgress={heroScrollProgress}
          reducedMotion={reducedMotion}
          onNavigate={handleNavigate}
          onOpenInquiry={() => setInquiryOpen(true)}
        />

        <WorkSection
          reducedMotion={reducedMotion}
          onSelectProject={(project) => setSelectedProject(project)}
        />

        <AboutSection reducedMotion={reducedMotion} />

        <ServicesSection reducedMotion={reducedMotion} />

        <ContactSection
          reducedMotion={reducedMotion}
          waterActive={waterActive}
          onToggleWater={() => setWaterActive((prev) => !prev)}
          onOpenInquiry={() => setInquiryOpen(true)}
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
          onClose={() => setInquiryOpen(false)}
        />
      </Suspense>
    </div>
  );
}
