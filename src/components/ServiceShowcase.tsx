import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CORE_SERVICES } from '../data/siteConfig';
import { MediaFrame } from './MediaFrame';
import { Reveal } from './Reveal';
import type { PageId } from '../utils/navigation';

interface ServiceShowcaseProps {
  onNavigate: (page: PageId, options?: { serviceId?: string | null; sectionHash?: string | null }) => void;
}

export function ServiceShowcase({ onNavigate }: ServiceShowcaseProps) {
  const [activeId, setActiveId] = useState<string>(CORE_SERVICES[0].id);

  return (
    <section aria-labelledby="home-services-heading" className="bg-[#071D35] text-white py-20 lg:py-28">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Asymmetric Editorial Section Header */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end pb-12 lg:pb-14 border-b border-white/12">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-mono text-xs tracking-[0.08em] text-[#C92D35] font-semibold">
              Our Services · Fleet Ecosystem
            </p>
            <h2
              id="home-services-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-[-0.02em] leading-[1.1] text-white"
            >
              Connected Fleet Solutions Built for Every Mile
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row sm:items-end lg:items-start xl:items-end justify-between gap-4">
            <p className="text-sm sm:text-[15px] leading-relaxed text-slate-300 max-w-md">
              Explore our complete trucking technology portfolio—select any panel to preview how each solution keeps
              your drivers compliant and operations moving.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#C92D35] whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </Reveal>

        {/* Desktop Expanding Horizontal Gallery Showcase */}
        <div
          className="hidden lg:flex gap-2.5 h-[520px] mt-10"
          role="list"
          aria-label="AlpineEldSolutions horizontal service showcase"
        >
          {CORE_SERVICES.map((service) => {
            const isActive = service.id === activeId;
            return (
              <div
                key={service.id}
                role="listitem"
                onMouseEnter={() => setActiveId(service.id)}
                className={`relative overflow-hidden transition-[flex-grow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] border border-white/12 ${
                  isActive ? 'flex-[3.4]' : 'flex-[0.85] hover:flex-[1.05]'
                }`}
              >
                <div className="absolute inset-0">
                  <MediaFrame
                    src={service.image}
                    alt={service.imageAlt}
                    loading="eager"
                    className="w-full h-full"
                    imgClassName={`w-full h-full object-cover transition-transform duration-700 ${
                      isActive ? 'scale-100' : 'scale-110 brightness-75'
                    }`}
                    fallbackTitle={service.title}
                  />
                </div>

                {/* Contrast Scrim */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-300 ${
                    isActive
                      ? 'bg-gradient-to-t from-[#071D35]/95 via-[#071D35]/60 to-[#071D35]/20'
                      : 'bg-[#071D35]/72 hover:bg-[#071D35]/55'
                  }`}
                />

                {/* Red Top Accent Line on Active Panel */}
                <div
                  aria-hidden="true"
                  className={`absolute top-0 left-0 right-0 h-[3px] bg-[#C92D35] transition-opacity duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />

                {!isActive ? (
                  <button
                    type="button"
                    onClick={() => setActiveId(service.id)}
                    aria-label={`Preview ${service.title}`}
                    className="relative z-10 w-full h-full p-5 flex flex-col justify-between items-start text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-white"
                  >
                    <span className="font-mono text-xs text-slate-300 tabular-nums font-medium">
                      {service.number}
                    </span>

                    <div className="space-y-2">
                      <span className="block w-5 h-[2px] bg-[#C92D35]" aria-hidden="true" />
                      <span className="block font-display text-base font-semibold text-white leading-snug">
                        {service.shortTitle}
                      </span>
                    </div>
                  </button>
                ) : (
                  <div className="relative z-10 w-full h-full p-8 flex flex-col justify-between">
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-xs text-[#C92D35] font-semibold tracking-wider tabular-nums">
                        {service.number} · {service.operationalFocus}
                      </span>
                    </div>

                    <div className="max-w-lg space-y-4">
                      <h3 className="font-display text-2xl xl:text-[28px] font-bold tracking-[-0.015em] text-white leading-tight">
                        {service.title}
                      </h3>
                      <p className="text-[15px] leading-relaxed text-slate-200">
                        {service.shortSummary}
                      </p>

                      <div className="pt-2 flex items-center gap-6">
                        <button
                          type="button"
                          onClick={() => onNavigate('services', { sectionHash: service.id })}
                          className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-[#C92D35] hover:bg-[#A82128] text-white text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                          <span>Explore Solution</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          onClick={() => onNavigate('contact', { serviceId: service.id })}
                          className="text-sm font-medium text-slate-200 hover:text-white underline underline-offset-4 decoration-white/40 hover:decoration-white transition-colors whitespace-nowrap cursor-pointer"
                        >
                          Request Pricing
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Tablet & Mobile Horizontal Swipe / Selectable Showcase */}
        <div className="lg:hidden mt-10 space-y-5">
          <div className="flex overflow-x-auto gap-2 pb-2 -mx-1 px-1" role="tablist" aria-label="Select a fleet service">
            {CORE_SERVICES.map((service) => {
              const isSelected = service.id === activeId;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(service.id)}
                  className={`px-4 py-2.5 text-xs font-semibold whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#C92D35] border-[#C92D35] text-white'
                      : 'bg-white/5 border-white/15 text-slate-200 hover:bg-white/10'
                  }`}
                >
                  {service.number}. {service.shortTitle}
                </button>
              );
            })}
          </div>

          {CORE_SERVICES.filter((s) => s.id === activeId).map((activeService) => (
            <div key={activeService.id} className="border border-white/15 bg-[#0F2B4C]">
              <div className="relative h-64 sm:h-80">
                <MediaFrame
                  src={activeService.image}
                  alt={activeService.imageAlt}
                  className="w-full h-full"
                  fallbackTitle={activeService.title}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#071D35] via-[#071D35]/30 to-transparent"
                />
              </div>
              <div className="p-6 sm:p-8 space-y-4">
                <p className="font-mono text-xs text-[#C92D35] font-semibold">
                  {activeService.number} · {activeService.operationalFocus}
                </p>
                <h3 className="font-display text-2xl font-bold text-white">{activeService.title}</h3>
                <p className="text-sm sm:text-base leading-relaxed text-slate-200">
                  {activeService.shortSummary}
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('services', { sectionHash: activeService.id })}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#C92D35] hover:bg-[#A82128] text-white text-sm font-semibold transition-colors"
                  >
                    <span>Explore Solution</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact', { serviceId: activeService.id })}
                    className="text-sm font-medium text-slate-200 hover:text-white underline underline-offset-4"
                  >
                    Request Pricing
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
