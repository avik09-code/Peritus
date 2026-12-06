export const FORM_COUNTRIES: string[] = [
  'India',
  'United States',
  'United Kingdom',
  'United Arab Emirates',
  'Singapore',
  'Australia',
  'Belgium',
  'Saudi Arabia',
  'Canada',
  'Germany',
  'Other International',
];

export const GENDER_OPTIONS: string[] = [
  'Female',
  'Male',
  'Non-Binary / Gender Diverse',
  'Prefer not to disclose',
];

export const FIELD_LIMITS = {
  name: 100,
  email: 254,
  phone: 25,
  challenge: 2000,
  idealSolution: 2000,
  highestQualification: 80,
  yearsOfExperience: 30,
  latestCTC: 40,
  noticePeriod: 40,
} as const;

export interface FieldValidationResult {
  valid: boolean;
  error?: string;
}

export function validatePersonName(raw: string): FieldValidationResult {
  const value = raw.trim();
  if (!value) {
    return { valid: false, error: 'Full name is required.' };
  }
  if (value.length < 2 || value.length > 100) {
    return { valid: false, error: 'Please enter a valid name (2–100 characters).' };
  }
  if (/\d/.test(value)) {
    return { valid: false, error: 'Name should not contain numbers.' };
  }
  // Allow letters (ASCII + extended Latin), spaces, periods, hyphens, apostrophes
  if (!/^[a-zA-Z\u00C0-\u024F\s.'-]+$/.test(value)) {
    return { valid: false, error: 'Name contains invalid special characters.' };
  }
  const lettersOnly = value.replace(/[^a-zA-Z\u00C0-\u024F]/g, '');
  if (lettersOnly.length < 2) {
    return { valid: false, error: 'Please enter your proper full name.' };
  }
  // Reject repeated single letter like "aaaa"
  if (/^(.)\1+$/i.test(lettersOnly)) {
    return { valid: false, error: 'Please enter a genuine name.' };
  }
  return { valid: true };
}

export function validateEmailAddress(raw: string): FieldValidationResult {
  const value = raw.trim();
  if (!value) {
    return { valid: false, error: 'Email address is required.' };
  }
  if (value.length > 254 || value.includes('..')) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(value)) {
    return { valid: false, error: 'Please enter a valid email address (e.g., name@company.com).' };
  }
  return { valid: true };
}

interface CountryPhoneSpec {
  dialCode: string;
  stripLeadingZero?: boolean;
  validLengths: number[];
  pattern?: RegExp;
  hint: string;
  placeholder: string;
}

const COUNTRY_PHONE_SPECS: Record<string, CountryPhoneSpec> = {
  India: {
    dialCode: '91',
    stripLeadingZero: true,
    validLengths: [10],
    pattern: /^[1-9]\d{9}$/,
    hint: '10 digits (e.g., 9876543210 or +91 9876543210; +91 & spaces optional)',
    placeholder: '9876543210 or +91 9876543210',
  },
  'United States': {
    dialCode: '1',
    validLengths: [10],
    pattern: /^[2-9]\d{9}$/,
    hint: '10 digits (+1 and spaces optional)',
    placeholder: '4155550123 or +1 415 555 0123',
  },
  Canada: {
    dialCode: '1',
    validLengths: [10],
    pattern: /^[2-9]\d{9}$/,
    hint: '10 digits (+1 and spaces optional)',
    placeholder: '4165550199 or +1 416 555 0199',
  },
  'United Kingdom': {
    dialCode: '44',
    stripLeadingZero: true,
    validLengths: [10],
    pattern: /^[1-9]\d{9}$/,
    hint: '10 digits (+44 / 0 and spaces optional)',
    placeholder: '7700900123 or +44 7700 900123',
  },
  'United Arab Emirates': {
    dialCode: '971',
    stripLeadingZero: true,
    validLengths: [8, 9],
    pattern: /^[2-9]\d{7,8}$/,
    hint: '8–9 digits (+971 and spaces optional)',
    placeholder: '501234567 or +971 50 123 4567',
  },
  Singapore: {
    dialCode: '65',
    validLengths: [8],
    pattern: /^[3689]\d{7}$/,
    hint: '8 digits (+65 and spaces optional)',
    placeholder: '91234567 or +65 9123 4567',
  },
  Australia: {
    dialCode: '61',
    stripLeadingZero: true,
    validLengths: [9],
    pattern: /^[2-8]\d{8}$/,
    hint: '9 digits (+61 and spaces optional)',
    placeholder: '412345678 or +61 412 345 678',
  },
  Belgium: {
    dialCode: '32',
    stripLeadingZero: true,
    validLengths: [8, 9],
    pattern: /^[1-9]\d{7,8}$/,
    hint: '8–9 digits (+32 and spaces optional)',
    placeholder: '470123456 or +32 470 12 34 56',
  },
  'Saudi Arabia': {
    dialCode: '966',
    stripLeadingZero: true,
    validLengths: [9],
    pattern: /^[15]\d{8}$/,
    hint: '9 digits (+966 and spaces optional)',
    placeholder: '501234567 or +966 50 123 4567',
  },
  Germany: {
    dialCode: '49',
    stripLeadingZero: true,
    validLengths: [9, 10, 11],
    pattern: /^[1-9]\d{8,10}$/,
    hint: '9–11 digits (+49 and spaces optional)',
    placeholder: '15123456789 or +49 151 23456789',
  },
};

