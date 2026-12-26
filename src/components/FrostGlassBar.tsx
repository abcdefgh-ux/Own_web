import { useState, type FormEvent } from 'react';
import { ArrowRight } from 'lucide-react';

interface FrostGlassBarProps {
  onSubmitDraft: (draft: string) => void;
}

/**
 * Monochrome frosted-ice interactive prompt bar inspired by cracked winter glass
 * with a miniature animated ice fisherman, rippling ice hole, lantern, and tent.
 */
export function FrostGlassBar({ onSubmitDraft }: FrostGlassBarProps) {
  const [draft, setDraft] = useState('');
  const [cracked, setCracked] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setCracked(true);
    window.setTimeout(() => setCracked(false), 900);
    onSubmitDraft(draft.trim());
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`group frost-shimmer-track relative flex w-full items-center gap-3 overflow-hidden border border-[#F5F5F3]/34 border-t-[#F5F5F3]/52 bg-[#16181A]/78 px-4 py-2.5 backdrop-blur-sm transition-[border-color,background-color] duration-300 hover:border-[#F5F5F3]/62 hover:bg-[#1B1E21]/86 sm:px-5 sm:py-3 ${
        cracked ? 'frost-crack-active border-[#F5F5F3]/80' : ''
      }`}
    >
      {/* Subtle diagonal frost glare sweep */}
      <div
        aria-hidden="true"
        className="frost-shimmer-bar pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/[0.11] to-transparent"
      />

      {/* Delicate crystalline frost cracks & corner dendrites */}
      <svg
        viewBox="0 0 600 64"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        {/* Top-left frost corner fern */}
        <path
          d="M0,0 L22,16 M10,7 L16,1 M14,11 L4,18 M0,22 L16,24"
          stroke="rgba(245,245,243,0.48)"
          strokeWidth="1"
          fill="none"
          className="anim-frost-glint"
        />
        {/* Top-right frost web */}
        <path
          d="M600,0 L558,26 M582,11 L592,30 M572,18 L548,15 M600,20 L574,34 M556,0 L538,18"
          stroke="rgba(245,245,243,0.46)"
          strokeWidth="0.95"
          fill="none"
          className="anim-frost-glint"
        />
        {/* Animated hairline ice cracks drawing on hover/submit */}
        <path
          d="M112,0 L118,16 L114,29 L124,48 L122,64"
          stroke="rgba(245,245,243,0.58)"
          strokeWidth="1"
          fill="none"
          className="frost-crack-path"
        />
        <path
          d="M0,42 L28,46 L44,41 L66,50"
          stroke="rgba(245,245,243,0.48)"
          strokeWidth="0.9"
          fill="none"
          className="frost-crack-path"
        />
        <path
          d="M448,0 L438,20 L424,34 L406,64"
          stroke="rgba(245,245,243,0.52)"
          strokeWidth="0.95"
          fill="none"
          className="frost-crack-path"
        />
      </svg>

      {/* Interactive quick brief input */}
      <label htmlFor="frost-quick-brief" className="sr-only">
        Quick project brief
      </label>
      <input
        id="frost-quick-brief"
        type="text"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        placeholder="Have a growth goal? Type a quick note..."
        className="relative z-10 min-w-0 flex-1 bg-transparent text-[13px] font-medium text-[#F5F5F3] placeholder:text-[#A3A3A0] focus:outline-none sm:text-[14px]"
      />

      {/* Miniature animated monochrome pixel-style ice fisherman camp */}
      <div
        aria-hidden="true"
        className="relative z-10 hidden h-10 w-[108px] shrink-0 sm:block"
      >
        <svg
          viewBox="0 0 112 42"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
        >
          {/* Ice hole + expanding concentric ripples */}
          <ellipse cx="16" cy="30" rx="10" ry="5" fill="#101214" stroke="#E5E5E0" strokeWidth="1.2" />
          <ellipse cx="16" cy="30" rx="6" ry="2.8" fill="none" stroke="#FFFFFF" strokeWidth="0.8" className="anim-ripple" />
          <ellipse cx="16" cy="30" rx="5.5" ry="2.4" fill="none" stroke="#CFCFCB" strokeWidth="0.7" className="anim-ripple anim-ripple-delay" />
          <circle cx="16" cy="30" r="1.4" fill="#FFFFFF" />

          {/* Tiny stool + fisherman silhouette (pixel-crisp rects) */}
          <rect x="33" y="25" width="9" height="3" fill="#4A4A48" />
          <rect x="34" y="28" width="2" height="6" fill="#2A2A28" />
          <rect x="39" y="28" width="2" height="6" fill="#2A2A28" />
          {/* Boots & legs */}
          <rect x="30" y="28" width="5" height="5" fill="#1F1F1D" />
          <rect x="28" y="31" width="5" height="2.5" fill="#767672" />
          {/* Coat torso */}
          <rect x="32" y="16" width="9" height="10" rx="1" fill="#A8A8A4" />
          <rect x="33" y="17" width="4" height="7" fill="#D8D8D4" />
          {/* Head & winter beanie */}
          <rect x="33" y="9" width="7" height="7" rx="1" fill="#E5E5E0" />
          <rect x="32" y="7" width="9" height="4" rx="1" fill="#2F2F2D" />
          <rect x="34" y="5" width="4" height="2" fill="#F5F5F3" />

          {/* Bobbing fishing rod + line */}
          <g className="anim-rod">
            <line x1="33" y1="20" x2="17" y2="12" stroke="#F5F5F3" strokeWidth="1.4" strokeLinecap="round" />
            <line x1="17" y1="12" x2="16" y2="29" stroke="#C8C8C4" strokeWidth="0.7" strokeDasharray="1.5 1.5" />
          </g>

          {/* Soft monochrome lantern halo */}
          <circle cx="51" cy="26" r="8" fill="rgba(245,245,243,0.16)" className="anim-lantern" />
          <rect x="49" y="23" width="4" height="6" rx="0.8" fill="#FFFFFF" stroke="#262624" strokeWidth="0.8" />
          <line x1="51" y1="20" x2="51" y2="23" stroke="#A3A3A0" strokeWidth="0.8" />

          {/* Tiny frosted dome tent */}
          <path
            d="M59 33 L68 14 L80 14 L89 33 Z"
            fill="#E8E8E4"
            stroke="#52524F"
            strokeWidth="0.9"
          />
          <path d="M68 14 L74 33 L80 14 Z" fill="#C4C4BF" />
          <path d="M71.5 33 L74 23 L76.5 33 Z" fill="#181818" />
          {/* Tiny camp firewood stack */}
          <rect x="94" y="28" width="12" height="2.4" fill="#9A9A96" />
          <rect x="95" y="25.5" width="10" height="2.4" fill="#BDBDB8" />
          <rect x="96" y="23" width="8" height="2.4" fill="#D9D9D5" />

          {/* Rising steam wisps above tent */}
          <circle cx="74" cy="11" r="1.4" fill="#F5F5F3" className="anim-steam" />
          <circle cx="77" cy="9" r="1.1" fill="#E5E5E0" className="anim-steam anim-steam-delay" />
        </svg>
      </div>

      <button
        type="submit"
        aria-label="Open inquiry brief"
        data-cursor="SEND"
        className="relative z-10 inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#F5F5F3]/35 bg-[#F5F5F3] text-[#0A0A0A] transition-transform duration-200 hover:scale-105"
      >
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </form>
  );
}
