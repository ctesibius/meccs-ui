/**
 * Validation utility functions for common input types
 * Provides reusable validation logic for email, password, number, text, boolean, and date inputs
 */

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

export interface PasswordStrengthResult {
  strength: number; // 0-100
  label: string;
  color: string;
}

export interface EmailValidationOptions {
  required?: boolean;
  customMessage?: string;
}

export interface PasswordValidationOptions {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  requireUppercase?: boolean;
  requireLowercase?: boolean;
  requireNumber?: boolean;
  requireSpecialChar?: boolean;
  customMessage?: string;
}

export interface NumberValidationOptions {
  required?: boolean;
  min?: number;
  max?: number;
  integer?: boolean;
  positive?: boolean;
  customMessage?: string;
}

export interface TextValidationOptions {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  patternMessage?: string;
  customMessage?: string;
}

export interface BooleanValidationOptions {
  required?: boolean;
  mustBeTrue?: boolean;
  customMessage?: string;
}

/**
 * Validates an email address
 */
export function validateEmail(
  email: string,
  options: EmailValidationOptions = {}
): ValidationResult {
  const { required = true, customMessage } = options;

  if (!email || email.trim() === '') {
    if (required) {
      return {
        isValid: false,
        error: customMessage || 'Email is required',
      };
    }
    return { isValid: true };
  }

  // RFC 5322 compliant email regex (simplified)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    return {
      isValid: false,
      error: customMessage || 'Please enter a valid email address',
    };
  }

  return { isValid: true };
}

/**
 * Validates a password based on configurable rules
 */
export function validatePassword(
  password: string,
  options: PasswordValidationOptions = {}
): ValidationResult {
  const {
    required = true,
    minLength = 8,
    maxLength,
    requireUppercase = false,
    requireLowercase = false,
    requireNumber = false,
    requireSpecialChar = false,
    customMessage,
  } = options;

  if (!password || password.trim() === '') {
    if (required) {
      return {
        isValid: false,
        error: customMessage || 'Password is required',
      };
    }
    return { isValid: true };
  }

  if (password.length < minLength) {
    return {
      isValid: false,
      error: customMessage || `Password must be at least ${minLength} characters`,
    };
  }

  if (maxLength && password.length > maxLength) {
    return {
      isValid: false,
      error: customMessage || `Password must be no more than ${maxLength} characters`,
    };
  }

  if (requireUppercase && !/[A-Z]/.test(password)) {
    return {
      isValid: false,
      error: customMessage || 'Password must contain at least one uppercase letter',
    };
  }

  if (requireLowercase && !/[a-z]/.test(password)) {
    return {
      isValid: false,
      error: customMessage || 'Password must contain at least one lowercase letter',
    };
  }

  if (requireNumber && !/\d/.test(password)) {
    return {
      isValid: false,
      error: customMessage || 'Password must contain at least one number',
    };
  }

  if (requireSpecialChar && !/[^a-zA-Z0-9]/.test(password)) {
    return {
      isValid: false,
      error: customMessage || 'Password must contain at least one special character',
    };
  }

  return { isValid: true };
}

/**
 * Calculates password strength (0-100) with label and color
 */
export function getPasswordStrength(password: string): PasswordStrengthResult {
  if (!password) {
    return { strength: 0, label: '', color: '' };
  }

  let strength = 0;
  if (password.length >= 8) strength++;
  if (password.length >= 12) strength++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
  if (/\d/.test(password)) strength++;
  if (/[^a-zA-Z0-9]/.test(password)) strength++;

  const labels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
  const colors = [
    'bg-destructive',
    'bg-destructive',
    'bg-warning',
    'bg-primary',
    'bg-success',
  ];

  return {
    strength: (strength / 5) * 100,
    label: labels[Math.min(strength, 4)],
    color: colors[Math.min(strength, 4)],
  };
}

/**
 * Validates a number
 */
export function validateNumber(
  value: string | number,
  options: NumberValidationOptions = {}
): ValidationResult {
  const {
    required = true,
    min,
    max,
    integer = false,
    positive = false,
    customMessage,
  } = options;

  const stringValue = String(value).trim();

  if (!stringValue || stringValue === '') {
    if (required) {
      return {
        isValid: false,
        error: customMessage || 'Number is required',
      };
    }
    return { isValid: true };
  }

  const numValue = Number(stringValue);

  if (isNaN(numValue)) {
    return {
      isValid: false,
      error: customMessage || 'Please enter a valid number',
    };
  }

  if (integer && !Number.isInteger(numValue)) {
    return {
      isValid: false,
      error: customMessage || 'Please enter a whole number',
    };
  }

  if (positive && numValue <= 0) {
    return {
      isValid: false,
      error: customMessage || 'Please enter a positive number',
    };
  }

  if (min !== undefined && numValue < min) {
    return {
      isValid: false,
      error: customMessage || `Number must be at least ${min}`,
    };
  }

  if (max !== undefined && numValue > max) {
    return {
      isValid: false,
      error: customMessage || `Number must be no more than ${max}`,
    };
  }

  return { isValid: true };
}