export function getPhonePlaceholder(country: string): string {
  return COUNTRY_PHONE_SPECS[country]?.placeholder ?? 'Phone number (country code & spaces optional)';
}

export function getPhoneHint(country: string): string {
  return COUNTRY_PHONE_SPECS[country]?.hint ?? '7–15 digits (country code & spaces optional)';
}

export function validatePhoneForCountry(raw: string, country: string): FieldValidationResult {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { valid: false, error: 'Phone number is required.' };
  }
  if (trimmed.length > FIELD_LIMITS.phone) {
    return { valid: false, error: `Phone number must be ${FIELD_LIMITS.phone} characters or fewer.` };
  }

  // Reject alphabetic letters
  if (/[a-zA-Z]/.test(trimmed)) {
    return { valid: false, error: 'Phone number must only contain digits and valid separators.' };
  }

  // Allow only digits, spaces, +, -, (, ), .
  if (!/^[+\d\s().-]+$/.test(trimmed)) {
    return { valid: false, error: 'Phone number contains invalid characters.' };
  }

  const normalized = trimmed.replace(/[\s().-]/g, '');
  if (normalized.indexOf('+', 1) !== -1) {
    return { valid: false, error: 'Invalid "+" placement in phone number.' };
  }

  const hasPlus = normalized.startsWith('+');
  let digits = normalized.replace(/^\+/, '');

  const spec = COUNTRY_PHONE_SPECS[country];
  if (spec) {
    // Strip optional international dial code if supplied (e.g., +91... or 91... when longer than local length)
    const maxLocalLen = Math.max(...spec.validLengths);
    if (
      (hasPlus && digits.startsWith(spec.dialCode)) ||
      (!hasPlus && digits.startsWith(spec.dialCode) && digits.length > maxLocalLen)
    ) {
      digits = digits.slice(spec.dialCode.length);
    }

    // Strip leading trunk 0 if country uses it and user included it
    if (spec.stripLeadingZero && digits.startsWith('0') && digits.length > Math.min(...spec.validLengths)) {
      digits = digits.slice(1);
    }

    if (!spec.validLengths.includes(digits.length)) {
      return {
        valid: false,
        error: `${country} phone numbers must be ${spec.validLengths.join(' or ')} digits (e.g., ${spec.placeholder}).`,
      };
    }

    if (spec.pattern && !spec.pattern.test(digits)) {
      return {
        valid: false,
        error: `Please enter a valid ${country} phone number (e.g., ${spec.placeholder}).`,
      };
    }

    if (/^(\d)\1+$/.test(digits)) {
      return { valid: false, error: 'Please enter a valid phone number.' };
    }

    return { valid: true };
  }

  // Fallback when country is unselected or "Other International"
  if (hasPlus && digits.startsWith('91')) {
    let inDigits = digits.slice(2);
    if (inDigits.startsWith('0') && inDigits.length === 11) inDigits = inDigits.slice(1);
    if (!/^[1-9]\d{9}$/.test(inDigits) || /^(\d)\1+$/.test(inDigits)) {
      return {
        valid: false,
        error: 'Indian numbers (+91) must have 10 valid digits.',
      };
    }
    return { valid: true };
  }

  if (digits.length < 7 || digits.length > 15) {
    return {
      valid: false,
      error: 'Phone number must be between 7 and 15 digits.',
    };
  }

  if (/^(\d)\1+$/.test(digits)) {
    return { valid: false, error: 'Please enter a valid phone number.' };
  }

  return { valid: true };
}

export function validateQualification(raw: string): FieldValidationResult {
  const value = raw.trim();
  if (!value) {
    return { valid: false, error: 'Highest qualification is required.' };
  }
  const letters = value.replace(/[^a-zA-Z]/g, '');
  if (letters.length < 2 || value.length > 80) {
    return {
      valid: false,
      error: 'Please enter a valid degree or qualification (e.g., CA, MBA Finance, M.Com).',
    };
  }
  if (/^\d+$/.test(value)) {
    return { valid: false, error: 'Qualification cannot be numbers only.' };
  }
  return { valid: true };
}

