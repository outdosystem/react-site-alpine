import { ArrowRight } from 'lucide-react';
import { ABOUT_COMMITMENTS, MEDIA_ASSETS } from '../data/siteConfig';
import { MediaFrame } from '../components/MediaFrame';
import { Reveal } from '../components/Reveal';
import type { PageId } from '../utils/navigation';

interface AboutPageProps {
  onNavigate: (page: PageId, options?: { serviceId?: string | null; sectionHash?: string | null }) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-white">
      {/* Editorial Hero with Diagonal Architectural Bottom Edge */}
      <section className="relative bg-[#071D35] text-white pt-20 pb-28 lg:pt-28 lg:pb-36 clip-diagonal-bottom overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-18 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
            backgroundSize: '88px 88px',
          }}
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-6">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[2px] bg-[#C92D35]" aria-hidden="true" />
                <span className="font-mono text-xs tracking-[0.18em] text-slate-300">
                  ABOUT ALPINEELDSOLUTIONS
                </span>
              </div>

              <h1 className="font-display text-white font-bold tracking-[-0.025em] leading-[1.06] text-[clamp(2.35rem,4.6vw,4.15rem)]">
                Built Around Your Journey. Focused on Your Growth.
              </h1>
            </div>

            <div className="lg:col-span-4 lg:pb-2">
              <p className="text-base leading-relaxed text-slate-300 border-t border-white/15 pt-5">
                Dependable electronic logging and commercial fleet visibility engineered for the carriers, dispatchers,
                and drivers who keep supply chains moving every day.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Introduction — Wide Editorial Magazine Spread */}
      <section aria-labelledby="about-intro-heading" className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="font-mono text-xs tracking-[0.16em] text-[#C92D35] font-semibold">
                01. COMPANY INTRODUCTION
              </p>
              <h2
                id="about-intro-heading"
                className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] leading-[1.12] text-[#071D35]"
              >
                Practical Fleet Technology Shaped by Real Highway Demands
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-5 text-base leading-[1.8] text-[#15283D]">
              <p className="text-lg sm:text-xl font-medium text-[#071D35] leading-relaxed">
                Trucking companies operate on tight margins, strict federal regulations, and relentless delivery
                schedules—yet too many fleets are forced to fight clunky logging hardware and fragmented software.
              </p>
              <p className="text-[#52647A]">
                AlpineEldSolutions was established to give commercial carriers a sharper operational foundation. By
                bringing together FMCSA-compliant electronic logging, continuous GPS visibility, automated IFTA
                reporting, and live engine diagnostics under one disciplined platform, we remove daily friction from the
                cab and the dispatch desk alike.
              </p>
              <p className="text-[#52647A]">
                Whether you run a single tractor on regional lanes or coordinate a multi-state fleet across long-haul
                corridors, our goal remains straightforward: make compliance effortless, make operational data clear,
                and stand behind every mile with responsive human support.
              </p>
            </div>
          </Reveal>

          {/* Wide Editorial Panoramic Frame */}
          <Reveal delay={0.08} className="mt-14 lg:mt-16">
            <div className="relative aspect-[16/7] min-h-[260px] w-full border border-[#071D35]/10">
              <MediaFrame
                src={MEDIA_ASSETS.heroAlpineHighway}
                alt="Modern semi-truck cruising across a dramatic alpine interstate corridor at dawn"
                className="w-full h-full"
                imgClassName="w-full h-full object-cover object-center"
                fallbackTitle="AlpineEldSolutions Long-Haul Reliability"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#071D35]/75 to-transparent"
              />
              <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-center justify-between gap-4 text-white">
                <span className="font-mono text-xs tracking-[0.2em]">
                  DRIVE <span className="text-[#C92D35]">•</span> TRACK <span className="text-[#C92D35]">•</span> GROW
                </span>
                <span className="text-xs text-slate-200">
                  Engineered for Owner-Operators, Regional Carriers &amp; Enterprise Fleets
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Who We Are — Asymmetrical Light Grey Split */}
      <section aria-labelledby="who-we-are-heading" className="bg-[#F4F6F8] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6">
              <div className="aspect-[16/11] w-full border border-[#071D35]/10">
                <MediaFrame
                  src={MEDIA_ASSETS.heroLogisticsFleet}
                  alt="Coordinated commercial trucking fleet operating along an expressway at twilight"
                  className="w-full h-full"
                  fallbackTitle="Who We Are at AlpineEldSolutions"
                />
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6 space-y-6">
              <p className="font-mono text-xs tracking-[0.16em] text-[#C92D35] font-semibold">
                02. WHO WE ARE
              </p>
              <h2
                id="who-we-are-heading"
                className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] leading-[1.12] text-[#071D35]"
              >
                Fleet Technologists Who Understand the Road
              </h2>
              <p className="text-base leading-[1.8] text-[#52647A]">
                We are a dedicated team of telematics specialists, compliance advisors, and support engineers focused
                exclusively on commercial transportation. We listen closely to safety directors preparing for DOT audits,
                dispatchers coordinating tight drop windows, and drivers who need their ELD app to work cleanly without
                distraction.
              </p>
              <p className="text-base leading-[1.8] text-[#52647A]">
                Instead of selling rigid software packages and disappearing after hardware ships, we act as a long-term
                operational partner—guiding onboarding, monitoring system health, and scaling configurations as your
                fleet expands.
              </p>

              <div className="pt-4 grid grid-cols-2 gap-6 border-t border-[#071D35]/12">
                <div>
                  <p className="font-display text-lg font-bold text-[#071D35]">Direct Onboarding</p>
                  <p className="text-sm text-[#52647A] mt-1">
                    Structured setup for tractors, driver profiles, and back-office dispatch teams.
                  </p>
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-[#071D35]">Human Accountability</p>
                  <p className="text-sm text-[#52647A] mt-1">
                    Real technical support built around active trucking hours, never robotic scripts.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our Mission & Our Vision — High-Contrast Architectural Diptych */}
      <section aria-label="Our Mission and Our Vision" className="bg-white">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2">
          {/* Mission Panel — Crisp White */}
          <Reveal className="px-5 sm:px-10 lg:px-16 py-20 lg:py-28 bg-white border-b lg:border-b-0 lg:border-r border-[#071D35]/10 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs tracking-[0.16em] text-[#C92D35] font-semibold">
                  03. OUR MISSION
                </span>
                <span className="w-10 h-[2px] bg-[#071D35]" aria-hidden="true" />
              </div>
              <h2 className="font-display text-3xl sm:text-[36px] font-bold tracking-[-0.02em] leading-[1.12] text-[#071D35]">
                Simplify Compliance and Strengthen Everyday Fleet Performance
              </h2>
              <p className="text-base leading-[1.8] text-[#52647A]">
                Our mission is to equip trucking businesses of every size with dependable ELD compliance, transparent
                GPS visibility, and actionable maintenance insights—reducing administrative overhead so owners and
                drivers can focus on safe, profitable miles.
              </p>
            </div>
            <p className="font-mono text-xs text-[#52647A] tracking-[0.14em]">
              DEPENDABLE HARDWARE · INTUITIVE SOFTWARE · RESPONSIVE SUPPORT
            </p>
          </Reveal>

          {/* Vision Panel — Deep Navy */}
          <Reveal delay={0.08} className="px-5 sm:px-10 lg:px-16 py-20 lg:py-28 bg-[#071D35] text-white flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs tracking-[0.16em] text-[#C92D35] font-semibold">
                  04. OUR VISION
                </span>
                <span className="w-10 h-[2px] bg-[#C92D35]" aria-hidden="true" />
              </div>
              <h2 className="font-display text-3xl sm:text-[36px] font-bold tracking-[-0.02em] leading-[1.12] text-white">
                Set the Benchmark for Connected, Driver-Friendly Fleet Intelligence
              </h2>
              <p className="text-base leading-[1.8] text-slate-300">
                We envision a transportation industry where every carrier—independent or enterprise—operates with
                real-time clarity, zero preventable compliance disruptions, and technology that earns the trust of the
                drivers behind the wheel.
              </p>
            </div>
            <p className="font-mono text-xs text-slate-400 tracking-[0.14em]">
              CONNECTED CORRIDORS · SAFER HIGHWAYS · SUSTAINABLE CARRIER GROWTH
            </p>
          </Reveal>
        </div>
      </section>

      {/* Our Commitment — Diagonal Architectural Top Divider into Structured Ledger */}
      <section
        aria-labelledby="our-commitment-heading"
        className="bg-[#F4F6F8] pt-24 pb-20 lg:pt-32 lg:pb-28 clip-diagonal-top -mt-12 lg:-mt-16"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Sticky Editorial Anchor */}
            <Reveal className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
              <p className="font-mono text-xs tracking-[0.16em] text-[#C92D35] font-semibold">
                05. OUR COMMITMENT
              </p>
              <h2
                id="our-commitment-heading"
                className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] leading-[1.12] text-[#071D35]"
              >
                Standards We Uphold on Every Account
              </h2>
              <p className="text-base leading-relaxed text-[#52647A]">
                Choosing a fleet technology partner affects every truck in your yard. Here is the operational standard
                we commit to from day one.
              </p>

              <div className="pt-2 aspect-[4/3] w-full border border-[#071D35]/10">
                <MediaFrame
                  src={MEDIA_ASSETS.serviceDiagnostics}
                  alt="Commercial fleet specialist running precision vehicle diagnostics in a modern service bay"
                  className="w-full h-full"
                  fallbackTitle="Our Commitment to Fleet Reliability"
                />
              </div>
            </Reveal>

            {/* Right Commitment Ledger */}
            <div className="lg:col-span-7 divide-y divide-[#071D35]/14 border-y border-[#071D35]/14">
              {ABOUT_COMMITMENTS.map((item, idx) => (
                <Reveal key={item.number} delay={idx * 0.06} className="py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6">
                  <div className="sm:col-span-2">
                    <span className="font-mono text-2xl font-bold text-[#C92D35] tabular-nums">
                      {item.number}
                    </span>
                  </div>
                  <div className="sm:col-span-10 space-y-2.5">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#071D35] tracking-[-0.01em]">
                      {item.title}
                    </h3>
                    <p className="text-[15px] sm:text-base leading-relaxed text-[#52647A]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Closing About CTA Strip */}
          <Reveal className="mt-16 lg:mt-20 bg-[#071D35] text-white p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-2.5 max-w-2xl">
              <p className="font-mono text-xs tracking-[0.16em] text-[#C92D35] font-semibold">
                READY WHEN YOUR FLEET IS
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.015em] text-white">
                See how AlpineEldSolutions fits your current operation.
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-white/30 hover:border-white text-white text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer"
              >
                <span>Explore Services</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#C92D35] hover:bg-[#A82128] text-white text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer"
              >
                <span>Speak With Our Team</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