/**
 * Validates text input
 */
export function validateText(
  text: string,
  options: TextValidationOptions = {}
): ValidationResult {
  const {
    required = true,
    minLength,
    maxLength,
    pattern,
    patternMessage,
    customMessage,
  } = options;

  if (!text || text.trim() === '') {
    if (required) {
      return {
        isValid: false,
        error: customMessage || 'This field is required',
      };
    }
    return { isValid: true };
  }

  if (minLength !== undefined && text.length < minLength) {
    return {
      isValid: false,
      error: customMessage || `Text must be at least ${minLength} characters`,
    };
  }

  if (maxLength !== undefined && text.length > maxLength) {
    return {
      isValid: false,
      error: customMessage || `Text must be no more than ${maxLength} characters`,
    };
  }

  if (pattern && !pattern.test(text)) {
    return {
      isValid: false,
      error: patternMessage || customMessage || 'Text does not match required format',
    };
  }

  return { isValid: true };
}

/**
 * Validates a boolean value
 */
export function validateBoolean(
  value: boolean | string | null | undefined,
  options: BooleanValidationOptions = {}
): ValidationResult {
  const { required = true, mustBeTrue = false, customMessage } = options;

  // Handle string values like "true", "false", "yes", "no"
  let boolValue: boolean;
  if (typeof value === 'string') {
    const lowerValue = value.toLowerCase().trim();
    boolValue =
      lowerValue === 'true' ||
      lowerValue === 'yes' ||
      lowerValue === '1' ||
      lowerValue === 'on';
  } else {
    boolValue = Boolean(value);
  }

  if (required && value === null && value === undefined) {
    return {
      isValid: false,
      error: customMessage || 'This field is required',
    };
  }

  if (mustBeTrue && !boolValue) {
    return {
      isValid: false,
      error: customMessage || 'This field must be checked',
    };
  }

  return { isValid: true };
}

/**
 * Validates a date
 */
export function validateDate(
  date: Date | string | null | undefined,
  options: {
    required?: boolean;
    minDate?: Date;
    maxDate?: Date;
    customMessage?: string;
  } = {}
): ValidationResult {
  const { required = true, minDate, maxDate, customMessage } = options;

  if (!date) {
    if (required) {
      return {
        isValid: false,
        error: customMessage || 'Date is required',
      };
    }
    return { isValid: true };
  }

  const dateObj = date instanceof Date ? date : new Date(date);

  if (isNaN(dateObj.getTime())) {
    return {
      isValid: false,
      error: customMessage || 'Please enter a valid date',
    };
  }

  if (minDate && dateObj < minDate) {
    return {
      isValid: false,
      error: customMessage || `Date must be on or after ${minDate.toLocaleDateString()}`,
    };
  }

  if (maxDate && dateObj > maxDate) {
    return {
      isValid: false,
      error: customMessage || `Date must be on or before ${maxDate.toLocaleDateString()}`,
    };
  }

  return { isValid: true };
}

/**
 * Validates a URL
 */
export function validateUrl(
  url: string,
  options: {
    required?: boolean;
    protocols?: string[];
    customMessage?: string;
  } = {}
): ValidationResult {
  const { required = true, protocols = ['http', 'https'], customMessage } = options;

  if (!url || url.trim() === '') {
    if (required) {
      return {
        isValid: false,
        error: customMessage || 'URL is required',
      };
    }
    return { isValid: true };
  }

  try {
    const urlObj = new URL(url);
    if (!protocols.includes(urlObj.protocol.replace(':', ''))) {
      return {
        isValid: false,
        error: customMessage || `URL must use one of: ${protocols.join(', ')}`,
      };
    }
    return { isValid: true };
  } catch {
    return {
      isValid: false,
      error: customMessage || 'Please enter a valid URL',
    };
  }
}

/**
 * Validates a phone number (basic validation)
 */
export function validatePhone(
  phone: string,
  options: {
    required?: boolean;
    pattern?: RegExp;
    customMessage?: string;
  } = {}
): ValidationResult {
  const { required = true, pattern, customMessage } = options;

  if (!phone || phone.trim() === '') {
    if (required) {
      return {
        isValid: false,
        error: customMessage || 'Phone number is required',
      };
    }
    return { isValid: true };
  }

  // Default pattern: allows digits, spaces, dashes, parentheses, and +
  const defaultPattern = /^[\d\s\-\(\)\+]+$/;

  const validationPattern = pattern || defaultPattern;

  if (!validationPattern.test(phone)) {
    return {
      isValid: false,
      error: customMessage || 'Please enter a valid phone number',
    };
  }

  // Remove non-digits and check minimum length
  const digitsOnly = phone.replace(/\D/g, '');
  if (digitsOnly.length < 10) {
    return {
      isValid: false,
      error: customMessage || 'Phone number must contain at least 10 digits',
    };
  }

  return { isValid: true };
}

