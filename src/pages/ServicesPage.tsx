import { useEffect } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { CORE_SERVICES, MEDIA_ASSETS } from '../data/siteConfig';
import { MediaFrame } from '../components/MediaFrame';
import { Reveal } from '../components/Reveal';
import type { PageId } from '../utils/navigation';

interface ServicesPageProps {
  sectionHash: string | null;
  onNavigate: (page: PageId, options?: { serviceId?: string | null; sectionHash?: string | null }) => void;
}

export function ServicesPage({ sectionHash, onNavigate }: ServicesPageProps) {
  useEffect(() => {
    if (!sectionHash) return;
    const el = document.getElementById(sectionHash);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [sectionHash]);

  const scrollToService = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-white">
      {/* Services Hero Section */}
      <section className="relative bg-[#071D35] text-white overflow-hidden">
        <div className="absolute inset-0">
          <MediaFrame
            src={MEDIA_ASSETS.heroLogisticsFleet}
            alt="Commercial trucks operating smoothly across a multi-lane logistics highway"
            loading="eager"
            className="w-full h-full"
            imgClassName="w-full h-full object-cover object-center opacity-35"
            fallbackTitle="AlpineEldSolutions Fleet Services"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#071D35] via-[#071D35]/90 to-[#071D35]/70"
          />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-20 pb-14 lg:pt-28 lg:pb-16">
          <div className="max-w-3xl space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-8 h-[2px] bg-[#C92D35]" aria-hidden="true" />
              <span className="font-mono text-xs tracking-[0.18em] text-slate-300">
                OUR FLEET SOLUTIONS
              </span>
            </div>

            <h1 className="font-display text-white font-bold tracking-[-0.025em] leading-[1.06] text-[clamp(2.35rem,4.6vw,4.15rem)]">
              Complete Solutions for a Smarter Fleet
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-slate-200 max-w-2xl">
              Every module in the AlpineEldSolutions platform works together—giving carriers reliable ELD compliance,
              live GPS tracking, automated IFTA accuracy, and proactive vehicle health under one operational roof.
            </p>
          </div>

          {/* Interactive Service Quick-Jump Bar */}
          <div className="mt-12 pt-6 border-t border-white/15">
            <div className="flex flex-wrap items-center gap-2.5" role="navigation" aria-label="Jump to service">
              {CORE_SERVICES.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => scrollToService(service.id)}
                  className="px-4 py-2.5 text-xs sm:text-[13px] font-medium text-slate-200 hover:text-white bg-white/8 hover:bg-[#C92D35] border border-white/15 hover:border-[#C92D35] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                >
                  <span className="font-mono text-slate-400 mr-1.5 tabular-nums">{service.number}</span>
                  {service.shortTitle}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Alternating Image-Left / Image-Right Services With Varied Backgrounds & Compositions */}
      <div>
        {CORE_SERVICES.map((service, index) => {
          const isImageLeft = index % 2 === 0;
          const surfaceVariant = index % 3; // 0 = white, 1 = light grey, 2 = deep navy
          const isDark = surfaceVariant === 2;
          const sectionBg =
            surfaceVariant === 0
              ? 'bg-white text-[#15283D]'
              : surfaceVariant === 1
                ? 'bg-[#F4F6F8] text-[#15283D]'
                : 'bg-[#071D35] text-white';

          const headingColor = isDark ? 'text-white' : 'text-[#071D35]';
          const bodyColor = isDark ? 'text-slate-300' : 'text-[#52647A]';
          const dividerColor = isDark ? 'border-white/12' : 'border-[#071D35]/12';

          // Alternate column widths & benefit compositions so sections feel deliberately crafted, never cloned
          const isWideMedia = index % 3 === 1;
          const mediaColSpan = isWideMedia ? 'lg:col-span-7' : 'lg:col-span-6';
          const textColSpan = isWideMedia ? 'lg:col-span-5' : 'lg:col-span-6';

          return (
            <section
              key={service.id}
              id={service.id}
              aria-labelledby={`service-heading-${service.id}`}
              className={`${sectionBg} py-20 lg:py-28 scroll-mt-20 border-b ${dividerColor}`}
            >
              <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                  {/* Image Column */}
                  <Reveal
                    className={`${mediaColSpan} ${isImageLeft ? 'lg:order-1' : 'lg:order-2'}`}
                  >
                    <div className="relative">
                      <div
                        className={`relative overflow-hidden border ${
                          isDark ? 'border-white/15' : 'border-[#071D35]/10'
                        } ${isWideMedia ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}
                      >
                        <MediaFrame
                          src={service.image}
                          alt={service.imageAlt}
                          className="w-full h-full"
                          imgClassName="w-full h-full object-cover"
                          fallbackTitle={service.title}
                        />
                      </div>

                      {/* Subtle Architectural Caption Bar — varied placement by index */}
                      <div
                        className={`flex items-center justify-between gap-4 px-5 py-3.5 text-xs ${
                          isDark
                            ? 'bg-[#0F2B4C] text-slate-200 border-x border-b border-white/12'
                            : 'bg-[#071D35] text-white'
                        }`}
                      >
                        <span className="font-mono tracking-[0.14em] text-[#C92D35] font-semibold tabular-nums">
                          SOLUTION {service.number}
                        </span>
                        <span className="text-slate-200 font-medium truncate">
                          {service.operationalFocus}
                        </span>
                      </div>
                    </div>
                  </Reveal>

                  {/* Content Column */}
                  <Reveal
                    delay={0.08}
                    className={`${textColSpan} ${isImageLeft ? 'lg:order-2' : 'lg:order-1'} space-y-6`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-xs font-mono tracking-[0.14em]">
                        <span className="text-[#C92D35] font-semibold tabular-nums">{service.number}</span>
                        <span aria-hidden="true" className={isDark ? 'text-white/30' : 'text-[#071D35]/25'}>
                          /
                        </span>
                        <span className={isDark ? 'text-slate-300' : 'text-[#52647A]'}>
                          {service.category}
                        </span>
                      </div>

                      <h2
                        id={`service-heading-${service.id}`}
                        className={`font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] leading-[1.12] ${headingColor}`}
                      >
                        {service.title}
                      </h2>
                    </div>

                    <div className={`space-y-4 text-[15px] sm:text-base leading-[1.78] ${bodyColor}`}>
                      <p>{service.fullDescription}</p>
                      <p>{service.secondaryCopy}</p>
                    </div>

                    {/* Key Benefits — varied layout rhythm (2x2 architectural grid vs structured vertical ledger) */}
                    <div className={`pt-5 border-t ${dividerColor}`}>
                      <h3
                        className={`font-mono text-xs tracking-[0.14em] font-semibold mb-4 ${
                          isDark ? 'text-slate-300' : 'text-[#071D35]'
                        }`}
                      >
                        KEY FLEET BENEFITS
                      </h3>

                      <ul
                        className={
                          index % 2 === 0
                            ? 'grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5'
                            : 'space-y-3'
                        }
                      >
                        {service.benefits.map((benefit) => (
                          <li key={benefit} className="flex items-start gap-3 text-sm leading-relaxed">
                            <span
                              className={`mt-0.5 w-5 h-5 shrink-0 inline-flex items-center justify-center ${
                                isDark ? 'bg-[#C92D35]/20 text-[#C92D35]' : 'bg-[#071D35] text-white'
                              }`}
                            >
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            </span>
                            <span className={isDark ? 'text-slate-200' : 'text-[#15283D]'}>
                              {benefit}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Service CTA */}
                    <div className="pt-3 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => onNavigate('contact', { serviceId: service.id })}
                        className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#C92D35] hover:bg-[#A82128] text-white text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C92D35]"
                      >
                        <span>Inquire About {service.shortTitle}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </Reveal>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Bottom Consultation Conversion Strip */}
      <section className="bg-[#F4F6F8] py-20 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal className="bg-[#071D35] text-white p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <p className="font-mono text-xs tracking-[0.16em] text-[#C92D35] font-semibold">
                TAILORED FLEET ROLLOUT
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-white">
                Need a Combined ELD, GPS &amp; Maintenance Package?
              </h2>
              <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
                Tell us your fleet size and operating regions—our team will configure a streamlined deployment plan built
                around your exact equipment and compliance goals.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#C92D35] hover:bg-[#A82128] text-white text-sm sm:text-[15px] font-semibold whitespace-nowrap transition-colors cursor-pointer"
              >
                <span>Request a Custom Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