export function validateYearsOfExperience(raw: string): FieldValidationResult {
  const value = raw.trim();
  if (!value) {
    return { valid: false, error: 'Years of experience is required.' };
  }
  if (/^(fresher|fresh|0+\s*(years?|yrs?)?)$/i.test(value)) {
    return { valid: true };
  }
  if (/-/.test(value) && /^-\d/.test(value)) {
    return { valid: false, error: 'Experience cannot be negative.' };
  }
  const match = value.match(/^(\d{1,2}(?:\.\d{1,2})?)\s*(\+)?\s*(years?|yrs?|y|months?|mos?)?$/i);
  if (!match) {
    return {
      valid: false,
      error: 'Enter valid experience (e.g., Fresher, 2.5, or 5 Years).',
    };
  }
  const num = parseFloat(match[1]);
  const unit = (match[3] || 'years').toLowerCase();
  if (unit.startsWith('m')) {
    if (num < 0 || num > 600) {
      return { valid: false, error: 'Please enter a realistic duration in months.' };
    }
  } else if (num < 0 || num > 55) {
    return { valid: false, error: 'Years of experience should be between 0 and 55.' };
  }
  return { valid: true };
}

export function validateLatestCTC(raw: string): FieldValidationResult {
  const value = raw.trim();
  if (!value) {
    return { valid: false, error: 'Latest CTC is required.' };
  }
  if (/^(fresher|na|n\/a|nil|none|unpaid)$/i.test(value)) {
    return { valid: true };
  }
  if (/^-\d/.test(value)) {
    return { valid: false, error: 'CTC cannot be negative.' };
  }
  // Must include at least one digit and reasonable characters
  if (!/\d/.test(value) || !/^[a-zA-Z0-9₹$€£¥\s.,/-]{1,40}$/.test(value)) {
    return {
      valid: false,
      error: 'Enter valid CTC (e.g., 10 LPA, ₹8,50,000, $75k, or Fresher).',
    };
  }
  return { valid: true };
}

export function validateNoticePeriod(raw: string): FieldValidationResult {
  const value = raw.trim();
  if (!value) {
    return { valid: false, error: 'Notice period is required.' };
  }
  if (/^(immediate|immediate\s*joiner|joining\s*immediately|none|nil|na|n\/a|serving(\s*notice)?|negotiable|buyout)$/i.test(value)) {
    return { valid: true };
  }
  const match = value.match(/^(\d{1,3})\s*(days?|d|weeks?|wks?|w|months?|mos?|m)?(?:\s*\(negotiable\)|\s*negotiable)?$/i);
  if (!match) {
    return {
      valid: false,
      error: 'Enter a realistic notice period (e.g., Immediate, 15 Days, 30 Days, 2 Months).',
    };
  }
  const num = parseInt(match[1], 10);
  const unit = (match[2] || 'days').toLowerCase();
  if (unit.startsWith('m')) {
    if (num < 0 || num > 6) {
      return { valid: false, error: 'Notice period in months should be 0–6 months.' };
    }
  } else if (unit.startsWith('w')) {
    if (num < 0 || num > 26) {
      return { valid: false, error: 'Notice period in weeks should be 0–26 weeks.' };
    }
  } else {
    if (num < 0 || num > 180) {
      return { valid: false, error: 'Notice period in days should be between 0 and 180.' };
    }
  }
  return { valid: true };
}

export function validateChallengeText(raw: string): FieldValidationResult {
  const value = raw.trim();
  if (!value) {
    return { valid: false, error: 'Please describe the main challenge you are facing.' };
  }
  if (value.length < 10) {
    return { valid: false, error: 'Please provide at least a short sentence (10+ characters).' };
  }
  if (value.length > FIELD_LIMITS.challenge) {
    return {
      valid: false,
      error: `Description must be ${FIELD_LIMITS.challenge} characters or fewer.`,
    };
  }
  const letters = value.replace(/[^a-zA-Z\u00C0-\u024F]/g, '');
  if (letters.length < 5) {
    return { valid: false, error: 'Please describe your requirement using words.' };
  }
  return { valid: true };
}

export interface SafeApiResult<T = Record<string, unknown>> {
  ok: boolean;
  status: number;
  isHtmlFallback: boolean;
  data: T | null;
}

export async function safeParseApiResponse<T = Record<string, unknown>>(
  response: Response
): Promise<SafeApiResult<T>> {
  const contentType = response.headers.get('content-type') || '';
  const rawText = await response.text();
  const trimmed = rawText.trim();

  if (
    contentType.includes('text/html') ||
    trimmed.startsWith('<!') ||
    trimmed.toLowerCase().startsWith('<html')
  ) {
    return {
      ok: false,
      status: response.status,
      isHtmlFallback: true,
      data: null,
    };
  }

  if (!trimmed) {
    return {
      ok: response.ok,
      status: response.status,
      isHtmlFallback: false,
      data: null,
    };
  }

  try {
    const parsed = JSON.parse(trimmed) as T;
    return {
      ok: response.ok,
      status: response.status,
      isHtmlFallback: false,
      data: parsed,
    };
  } catch {
    return {
      ok: false,
      status: response.status,
      isHtmlFallback: false,
      data: null,
    };
  }
}
