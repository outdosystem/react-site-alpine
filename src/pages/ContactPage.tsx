import { useEffect, useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  AlertCircle,
  Navigation,
} from 'lucide-react';
import { CORE_SERVICES, SITE_CONFIG } from '../data/siteConfig';
import {
  validateContactForm,
  generateInquiryReference,
  type ContactFormData,
  type ContactFormErrors,
} from '../utils/contactValidation';
import { Reveal } from '../components/Reveal';

interface ContactPageProps {
  preselectedServiceId: string | null;
}

interface SubmittedReceipt {
  referenceId: string;
  submittedAt: string;
  data: ContactFormData;
  serviceTitle: string;
}

const EMPTY_FORM: ContactFormData = {
  fullName: '',
  email: '',
  phone: '',
  companyName: '',
  service: '',
  message: '',
};

export function ContactPage({ preselectedServiceId }: ContactPageProps) {
  const [formData, setFormData] = useState<ContactFormData>({
    ...EMPTY_FORM,
    service: preselectedServiceId || '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [receipt, setReceipt] = useState<SubmittedReceipt | null>(null);

  useEffect(() => {
    if (preselectedServiceId) {
      setFormData((prev) => ({ ...prev, service: preselectedServiceId }));
      setErrors((prev) => ({ ...prev, service: undefined }));
      setReceipt(null);
    }
  }, [preselectedServiceId]);

  const handleFieldChange = (field: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = validateContactForm(formData);

    if (!result.isValid) {
      setErrors(result.errors);
      return;
    }

    const now = Date.now();
    const matchedService = CORE_SERVICES.find((s) => s.id === formData.service);
    const serviceTitle =
      matchedService?.title ||
      (formData.service === 'full-fleet-suite' ? 'Complete Fleet Technology Suite' : formData.service);

    setErrors({});
    setReceipt({
      referenceId: generateInquiryReference(formData.companyName, now),
      submittedAt: new Date(now).toLocaleString('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      data: { ...formData },
      serviceTitle,
    });
  };

  const handleReset = () => {
    setReceipt(null);
    setFormData({ ...EMPTY_FORM });
    setErrors({});
  };

  const { contact } = SITE_CONFIG;

  return (
    <div className="bg-white">
      {/* Contact Hero */}
      <section className="bg-[#071D35] text-white py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[2px] bg-[#C92D35]" aria-hidden="true" />
                <span className="font-mono text-xs tracking-[0.08em] text-slate-300">
                  Contact AlpineEldSolutions
                </span>
              </div>

              <h1 className="font-display text-white font-bold tracking-[-0.025em] leading-[1.06] text-[clamp(2.35rem,4.6vw,4.15rem)]">
                Let&apos;s Move Your Business Forward
              </h1>
            </div>

            <div className="lg:col-span-4">
              <p className="text-base leading-relaxed text-slate-300 border-t border-white/15 pt-5">
                Share your fleet size, timeline, and technology priorities. Our team responds with clear options and
                tailored rollout guidance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Contact Form & Editable Business Contact Directory */}
      <section aria-labelledby="contact-workspace-heading" className="py-16 lg:py-24 bg-[#F4F6F8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <h2 id="contact-workspace-heading" className="sr-only">
            Submit an inquiry or view business contact details
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left 7 Columns: Validated Inquiry Form */}
            <div className="lg:col-span-7 bg-white border border-[#071D35]/10 p-6 sm:p-10 lg:p-12">
              {receipt ? (
                <div role="status" aria-live="polite" className="space-y-8 py-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#071D35] text-white inline-flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-6 h-6 text-[#C92D35]" aria-hidden="true" />
                    </div>
                    <div className="space-y-1.5">
                      <p className="font-mono text-xs tracking-[0.14em] text-[#C92D35] font-semibold">
                        INQUIRY RECEIVED · REF {receipt.referenceId}
                      </p>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#071D35]">
                        Thank you, {receipt.data.fullName}.
                      </h3>
                      <p className="text-sm sm:text-base text-[#52647A]">
                        Your fleet consultation request for <strong className="text-[#071D35]">{receipt.data.companyName}</strong> has been logged. Our solutions team will follow up at{' '}
                        <strong className="text-[#071D35]">{receipt.data.email}</strong>.
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 pt-6 border-t border-[#071D35]/12 text-sm">
                    <div>
                      <dt className="font-mono text-xs text-[#52647A]">REFERENCE ID</dt>
                      <dd className="font-mono font-semibold text-[#071D35] mt-1 tabular-nums">
                        {receipt.referenceId}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs text-[#52647A]">SUBMITTED</dt>
                      <dd className="font-medium text-[#071D35] mt-1">{receipt.submittedAt}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs text-[#52647A]">SELECTED SERVICE</dt>
                      <dd className="font-semibold text-[#071D35] mt-1">{receipt.serviceTitle}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs text-[#52647A]">CONTACT PHONE</dt>
                      <dd className="font-medium text-[#071D35] mt-1 tabular-nums">{receipt.data.phone}</dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="font-mono text-xs text-[#52647A]">MESSAGE OVERVIEW</dt>
                      <dd className="text-[#52647A] mt-1 leading-relaxed">{receipt.data.message}</dd>
                    </div>
                  </dl>

                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#071D35] hover:bg-[#0F2B4C] text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <span>Submit Another Inquiry</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="space-y-2 pb-4 border-b border-[#071D35]/10">
                    <h3 className="font-display text-2xl sm:text-[26px] font-bold text-[#071D35] tracking-[-0.015em]">
                      Request a Fleet Quote or Consultation
                    </h3>
                    <p className="text-sm text-[#52647A]">
                      Complete the inquiry details below and a fleet specialist will prepare recommendations tailored to
                      your operation.
                    </p>
                  </div>

                  {Object.keys(errors).length > 0 && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 p-4 bg-[#C92D35]/8 border border-[#C92D35]/30 text-sm text-[#071D35]"
                    >
                      <AlertCircle className="w-5 h-5 text-[#C92D35] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Please review and complete the highlighted required fields below.</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div className="space-y-2">
                      <label htmlFor="contact-fullName" className="block text-sm font-semibold text-[#071D35]">
                        Full Name <span className="text-[#C92D35]">*</span>
                      </label>
                      <input
                        id="contact-fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        required
                        value={formData.fullName}
                        onChange={(e) => handleFieldChange('fullName', e.target.value)}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                        placeholder="e.g., Jordan Patel"
                        className={`w-full px-4 py-3 text-sm bg-white text-[#15283D] border transition-colors focus:outline-none focus:border-[#071D35] ${
                          errors.fullName ? 'border-[#C92D35]' : 'border-[#071D35]/20'
                        }`}
                      />
                      {errors.fullName && (
                        <p id="error-fullName" className="text-xs font-medium text-[#C92D35]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* Email Address */}
                    <div className="space-y-2">
                      <label htmlFor="contact-email" className="block text-sm font-semibold text-[#071D35]">
                        Email Address <span className="text-[#C92D35]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={formData.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'error-email' : undefined}
                        placeholder="name@carriercompany.com"
                        className={`w-full px-4 py-3 text-sm bg-white text-[#15283D] border transition-colors focus:outline-none focus:border-[#071D35] ${
                          errors.email ? 'border-[#C92D35]' : 'border-[#071D35]/20'
                        }`}
                      />
                      {errors.email && (
                        <p id="error-email" className="text-xs font-medium text-[#C92D35]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div className="space-y-2">
                      <label htmlFor="contact-phone" className="block text-sm font-semibold text-[#071D35]">
                        Phone Number <span className="text-[#C92D35]">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'error-phone' : undefined}
                        placeholder="+1 (555) 000-0000"
                        className={`w-full px-4 py-3 text-sm bg-white text-[#15283D] border transition-colors focus:outline-none focus:border-[#071D35] ${
                          errors.phone ? 'border-[#C92D35]' : 'border-[#071D35]/20'
                        }`}
                      />
                      {errors.phone && (
                        <p id="error-phone" className="text-xs font-medium text-[#C92D35]">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* Company Name */}
                    <div className="space-y-2">
                      <label htmlFor="contact-companyName" className="block text-sm font-semibold text-[#071D35]">
                        Company Name <span className="text-[#C92D35]">*</span>
                      </label>
                      <input
                        id="contact-companyName"
                        name="companyName"
                        type="text"
                        autoComplete="organization"
                        required
                        value={formData.companyName}
                        onChange={(e) => handleFieldChange('companyName', e.target.value)}
                        aria-invalid={Boolean(errors.companyName)}
                        aria-describedby={errors.companyName ? 'error-companyName' : undefined}
                        placeholder="Your trucking or logistics company"
                        className={`w-full px-4 py-3 text-sm bg-white text-[#15283D] border transition-colors focus:outline-none focus:border-[#071D35] ${
                          errors.companyName ? 'border-[#C92D35]' : 'border-[#071D35]/20'
                        }`}
                      />
                      {errors.companyName && (
                        <p id="error-companyName" className="text-xs font-medium text-[#C92D35]">
                          {errors.companyName}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Select Service */}
                  <div className="space-y-2">
                    <label htmlFor="contact-service" className="block text-sm font-semibold text-[#071D35]">
                      Select Service <span className="text-[#C92D35]">*</span>
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      required
                      value={formData.service}
                      onChange={(e) => handleFieldChange('service', e.target.value)}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'error-service' : undefined}
                      className={`w-full px-4 py-3 text-sm bg-white text-[#15283D] border transition-colors focus:outline-none focus:border-[#071D35] ${
                        errors.service ? 'border-[#C92D35]' : 'border-[#071D35]/20'
                      }`}
                    >
                      <option value="">Choose a fleet solution...</option>
                      {CORE_SERVICES.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.title}
                        </option>
                      ))}
                      <option value="full-fleet-suite">Complete Fleet Technology Suite (Multiple Services)</option>
                    </select>
                    {errors.service && (
                      <p id="error-service" className="text-xs font-medium text-[#C92D35]">
                        {errors.service}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label htmlFor="contact-message" className="block text-sm font-semibold text-[#071D35]">
                      Message <span className="text-[#C92D35]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'error-message' : undefined}
                      placeholder="Tell us about your fleet size, truck types, current ELD setup, or goals..."
                      className={`w-full px-4 py-3 text-sm bg-white text-[#15283D] border transition-colors focus:outline-none focus:border-[#071D35] resize-y ${
                        errors.message ? 'border-[#C92D35]' : 'border-[#071D35]/20'
                      }`}
                    />
                    {errors.message && (
                      <p id="error-message" className="text-xs font-medium text-[#C92D35]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#C92D35] hover:bg-[#A82128] text-white text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#071D35]"
                    >
                      <span>Submit Inquiry</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <p className="text-xs text-[#52647A]">
                      All inquiries receive a direct response from our solutions specialists.
                    </p>
                  </div>
                </form>
              )}
            </div>

            {/* Right 5 Columns: Direct Contact Directory (Editable Placeholders) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#071D35] text-white p-8 sm:p-10 space-y-8">
                <div className="space-y-2 border-b border-white/12 pb-6">
                  <p className="font-mono text-xs tracking-[0.08em] text-[#C92D35] font-semibold">
                    Direct Channels
                  </p>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Business Contact Information
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-300">
                    Editable business contact placeholders below are ready to be updated with your official office
                    credentials prior to launch.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-white/8 inline-flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 text-[#C92D35]" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-xs text-slate-400">BUSINESS EMAIL</p>
                      <p className="text-sm sm:text-base font-medium text-white mt-1">
                        {contact.emailPlaceholder}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-white/8 inline-flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4 text-[#C92D35]" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-xs text-slate-400">PHONE NUMBER</p>
                      <p className="text-sm sm:text-base font-medium text-white mt-1 tabular-nums">
                        {contact.phonePlaceholder}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-white/8 inline-flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-[#C92D35]" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-xs text-slate-400">OFFICE ADDRESS</p>
                      <p className="text-sm sm:text-base font-medium text-white mt-1">
                        {contact.addressLine1Placeholder}
                        <br />
                        {contact.addressLine2Placeholder}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-white/8 inline-flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4 text-[#C92D35]" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-xs text-slate-400">SUPPORT AVAILABILITY</p>
                      <p className="text-sm text-slate-200 mt-1">{contact.hoursPlaceholder}</p>
                    </div>
                  </div>
                </div>

                {/* Social Media Links */}
                <div className="pt-6 border-t border-white/12 space-y-3">
                  <p className="font-mono text-xs text-slate-400">SOCIAL MEDIA CHANNELS</p>
                  <div className="grid grid-cols-2 gap-3">
                    {contact.socialLinks.map((social) => (
                      <a
                        key={social.id}
                        href={social.href}
                        onClick={(e) => {
                          if (social.isPlaceholder) {
                            e.preventDefault();
                          }
                        }}
                        className="flex items-center justify-between px-4 py-2.5 bg-white/6 hover:bg-white/12 border border-white/10 text-xs font-medium text-slate-200 transition-colors"
                      >
                        <span>{social.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#C92D35]" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps / Office Location Section */}
      <section aria-labelledby="office-map-heading" className="bg-white py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#071D35]/12">
              <div className="space-y-2">
                <p className="font-mono text-xs tracking-[0.16em] text-[#C92D35] font-semibold">
                  LOCATION &amp; COVERAGE MAP
                </p>
                <h2
                  id="office-map-heading"
                  className="font-display text-2xl sm:text-3xl font-bold text-[#071D35] tracking-[-0.015em]"
                >
                  Google Maps Office Directory
                </h2>
              </div>
              <p className="text-sm text-[#52647A] max-w-md">
                {contact.mapsEmbedQuery
                  ? 'View our headquarters location and regional directions below.'
                  : 'Office address coordinates are configured as an editable placeholder until official headquarters details are supplied.'}
              </p>
            </div>

            {contact.mapsEmbedQuery ? (
              <div className="w-full h-[420px] border border-[#071D35]/12 overflow-hidden">
                <iframe
                  title="AlpineEldSolutions Office Location on Google Maps"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(contact.mapsEmbedQuery)}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            ) : (
              <div className="relative w-full min-h-[380px] bg-[#071D35] text-white border border-[#071D35]/15 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                {/* Architectural Vector Corridor Grid Map Visual */}
                <div className="lg:col-span-8 relative min-h-[260px] flex items-center justify-center p-8 overflow-hidden bg-[#0A2542]">
                  <svg
                    viewBox="0 0 800 420"
                    className="absolute inset-0 w-full h-full opacity-35"
                    aria-hidden="true"
                  >
                    <defs>
                      <pattern id="map-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
                      </pattern>
                    </defs>
                    <rect width="800" height="420" fill="url(#map-grid)" />
                    {/* Stylized Freight Interstate Corridors */}
                    <path
                      d="M -20 310 C 140 280, 260 190, 410 210 C 560 230, 660 120, 820 95"
                      fill="none"
                      stroke="#C92D35"
                      strokeWidth="2.5"
                      strokeDasharray="6 6"
                    />
                    <path
                      d="M 110 -10 C 170 130, 320 190, 410 210 C 490 230, 580 320, 650 430"
                      fill="none"
                      stroke="rgba(255,255,255,0.45)"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M -10 120 C 180 150, 300 260, 520 270 C 660 276, 730 220, 820 205"
                      fill="none"
                      stroke="rgba(255,255,255,0.3)"
                      strokeWidth="1.5"
                    />
                    <circle cx="410" cy="210" r="34" fill="rgba(201,45,53,0.18)" />
                    <circle cx="410" cy="210" r="14" fill="rgba(201,45,53,0.35)" />
                    <circle cx="410" cy="210" r="6" fill="#C92D35" />
                  </svg>

                  <div className="relative z-10 bg-[#071D35]/95 border border-white/15 px-6 py-5 max-w-md text-center space-y-2">
                    <div className="inline-flex items-center justify-center w-10 h-10 bg-[#C92D35] text-white mx-auto">
                      <MapPin className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <p className="font-display text-lg font-bold text-white">
                      AlpineEldSolutions Headquarters
                    </p>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {contact.addressLine1Placeholder} · {contact.addressLine2Placeholder}
                    </p>
                  </div>
                </div>

                {/* Map Sidebar Note */}
                <div className="lg:col-span-4 p-8 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-white/12">
                  <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 font-mono text-xs text-[#C92D35] font-semibold">
                      <Navigation className="w-4 h-4" aria-hidden="true" />
                      <span>Google Maps Location Ready</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-white">
                      Serving Fleets Across Interstate Corridors
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-300">
                      Remote hardware shipping, guided ELD activation, and 24/7 digital fleet support allow us to serve
                      carriers across regional and cross-country routes seamlessly.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/12 text-xs text-slate-400">
                    Official headquarters coordinates and interactive map directions will appear here once the business
                    office address is confirmed.
                  </div>
                </div>
              </div>
            )}
          </Reveal>
        </div>
      </section>
    </div>
  );
}
