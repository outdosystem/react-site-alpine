import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateContactForm,
  normalizePhoneDigits,
  generateInquiryReference,
  type ContactFormData,
} from './contactValidation';

const validSubmission: ContactFormData = {
  fullName: 'Marcus Vance',
  email: 'mvance@crestlinefreight.com',
  phone: '+1 (555) 234-8910',
  companyName: 'Crestline Freight Lines',
  service: 'eld-compliance',
  message: 'Looking to outfit 18 Class-8 tractors with FMCSA-compliant ELD hardware and live GPS.',
};

test('validateContactForm passes for complete, properly formatted inquiry data', () => {
  const result = validateContactForm(validSubmission);
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});

test('validateContactForm returns specific errors for empty submission', () => {
  const result = validateContactForm({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    service: '',
    message: '',
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.companyName);
  assert.ok(result.errors.service);
  assert.ok(result.errors.message);
});

test('validateContactForm rejects malformed email and short phone numbers', () => {
  const result = validateContactForm({
    ...validSubmission,
    email: 'not-an-email',
    phone: '12345',
    message: 'Too short',
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.message);
  assert.equal(result.errors.fullName, undefined);
});

test('normalizePhoneDigits strips formatting characters accurately', () => {
  assert.equal(normalizePhoneDigits('+1 (800) 555-0199'), '18005550199');
});

test('generateInquiryReference produces consistent structured confirmation IDs', () => {
  const ref = generateInquiryReference('Alpine Freight Co.', 17000012345);
  assert.equal(ref, 'AES-ALP-12345');
  assert.equal(generateInquiryReference('A', 42), 'AES-AXX-00042');
});
