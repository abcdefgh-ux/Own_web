import { useState } from 'react';

interface SnowLedgeProps {
  variant?: 'snowman' | 'minimal' | 'inverted';
  className?: string;
}

export function SnowLedge({ variant = 'minimal', className = '' }: SnowLedgeProps) {
  const [hopping, setHopping] = useState(false);

  const triggerHop = () => {
    setHopping(false);
    // Allow CSS animation restart on repeated taps
    window.requestAnimationFrame(() => setHopping(true));
  };

  if (variant === 'inverted') {
    // Organic monochrome snowdrift capping the dark-to-white Contact border
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none relative w-full overflow-hidden leading-none ${className}`}
      >
        <svg
          viewBox="0 0 1440 36"
          preserveAspectRatio="none"
          className="block h-6 w-full sm:h-8"
        >
          <path
            d="M0,36 L0,22 C110,10 220,26 360,16 C510,5 620,24 780,14 C940,4 1080,25 1230,13 C1320,6 1390,14 1440,18 L1440,36 Z"
            fill="#F5F5F3"
          />
          <path
            d="M0,22 C110,10 220,26 360,16 C510,5 620,24 780,14 C940,4 1080,25 1230,13 C1320,6 1390,14 1440,18"
            fill="none"
            stroke="rgba(255,255,255,0.65)"
            strokeWidth="1.2"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`pointer-events-none relative w-full leading-none select-none ${className}`}
    >
      {/* Waving monochrome snowman perched on left side of snowdrift */}
      {variant === 'snowman' && (
        <button
          type="button"
          onClick={triggerHop}
          onAnimationEnd={() => setHopping(false)}
          aria-label="Wave at the snowman"
          data-cursor="HI"
          className={`pointer-events-auto absolute bottom-[6px] right-[7%] z-20 h-[62px] w-[48px] origin-bottom focus-visible:outline-offset-2 sm:right-[10%] lg:right-[8%] ${
            hopping ? 'anim-snowman-hop' : 'anim-snowman-idle'
          }`}
        >
          <svg
            viewBox="0 0 52 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
          >
            {/* Twig arms */}
            <g className="anim-wave-left">
              <path
                d="M18 30 L8 22 M11 24 L9 18 M12 25 L6 26"
                stroke="#B8B8B4"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </g>
            <g className="anim-wave-right">
              <path
                d="M34 30 L44 21 M41 23 L43 17 M40 24 L46 25"
                stroke="#B8B8B4"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </g>

            {/* Bottom snowball */}
            <ellipse cx="26" cy="49" rx="14" ry="12.5" fill="#ECECE9" />
            <ellipse cx="29" cy="52" rx="10" ry="8" fill="#DEDEDB" opacity="0.55" />

            {/* Middle torso */}
            <ellipse cx="26" cy="31" rx="10.2" ry="9.4" fill="#F2F2EF" />
            <ellipse cx="28.5" cy="33" rx="6.5" ry="6" fill="#E2E2DE" opacity="0.5" />

            {/* Charcoal buttons */}
            <circle cx="26" cy="29" r="1.4" fill="#171717" />
            <circle cx="26" cy="34" r="1.4" fill="#171717" />
            <circle cx="26" cy="45" r="1.5" fill="#171717" />

            {/* Head */}
            <circle cx="26" cy="15.5" r="7.4" fill="#F7F7F5" />
            {/* Minimal monochrome scarf */}
            <path
              d="M19.5 21.5 C23 23.2 29 23.2 32.5 21.5"
              stroke="#2A2A28"
              strokeWidth="3.6"
              strokeLinecap="round"
            />
            <g className="anim-scarf">
              <path
                d="M29.5 22 L33.5 29.5 L29.5 31 L27 23"
                fill="#3E3E3B"
                stroke="#141414"
                strokeWidth="0.6"
              />
            </g>

            {/* Eyes & nose (strictly monochrome charcoal/graphite) */}
            <circle cx="23.4" cy="14" r="1.05" fill="#0F0F0F" />
            <circle cx="28.6" cy="14" r="1.05" fill="#0F0F0F" />
            <path d="M26 15.8 L30.2 17 L26 17.6 Z" fill="#5C5C58" />

            {/* Tiny tilted monochrome top hat */}
            <g transform="rotate(-7 26 9)">
              <rect x="19" y="7.5" width="14" height="2" rx="0.8" fill="#1A1A1A" />
              <rect x="21.2" y="1.5" width="9.6" height="6.5" rx="0.8" fill="#232323" />
              <rect x="21.2" y="5.8" width="9.6" height="1.4" fill="#D4D4D0" opacity="0.65" />
            </g>
          </svg>
        </button>
      )}

      {/* Organic stippled snowdrift bank draped across ledge */}
      <svg
        viewBox="0 0 1440 28"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="block h-5 w-full overflow-visible sm:h-6"
      >
        <defs>
          <linearGradient id="snow-cap-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F5F5F3" />
            <stop offset="72%" stopColor="#E4E4E0" />
            <stop offset="100%" stopColor="#C9C9C4" />
          </linearGradient>
        </defs>
        <path
          d="M0,28 L0,18 C65,8 145,7 225,15 C315,24 415,18 510,13 C635,6 765,16 895,12 C1025,8 1140,18 1245,10 C1325,4 1390,12 1440,16 L1440,28 Z"
          fill="url(#snow-cap-grad)"
        />
        <path
          d="M0,21 C80,15 170,15 245,20 C360,26 485,20 620,17 C775,14 910,21 1045,18 C1175,14 1300,14 1440,20"
          fill="none"
          stroke="rgba(255,255,255,0.75)"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
