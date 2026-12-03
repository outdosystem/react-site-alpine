import { useState } from 'react';
import { ShieldCheck, Radio, Gauge, Headphones, Cpu, ArrowRight } from 'lucide-react';
import { WHY_CHOOSE_PILLARS } from '../data/siteConfig';
import { MediaFrame } from './MediaFrame';
import { Reveal } from './Reveal';
import type { PageId } from '../utils/navigation';

interface WhyChooseSectionProps {
  onNavigate: (page: PageId) => void;
}

const PILLAR_ICONS = [ShieldCheck, Radio, Gauge, Headphones, Cpu];

export function WhyChooseSection({ onNavigate }: WhyChooseSectionProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activePillar = WHY_CHOOSE_PILLARS[selectedIndex];

  return (
    <section aria-labelledby="why-choose-heading" className="bg-[#F4F6F8] py-20 lg:py-28">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal className="max-w-3xl space-y-4 mb-12 lg:mb-16">
          <p className="font-mono text-xs tracking-[0.08em] text-[#C92D35] font-semibold">
            Why Choose AlpineEldSolutions
          </p>
          <h2
            id="why-choose-heading"
            className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-[-0.02em] leading-[1.1] text-[#071D35]"
          >
            Technology That Keeps Your Business Moving
          </h2>
          <p className="text-base text-[#52647A] leading-relaxed max-w-2xl">
            Every feature we deliver is shaped around commercial fleet uptime—combining dependable hardware, live
            visibility, and human technical expertise.
          </p>
        </Reveal>

        {/* Split-Screen Interactive Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: 5 Interactive Pillars */}
          <div className="lg:col-span-6 flex flex-col divide-y divide-[#071D35]/12 border-y border-[#071D35]/12">
            {WHY_CHOOSE_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              const isSelected = idx === selectedIndex;

              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  aria-pressed={isSelected}
                  className={`group w-full text-left py-6 px-5 sm:px-6 transition-colors duration-200 flex items-start gap-5 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#C92D35] ${
                    isSelected ? 'bg-white' : 'bg-transparent hover:bg-white/60'
                  }`}
                >
                  <div
                    className={`w-11 h-11 shrink-0 inline-flex items-center justify-center transition-colors duration-200 ${
                      isSelected
                        ? 'bg-[#C92D35] text-white'
                        : 'bg-[#071D35]/6 text-[#071D35] group-hover:bg-[#071D35] group-hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>

                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="font-display text-lg sm:text-[19px] font-bold text-[#071D35] tracking-[-0.01em]">
                        {pillar.title}
                      </h3>
                      <span
                        className={`font-mono text-xs tabular-nums transition-colors ${
                          isSelected ? 'text-[#C92D35] font-semibold' : 'text-[#52647A]'
                        }`}
                      >
                        {pillar.index}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-[#52647A]">{pillar.summary}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Supporting Full-Height Editorial Visual & Detail Frame */}
          <div className="lg:col-span-6 flex flex-col bg-[#071D35] text-white overflow-hidden">
            <div className="relative h-72 sm:h-80 lg:h-[58%] min-h-[280px]">
              <MediaFrame
                key={activePillar.id}
                src={activePillar.image}
                alt={activePillar.imageAlt}
                className="w-full h-full"
                imgClassName="w-full h-full object-cover"
                fallbackTitle={activePillar.title}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#071D35] via-[#071D35]/20 to-transparent"
              />
              <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-slate-300 tracking-wider">
                    {activePillar.highlightLabel}
                  </p>
                  <p className="font-display text-lg font-semibold text-white">
                    {activePillar.highlightValue}
                  </p>
                </div>
                <span className="font-mono text-2xl font-bold text-[#C92D35] tabular-nums">
                  {activePillar.index}
                </span>
              </div>
            </div>

            <div className="flex-1 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6 border-t border-white/10">
              <div className="space-y-3">
                <h3 className="font-display text-2xl font-bold text-white tracking-[-0.01em]">
                  {activePillar.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-slate-300">
                  {activePillar.detail}
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2.5 text-sm font-semibold text-white hover:text-[#C92D35] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <span>Learn How We Partner With Fleets</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
