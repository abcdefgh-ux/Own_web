import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_CONTENT } from '../content/portfolio';
import { LiquidGlassCard } from './LiquidGlassCard';

interface ServicesSectionProps {
  reducedMotion?: boolean;
}

export function ServicesSection({ reducedMotion = false }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="relative py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex items-center justify-between gap-4">
          <h2 className="font-display text-3xl font-black tracking-[-0.04em] text-white sm:text-5xl">
            Focus
          </h2>
          <span className="liquid-glass-pill inline-flex items-center rounded-full px-4 py-1.5 text-[11px] font-semibold tracking-[0.04em] text-white/70">
            06 Disciplines
          </span>
        </div>

        {/* Focused grid of 6 liquid-glass capability droplets */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {PORTFOLIO_CONTENT.services.items.map((service) => (
            <div key={service.id}>
              <LiquidGlassCard
                reducedMotion={reducedMotion}
                className="flex h-full min-h-[175px] flex-col justify-between rounded-[28px] p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs font-bold tabular-nums text-white/45">
                    {service.index}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-white/35 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-8">
                  <h3 className="font-display text-xl font-bold tracking-[-0.025em] text-white sm:text-[1.35rem]">
                    {service.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-[13px] leading-[1.55] text-white/58">
                    {service.shortDesc}
                  </p>
                </div>
              </LiquidGlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
