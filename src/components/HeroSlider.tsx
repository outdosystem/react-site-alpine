import { useEffect, useState, useCallback } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/siteConfig';
import { MediaFrame } from './MediaFrame';
import type { PageId } from '../utils/navigation';

interface HeroSliderProps {
  onNavigate: (page: PageId) => void;
}

const SLIDE_INTERVAL_MS = 6500;

export function HeroSlider({ onNavigate }: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(goToNext, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, goToNext]);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="AlpineEldSolutions Featured Fleet Solutions"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="relative w-full min-h-[600px] lg:h-[82vh] lg:min-h-[660px] lg:max-h-[820px] bg-[#071D35] overflow-hidden"
    >
      {/* Pre-mounted Slide Backgrounds with Smooth Compositor Crossfade */}
      {HERO_SLIDES.map((slide, idx) => {
        const isActive = idx === activeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isActive ? 'opacity-100 scale-100 z-0' : 'opacity-0 scale-105 pointer-events-none z-0'
            }`}
          >
            <MediaFrame
              src={slide.image}
              alt={slide.imageAlt}
              loading="eager"
              className="w-full h-full"
              imgClassName="w-full h-full object-cover object-center"
              fallbackTitle={slide.headline}
            />
            {/* Measured dark navy gradient scrim for crisp WCAG AA+ typography */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#071D35]/92 via-[#071D35]/65 to-[#071D35]/20"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#071D35]/80 via-transparent to-[#071D35]/20"
            />
          </div>
        );
      })}

      {/* Architectural Red Accent Hairline at Left Edge */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute left-0 top-0 bottom-0 w-1 bg-[#C92D35] z-20"
      />

      {/* Foreground Slide Content */}
      <div className="relative z-10 h-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col justify-between pt-16 pb-10 lg:pt-24 lg:pb-12">
        <div className="max-w-2xl my-auto">
          <div key={currentSlide.id} className="space-y-6 animate-fade-slide-up">
            <div className="flex items-center gap-3 text-sm font-medium text-slate-200 tracking-[0.04em]">
              <span className="font-mono text-[#C92D35] font-semibold tabular-nums">
                {currentSlide.indexLabel}
              </span>
              <span className="w-8 h-[1px] bg-white/40" aria-hidden="true" />
              <span>{currentSlide.kicker}</span>
            </div>

            <h1 className="font-display text-white font-bold tracking-[-0.025em] leading-[1.06] text-[clamp(2.35rem,4.6vw,4.15rem)]">
              {currentSlide.headline}
            </h1>

            <p className="text-base sm:text-lg lg:text-[19px] leading-relaxed text-slate-200 max-w-xl tracking-[0.01em]">
              {currentSlide.description}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onNavigate(currentSlide.targetPage)}
                className="inline-flex items-center gap-3 px-7 py-4 bg-[#C92D35] hover:bg-[#A82128] text-white text-sm sm:text-[15px] font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>{currentSlide.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-5 py-4 text-white/90 hover:text-white border border-white/30 hover:border-white/70 text-sm sm:text-[15px] font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Talk To Our Team</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Slider Controls Bar */}
        <div className="pt-10 mt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          {/* Pagination Dots & Slide Labels */}
          <div className="flex items-center gap-5 sm:gap-8" role="tablist" aria-label="Choose a hero slide">
            {HERO_SLIDES.map((slide, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Go to slide ${idx + 1}: ${slide.headline}`}
                  onClick={() => setActiveIndex(idx)}
                  className="group flex items-center gap-3 py-2 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <span
                    className={`block h-[3px] transition-all duration-300 ${
                      isSelected ? 'w-10 bg-[#C92D35]' : 'w-5 bg-white/35 group-hover:bg-white/65'
                    }`}
                  />
                  <span
                    className={`font-mono text-xs tabular-nums transition-colors ${
                      isSelected ? 'text-white font-semibold' : 'text-slate-400 group-hover:text-slate-200'
                    }`}
                  >
                    {slide.indexLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Slide Counter & Arrow Buttons */}
          <div className="flex items-center gap-4 self-end sm:self-auto">
            <span className="font-mono text-xs text-slate-300 tabular-nums tracking-wider">
              {String(activeIndex + 1).padStart(2, '0')} / {String(HERO_SLIDES.length).padStart(2, '0')}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goToPrev}
                aria-label="Previous slide"
                className="w-11 h-11 inline-flex items-center justify-center border border-white/25 hover:border-white hover:bg-white/10 text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goToNext}
                aria-label="Next slide"
                className="w-11 h-11 inline-flex items-center justify-center border border-white/25 hover:border-white hover:bg-white/10 text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
