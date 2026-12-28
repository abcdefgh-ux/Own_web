import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_CONTENT } from '../content/portfolio';
import { LiquidGlassCard } from './LiquidGlassCard';

interface ServicesSectionProps {
  reducedMotion?: boolean;
}

export function ServicesSection({ reducedMotion = false }: ServicesSectionProps) {
  const items = PORTFOLIO_CONTENT.services.items;

  return (
    <section
      id="services"
      className="relative py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="balance-text font-display text-3xl font-black tracking-[-0.04em] text-[#F4F9FD] sm:text-5xl">
              {PORTFOLIO_CONTENT.services.heading}
            </h2>
            <p className="mt-2 max-w-xl text-[14px] leading-[1.6] text-[#BAE6FD]/80 sm:text-[15px]">
              {PORTFOLIO_CONTENT.services.subheading}
            </p>
          </div>
          <span className="text-[12px] font-semibold tracking-[0.04em] text-[#BAE6FD]/70 tabular-nums">
            {PORTFOLIO_CONTENT.services.badgeLabel}
          </span>
        </div>

        {/* Balanced 5-card grid: 3 across top row, 2 wider cards across bottom row */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
          {items.map((service, idx) => (
            <div
              key={service.id}
              className={idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}
            >
              <LiquidGlassCard
                reducedMotion={reducedMotion}
                className="flex h-full min-h-[205px] flex-col rounded-[28px] p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs font-bold tabular-nums text-[#7DD3FC]/85">
                    {service.index}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#BAE6FD]/45 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-6 flex flex-1 flex-col">
                  <h3 className="font-display text-xl font-bold tracking-[-0.025em] text-[#F4F9FD] sm:text-[1.35rem]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.58] text-[#E0F2FE]/72">
                    {service.shortDesc}
                  </p>
                  <p className="mt-auto pt-5 text-[11.5px] font-medium text-[#7DD3FC]/80">
                    {service.tools.join(' · ')}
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
