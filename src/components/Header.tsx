import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_LOGO_PATH, SITE_CONFIG } from '../data/siteConfig';
import { buildRouteUrl, type PageId } from '../utils/navigation';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId, options?: { serviceId?: string | null; sectionHash?: string | null }) => void;
}

const NAV_ITEMS: Array<{ id: PageId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact Us' },
];

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentPage]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, page: PageId) => {
    e.preventDefault();
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 bg-white/95 backdrop-blur-md transition-shadow duration-200 ${
        scrolled
          ? 'border-b border-[#071D35]/12 shadow-[0_8px_24px_-16px_rgba(7,29,53,0.18)]'
          : 'border-b border-[#071D35]/8'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-[76px] lg:h-[86px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Logo (unaltered proportions) */}
        <a
          href={buildRouteUrl('home')}
          onClick={(e) => handleLinkClick(e, 'home')}
          className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C92D35]"
          aria-label={`${SITE_CONFIG.brandName} — Return to Home`}
        >
          <img
            src={BRAND_LOGO_PATH}
            alt={SITE_CONFIG.brandName}
            className="h-14 sm:h-[60px] lg:h-[68px] w-auto object-contain block"
          />
        </a>

        {/* Zone 2: Center Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-9">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={buildRouteUrl(item.id)}
                onClick={(e) => handleLinkClick(e, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-[15px] font-medium tracking-[-0.01em] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C92D35] ${
                  isActive ? 'text-[#071D35] font-semibold' : 'text-[#52647A] hover:text-[#071D35]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#C92D35] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={buildRouteUrl('contact')}
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 bg-[#C92D35] hover:bg-[#A82128] text-white text-sm font-semibold tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#071D35]"
          >
            Get a Quote
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#071D35] border border-[#071D35]/15 hover:bg-[#F4F6F8] transition-colors focus-visible:outline-2 focus-visible:outline-[#C92D35]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden bg-white border-t border-[#071D35]/10 px-5 sm:px-8 py-6 shadow-lg"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#071D35]/8">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={buildRouteUrl(item.id)}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-3.5 text-base font-medium flex items-center justify-between transition-colors ${
                    isActive ? 'text-[#C92D35] font-semibold' : 'text-[#071D35] hover:text-[#C92D35]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="w-4 h-[2px] bg-[#C92D35]" aria-hidden="true" />}
                </a>
              );
            })}
          </nav>

          <div className="pt-5 mt-2 border-t border-[#071D35]/10">
            <a
              href={buildRouteUrl('contact')}
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="w-full inline-flex items-center justify-center px-6 py-3.5 bg-[#C92D35] hover:bg-[#A82128] text-white text-sm font-semibold transition-colors"
            >
              Get a Quote
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
