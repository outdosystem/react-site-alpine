export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  service: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;

export interface ValidationResult {
  isValid: boolean;
  errors: ContactFormErrors;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizePhoneDigits(phone: string): string {
  return phone.replace(/\D/g, '');
}

export function validateContactForm(data: ContactFormData): ValidationResult {
  const errors: ContactFormErrors = {};

  if (!data.fullName.trim() || data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const trimmedEmail = data.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Please enter a valid business email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Enter a valid email format (e.g., name@company.com).';
  }

  const digits = normalizePhoneDigits(data.phone);
  if (!digits) {
    errors.phone = 'Please provide a contact phone number.';
  } else if (digits.length < 7 || digits.length > 15) {
    errors.phone = 'Phone number must include between 7 and 15 digits.';
  }

  if (!data.companyName.trim()) {
    errors.companyName = 'Please enter your carrier or company name.';
  }

  if (!data.service.trim()) {
    errors.service = 'Please select the fleet solution you are inquiring about.';
  }

  if (!data.message.trim() || data.message.trim().length < 10) {
    errors.message = 'Please share a brief overview of your fleet needs (at least 10 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateInquiryReference(companyName: string, timestampMs: number): string {
  const prefix = companyName
    .replace(/[^a-zA-Z0-9]/g, '')
    .toUpperCase()
    .slice(0, 3)
    .padEnd(3, 'X');
  const suffix = String(Math.abs(timestampMs) % 100000).padStart(5, '0');
  return `AES-${prefix}-${suffix}`;
}
