import { useEffect, useState } from 'react';
import { clampVal } from '../utils/awwwardsMath';

interface ChapterRailProps {
  onNavigate: (href: string) => void;
}

const CHAPTERS = [
  { id: 'top', label: 'Intro', num: '01' },
  { id: 'work', label: 'Work', num: '02' },
  { id: 'about', label: 'About', num: '03' },
  { id: 'services', label: 'Services', num: '04' },
  { id: 'contact', label: 'Contact', num: '05' },
];

export function ChapterRail({ onNavigate }: ChapterRailProps) {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState('top');
  const [inverted, setInverted] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const scrollMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const nextProgress = clampVal(window.scrollY / scrollMax, 0, 1);
      setProgress(nextProgress);

      const midY = window.innerHeight * 0.45;
      let current = 'top';
      for (const ch of CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= midY) {
          current = ch.id;
        }
      }
      setActiveId(current);

      const contactEl = document.getElementById('contact');
      if (contactEl) {
        setInverted(contactEl.getBoundingClientRect().top <= window.innerHeight * 0.5);
      }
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

  const lineTrack = inverted ? 'bg-[#0A0A0A]/15' : 'bg-[#F5F5F3]/18';
  const lineFill = inverted ? 'bg-[#0A0A0A]' : 'bg-[#F5F5F3]';
  const textColor = inverted ? 'text-[#0A0A0A]' : 'text-[#F5F5F3]';
  const mutedColor = inverted ? 'text-[#0A0A0A]/45' : 'text-[#F5F5F3]/45';

  return (
    <aside
      aria-label="Section progress navigation"
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-4 xl:flex"
    >
      <span className={`font-display text-[10px] font-bold tabular-nums transition-colors duration-300 ${textColor}`}>
        {String(Math.round(progress * 100)).padStart(2, '0')}
      </span>

      <div className={`relative h-32 w-px ${lineTrack} transition-colors duration-300`}>
        <div
          className={`absolute inset-x-0 top-0 h-full origin-top ${lineFill} transition-colors duration-300 will-change-transform`}
          style={{ transform: `scaleY(${progress.toFixed(4)})` }}
        />
      </div>

      <div className="flex flex-col items-center gap-2.5">
        {CHAPTERS.map((ch) => {
          const isActive = ch.id === activeId;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => onNavigate(`#${ch.id}`)}
              aria-label={`Jump to ${ch.label}`}
              data-cursor={ch.num}
              className="group flex h-4 w-4 items-center justify-center"
            >
              <span
                className={`block transition-all duration-200 ${
                  isActive
                    ? `h-2 w-2 rounded-full ${lineFill}`
                    : `h-1 w-1 rounded-full ${inverted ? 'bg-[#0A0A0A]/30 group-hover:bg-[#0A0A0A]' : 'bg-[#F5F5F3]/30 group-hover:bg-[#F5F5F3]'}`
                }`}
              />
            </button>
          );
        })}
      </div>

      <span className={`text-[9px] font-semibold tracking-[0.14em] uppercase [writing-mode:vertical-rl] transition-colors duration-300 ${mutedColor}`}>
        {CHAPTERS.find((c) => c.id === activeId)?.label ?? 'Intro'}
      </span>
    </aside>
  );
}
