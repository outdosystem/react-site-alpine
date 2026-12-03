import { Mail, MapPin, Phone, MessageCircle, ArrowUpRight } from 'lucide-react';
import { BRAND_LOGO_PATH, CORE_SERVICES, SITE_CONFIG } from '../data/siteConfig';
import { buildRouteUrl, type PageId } from '../utils/navigation';

interface FooterProps {
  onNavigate: (page: PageId, options?: { serviceId?: string | null; sectionHash?: string | null }) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { contact } = SITE_CONFIG;

  const handleNav = (
    e: React.MouseEvent<HTMLAnchorElement>,
    page: PageId,
    options?: { serviceId?: string | null; sectionHash?: string | null }
  ) => {
    e.preventDefault();
    onNavigate(page, options);
  };

  return (
    <>
      <footer className="bg-[#071D35] text-white border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 pb-12 lg:pt-20 lg:pb-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10 pb-14 border-b border-white/12">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-6">
              <a
                href={buildRouteUrl('home')}
                onClick={(e) => handleNav(e, 'home')}
                className="inline-block bg-white px-4 py-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C92D35]"
                aria-label={`${SITE_CONFIG.brandName} — Return to Home`}
              >
                <img
                  src={BRAND_LOGO_PATH}
                  alt={SITE_CONFIG.brandName}
                  className="h-14 w-auto object-contain block"
                />
              </a>

              <p className="text-sm leading-relaxed text-slate-300 max-w-sm tracking-[0.01em]">
                Precision electronic logging, live GPS tracking, and operational fleet technology engineered to keep
                commercial trucking businesses compliant, connected, and growing mile after mile.
              </p>

              <p className="font-mono text-xs tracking-[0.22em] text-slate-300 pt-1">
                DRIVE <span className="text-[#C92D35]">•</span> TRACK <span className="text-[#C92D35]">•</span> GROW
              </p>
            </div>

            {/* Quick Navigation */}
            <div className="lg:col-span-2 space-y-5">
              <h2 className="font-display text-sm font-semibold tracking-[0.04em] text-white">
                Quick Navigation
              </h2>
              <ul className="space-y-3 text-sm text-slate-300">
                <li>
                  <a
                    href={buildRouteUrl('home')}
                    onClick={(e) => handleNav(e, 'home')}
                    className="hover:text-white transition-colors inline-flex items-center gap-1.5"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href={buildRouteUrl('about')}
                    onClick={(e) => handleNav(e, 'about')}
                    className="hover:text-white transition-colors inline-flex items-center gap-1.5"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href={buildRouteUrl('services')}
                    onClick={(e) => handleNav(e, 'services')}
                    className="hover:text-white transition-colors inline-flex items-center gap-1.5"
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href={buildRouteUrl('contact')}
                    onClick={(e) => handleNav(e, 'contact')}
                    className="hover:text-white transition-colors inline-flex items-center gap-1.5"
                  >
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            {/* Our Services */}
            <div className="lg:col-span-3 space-y-5">
              <h2 className="font-display text-sm font-semibold tracking-[0.04em] text-white">
                Our Services
              </h2>
              <ul className="space-y-3 text-sm text-slate-300">
                {CORE_SERVICES.map((service) => (
                  <li key={service.id}>
                    <a
                      href={buildRouteUrl('services', { sectionHash: service.id })}
                      onClick={(e) => handleNav(e, 'services', { sectionHash: service.id })}
                      className="hover:text-white transition-colors inline-flex items-center gap-1.5"
                    >
                      <span>{service.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info & Social Links */}
            <div className="lg:col-span-3 space-y-5">
              <h2 className="font-display text-sm font-semibold tracking-[0.04em] text-white">
                Contact Information
              </h2>

              <ul className="space-y-3.5 text-sm text-slate-300">
                <li className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#C92D35] mt-1 shrink-0" aria-hidden="true" />
                  <span>{contact.emailPlaceholder}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#C92D35] mt-1 shrink-0" aria-hidden="true" />
                  <span>{contact.phonePlaceholder}</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C92D35] mt-1 shrink-0" aria-hidden="true" />
                  <span>
                    {contact.addressLine1Placeholder}
                    <br />
                    {contact.addressLine2Placeholder}
                  </span>
                </li>
              </ul>

              <div className="pt-3">
                <p className="text-xs text-slate-400 mb-3">Connect with AlpineEldSolutions</p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  {contact.socialLinks.map((social) => (
                    <a
                      key={social.id}
                      href={buildRouteUrl('contact')}
                      onClick={(e) => handleNav(e, 'contact')}
                      aria-label={`${social.label} — Configure profile link on Contact page`}
                      className="text-xs font-medium text-slate-300 hover:text-white inline-flex items-center gap-1 transition-colors"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="w-3 h-3 text-[#C92D35]" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Copyright Row */}
          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
            <p>
              © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName}. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a
                href={buildRouteUrl('services')}
                onClick={(e) => handleNav(e, 'services')}
                className="hover:text-white transition-colors"
              >
                Fleet Solutions
              </a>
              <a
                href={buildRouteUrl('contact')}
                onClick={(e) => handleNav(e, 'contact')}
                className="hover:text-white transition-colors"
              >
                Request Consultation
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Conditional Floating WhatsApp Contact Button: activates automatically once a real WhatsApp number is configured */}
      {contact.whatsappNumber && (
        <a
          href={`https://wa.me/${contact.whatsappNumber.replace(/\D/g, '')}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with AlpineEldSolutions on WhatsApp"
          className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2.5 bg-[#071D35] hover:bg-[#C92D35] text-white px-4 py-3 shadow-lg border border-white/15 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#C92D35]"
        >
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
          <span className="text-sm font-semibold whitespace-nowrap">WhatsApp Support</span>
        </a>
      )}
    </>
  );
}
