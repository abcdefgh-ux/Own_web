import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { PORTFOLIO_CONTENT } from '../content/portfolio';

export function ServicesSection() {
  const [activeId, setActiveId] = useState<string>(PORTFOLIO_CONTENT.services.items[0].id);

  return (
    <section
      id="services"
      className="relative border-b border-[#F5F5F3]/14 bg-[#0D0D0D] py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 border-b border-[#F5F5F3]/16 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[12px] font-semibold tracking-[0.06em] text-[#A3A3A0]">
              {PORTFOLIO_CONTENT.services.eyebrow}
            </p>
            <h2 className="balance-text mt-3 font-display text-3xl font-extrabold leading-[1.03] tracking-[-0.035em] text-[#F5F5F3] sm:text-4xl lg:text-[3.1rem]">
              {PORTFOLIO_CONTENT.services.heading}
            </h2>
          </div>

          <p className="max-w-[38ch] text-[14px] leading-[1.6] text-[#A3A3A0] lg:text-right">
            {PORTFOLIO_CONTENT.services.subheading}
          </p>
        </div>

        {/* Large interactive editorial list */}
        <ul className="divide-y divide-[#F5F5F3]/14 border-b border-[#F5F5F3]/14">
          {PORTFOLIO_CONTENT.services.items.map((service) => {
            const isOpen = activeId === service.id;
            const panelId = `service-panel-${service.id}`;

            return (
              <li
                key={service.id}
                className="group transition-colors duration-200"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setActiveId(isOpen ? '' : service.id)}
                  data-cursor={isOpen ? 'CLOSE' : 'OPEN'}
                  className="flex w-full items-center justify-between gap-6 py-7 text-left transition-colors duration-200 sm:py-9 lg:py-10"
                >
                  <div className="flex min-w-0 items-baseline gap-5 sm:gap-10">
                    <span className="font-display text-sm font-bold text-[#7A7A76] tabular-nums shrink-0">
                      {service.index}
                    </span>
                    <span
                      className={`font-display text-[clamp(1.45rem,3.6vw,3.15rem)] font-extrabold leading-[1.05] tracking-[-0.03em] transition-all duration-300 ${
                        isOpen
                          ? 'text-[#F5F5F3] translate-x-1 sm:translate-x-2'
                          : 'text-[#B4B4B0] group-hover:text-[#F5F5F3] group-hover:translate-x-1'
                      }`}
                    >
                      {service.title}
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center border transition-colors duration-200 ${
                      isOpen
                        ? 'border-[#F5F5F3] bg-[#F5F5F3] text-[#0A0A0A]'
                        : 'border-[#F5F5F3]/25 text-[#F5F5F3] group-hover:border-[#F5F5F3]'
                    }`}
                  >
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>

                {/* Animated reveal wrapper using CSS grid-template-rows for smooth height without JS jitter */}
                <div
                  id={panelId}
                  role="region"
                  aria-label={service.title}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="grid grid-cols-1 gap-8 pb-9 pl-0 sm:pl-[4.25rem] lg:grid-cols-12 lg:gap-10 lg:pb-12">
                      <div className="space-y-4 lg:col-span-5">
                        <p className="text-[15px] leading-[1.68] text-[#D4D4D0]">
                          {service.shortDesc}
                        </p>
                        <p className="text-[13px] font-medium text-[#A3A3A0]">
                          {service.benchmark}
                        </p>
                      </div>

                      <div className="lg:col-span-4">
                        <h3 className="text-[12px] font-semibold tracking-[0.05em] text-[#8E8E8A]">
                          Deliverables
                        </h3>
                        <ul className="mt-3 space-y-2.5 text-[14px] leading-[1.55] text-[#D4D4D0]">
                          {service.deliverables.map((line) => (
                            <li key={line} className="flex gap-3">
                              <span aria-hidden="true" className="text-[#7A7A76]">
                                —
                              </span>
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="lg:col-span-3">
                        <h3 className="text-[12px] font-semibold tracking-[0.05em] text-[#8E8E8A]">
                          Primary Stack
                        </h3>
                        <p className="mt-3 text-[14px] leading-[1.7] text-[#C8C8C4]">
                          {service.tools.join(' · ')}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
