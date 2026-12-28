interface VelocityMarqueeProps {
  items: string[];
  direction?: 'left' | 'right';
  variant?: 'default' | 'compact' | 'dual';
  inverted?: boolean;
  reducedMotion?: boolean;
}

/**
 * Pure CSS GPU-composited marquee ribbon for buttery 60fps scrolling with zero rAF overhead.
 */
export function VelocityMarquee({
  items,
  direction = 'left',
  variant = 'default',
  inverted = false,
  reducedMotion = false,
}: VelocityMarqueeProps) {
  const solidColor = inverted ? 'text-[#04152D]' : 'text-[#F4F9FD]';
  const strokeClass = inverted ? 'text-stroke-ink' : 'text-stroke-paper';

  const renderRow = (rowItems: string[], dir: 'left' | 'right', rowKey: string, outlineFirst = false) => {
    const repeated = [...rowItems, ...rowItems, ...rowItems, ...rowItems];
    const animClass = reducedMotion
      ? ''
      : dir === 'left'
        ? 'marquee-track-left'
        : 'marquee-track-right';

    return (
      <div
        key={rowKey}
        className={`flex w-max items-center ${animClass} will-change-transform`}
      >
        {repeated.map((item, idx) => {
          const isOutlined = outlineFirst ? idx % 2 === 0 : idx % 2 === 1;
          return (
            <span
              key={`${rowKey}-${item}-${idx}`}
              className={`inline-flex items-center whitespace-nowrap font-display font-black uppercase tracking-[-0.03em] ${
                variant === 'compact'
                  ? 'px-5 text-sm'
                  : 'px-6 text-[clamp(1.6rem,3.8vw,3.3rem)] sm:px-9'
              }`}
            >
              <span className={isOutlined ? strokeClass : solidColor}>{item}</span>
              <span
                aria-hidden="true"
                className={`ml-6 h-2 w-2 rounded-full sm:ml-9 ${
                  inverted ? 'bg-[#0E5CAD]/45' : 'bg-[#7DD3FC]/70'
                }`}
              />
            </span>
          );
        })}
      </div>
    );
  };

  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden border-y ${
        inverted
          ? 'border-[#0E5CAD]/15 bg-white/50'
          : 'border-[#BAE6FD]/18 bg-[#04152D]/28'
      } ${variant === 'compact' ? 'py-3' : 'py-5 sm:py-6'}`}
    >
      <div className="flex flex-col gap-2">
        {renderRow(items, direction, 'row-1', false)}
        {variant === 'dual' &&
          renderRow([...items].reverse(), direction === 'left' ? 'right' : 'left', 'row-2', true)}
      </div>
    </div>
  );
}
