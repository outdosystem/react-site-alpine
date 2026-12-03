import { ArrowRight } from 'lucide-react';
import { HeroSlider } from '../components/HeroSlider';
import { ServiceShowcase } from '../components/ServiceShowcase';
import { WhyChooseSection } from '../components/WhyChooseSection';
import { MediaFrame } from '../components/MediaFrame';
import { Reveal } from '../components/Reveal';
import { MEDIA_ASSETS, OPERATIONAL_CALLOUTS } from '../data/siteConfig';
import type { PageId } from '../utils/navigation';

interface HomePageProps {
  onNavigate: (page: PageId, options?: { serviceId?: string | null; sectionHash?: string | null }) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div>
      {/* Section 1: Full-Width Cinematic 3-Slide Hero Slider */}
      <HeroSlider onNavigate={onNavigate} />

      {/* Section 2: Asymmetrical Two-Column Introduction with Overlapping Operational Highlights */}
      <section aria-labelledby="home-intro-heading" className="bg-white py-20 lg:py-28 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column (5 cols): Editorial Narrative */}
            <Reveal className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[2px] bg-[#C92D35]" aria-hidden="true" />
                <span className="font-mono text-xs tracking-[0.08em] text-[#C92D35] font-semibold">
                  AlpineEldSolutions
                </span>
              </div>

              <h2
                id="home-intro-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.02em] leading-[1.1] text-[#071D35]"
              >
                Moving Transportation Forward With Smarter Solutions
              </h2>

              <div className="space-y-4 text-[15px] sm:text-base leading-[1.75] text-[#52647A]">
                <p>
                  Modern freight operations demand more than basic logbooks. Carriers need unified fleet technology
                  that simplifies regulatory compliance, exposes real-time vehicle health, and keeps dispatchers and
                  drivers synchronized across every corridor.
                </p>
                <p>
                  At AlpineEldSolutions, we deliver purpose-built electronic logging, GPS visibility, and operational
                  intelligence engineered around real commercial trucking workflows—helping owner-operators and growing
                  fleets cut downtime, protect safety scores, and run with complete confidence.
                </p>
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#071D35] hover:bg-[#0F2B4C] text-white text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C92D35]"
                >
                  <span>About AlpineEldSolutions</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <span className="font-mono text-xs tracking-[0.18em] text-[#52647A]">
                  DRIVE <span className="text-[#C92D35]">•</span> TRACK <span className="text-[#C92D35]">•</span> GROW
                </span>
              </div>
            </Reveal>

            {/* Right Column (7 cols): Large Architectural Truck Visual + Overlapping Operational Callout Strip */}
            <Reveal delay={0.1} className="lg:col-span-7 relative">
              <div className="relative lg:pl-8 pb-12 sm:pb-16">
                {/* Large Truck Visual */}
                <div className="relative aspect-[4/3] w-full border border-[#071D35]/10">
                  <MediaFrame
                    src={MEDIA_ASSETS.introTruckEditorial}
                    alt="Pristine dark navy commercial semi-truck tractor parked at a modern concrete freight terminal"
                    className="w-full h-full"
                    imgClassName="w-full h-full object-cover"
                    fallbackTitle="AlpineEldSolutions Fleet Operations"
                  />
                </div>

                {/* Overlapping Architectural Operational Callouts */}
                <div className="relative sm:absolute sm:bottom-0 sm:left-0 sm:right-8 bg-[#071D35] text-white grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/12 shadow-[0_24px_48px_-20px_rgba(7,29,53,0.45)]">
                  {OPERATIONAL_CALLOUTS.map((item, idx) => (
                    <div key={item.label} className="p-5 sm:p-6 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-white tabular-nums">
                          {item.value}
                        </span>
                        {idx === 0 && (
                          <span className="w-2 h-2 bg-[#C92D35]" aria-hidden="true" />
                        )}
                      </div>
                      <p className="text-xs font-semibold text-slate-200 tracking-[0.02em]">
                        {item.label}
                      </p>
                      <p className="text-xs leading-relaxed text-slate-400">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 3: Creative Horizontal Image-Panel Service Showcase */}
      <ServiceShowcase onNavigate={onNavigate} />

      {/* Section 4: Creative Split-Screen Why Choose AlpineEldSolutions */}
      <WhyChooseSection onNavigate={onNavigate} />

      {/* Section 5: Full-Width Dark Navy CTA with Twilight Highway Truck Visual */}
      <section
        aria-labelledby="home-cta-heading"
        className="relative bg-[#071D35] text-white overflow-hidden"
      >
        <div className="absolute inset-0">
          <MediaFrame
            src={MEDIA_ASSETS.ctaNightHighway}
            alt="Commercial semi-truck traveling along an open mountain highway under a deep navy twilight sky"
            className="w-full h-full"
            imgClassName="w-full h-full object-cover object-center"
            fallbackTitle="Ready to Move Your Fleet Forward"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#071D35] via-[#071D35]/88 to-[#071D35]/45"
          />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-24 lg:py-32">
          <Reveal className="max-w-2xl space-y-6">
            <p className="font-mono text-xs tracking-[0.08em] text-[#C92D35] font-semibold">
              Partner With AlpineEldSolutions
            </p>
            <h2
              id="home-cta-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[48px] font-bold tracking-[-0.02em] leading-[1.08] text-white"
            >
              Ready to Take Your Fleet Operations Further?
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-slate-200 max-w-xl">
              Let&apos;s find the right solutions to help your transportation business move forward.
            </p>
            <div className="pt-3 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#C92D35] hover:bg-[#A82128] text-white text-sm sm:text-[15px] font-semibold whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Talk To Our Team</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-2 px-6 py-4 border border-white/30 hover:border-white text-white text-sm sm:text-[15px] font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Compare All Solutions</span>
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
