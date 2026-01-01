import { useState, useCallback, useMemo } from 'react';
import {
  validateEmail,
  validatePassword,
  validateNumber,
  validateText,
  validateBoolean,
  validateDate,
  validateUrl,
  validatePhone,
  type ValidationResult,
  type EmailValidationOptions,
  type PasswordValidationOptions,
  type NumberValidationOptions,
  type TextValidationOptions,
  type BooleanValidationOptions,
} from '@/lib/validation';

export interface UseValidationOptions {
  validateOnChange?: boolean;
  validateOnBlur?: boolean;
  validateOnSubmit?: boolean;
}

export interface FieldValidation<T = any> {
  value: T;
  error?: string;
  isValid: boolean;
  touched: boolean;
  dirty: boolean;
}

export interface UseValidationReturn {
  fields: Record<string, FieldValidation>;
  validateField: (fieldName: string, value: any, validator: (value: any) => ValidationResult) => ValidationResult;
  validateAll: () => boolean;
  resetField: (fieldName: string) => void;
  resetAll: () => void;
  setFieldValue: (fieldName: string, value: any) => void;
  setFieldError: (fieldName: string, error: string) => void;
  getFieldError: (fieldName: string) => string | undefined;
  isFieldValid: (fieldName: string) => boolean;
  isFormValid: boolean;
}

/**
 * Hook for managing form field validation
 *
 * @example
 * ```tsx
 * const { fields, validateField, setFieldValue, isFormValid } = useValidation({
 *   validateOnChange: true,
 *   validateOnBlur: true,
 * });
 *
 * // Validate email
 * const emailResult = validateField('email', emailValue, (val) =>
 *   validateEmail(val, { required: true })
 * );
 *
 * // Validate password
 * const passwordResult = validateField('password', passwordValue, (val) =>
 *   validatePassword(val, { minLength: 8, requireNumber: true })
 * );
 * ```
 */
export function useValidation(
  options: UseValidationOptions = {}
): UseValidationReturn {
  const {
    validateOnChange = false,
    validateOnBlur = true,
    validateOnSubmit = true,
  } = options;

  const [fields, setFields] = useState<Record<string, FieldValidation>>({});
  const [initialValues, setInitialValues] = useState<Record<string, any>>({});

  const validateField = useCallback(
    (
      fieldName: string,
      value: any,
      validator: (value: any) => ValidationResult
    ): ValidationResult => {
      const result = validator(value);
      const currentField = fields[fieldName] || { value: null, touched: false, dirty: false, isValid: true };

      setFields((prev) => ({
        ...prev,
        [fieldName]: {
          value,
          error: result.error,
          isValid: result.isValid,
          touched: currentField.touched || true,
          dirty: value !== initialValues[fieldName],
        },
      }));

      return result;
    },
    [fields, initialValues]
  );

  const setFieldValue = useCallback((fieldName: string, value: any) => {
    const currentField = fields[fieldName];
    const isDirty = value !== initialValues[fieldName];

    setFields((prev) => ({
      ...prev,
      [fieldName]: {
        value,
        error: currentField?.error,
        isValid: currentField?.isValid ?? true,
        touched: currentField?.touched ?? false,
        dirty: isDirty,
      },
    }));
  }, [fields, initialValues]);

  const setFieldError = useCallback((fieldName: string, error: string) => {
    setFields((prev) => ({
      ...prev,
      [fieldName]: {
        ...prev[fieldName],
        error,
        isValid: false,
        touched: true,
      },
    }));
  }, []);

  const resetField = useCallback((fieldName: string) => {
    setFields((prev) => {
      const newFields = { ...prev };
      delete newFields[fieldName];
      return newFields;
    });
    setInitialValues((prev) => {
      const newInitial = { ...prev };
      delete newInitial[fieldName];
      return newInitial;
    });
  }, []);

  const resetAll = useCallback(() => {
    setFields({});
    setInitialValues({});
  }, []);

  const validateAll = useCallback((): boolean => {
    let allValid = true;
    const fieldNames = Object.keys(fields);

    fieldNames.forEach((fieldName) => {
      const field = fields[fieldName];
      if (!field.isValid) {
        allValid = false;
      }
    });

    return allValid;
  }, [fields]);

  const getFieldError = useCallback(
    (fieldName: string): string | undefined => {
      return fields[fieldName]?.error;
    },
    [fields]
  );

  const isFieldValid = useCallback(
    (fieldName: string): boolean => {
      return fields[fieldName]?.isValid ?? true;
    },
    [fields]
  );

  const isFormValid = useMemo(() => {
    const fieldNames = Object.keys(fields);
    if (fieldNames.length === 0) return true;

    return fieldNames.every((fieldName) => fields[fieldName]?.isValid !== false);
  }, [fields]);

  return {
    fields,
    validateField,
    validateAll,
    resetField,
    resetAll,
    setFieldValue,
    setFieldError,
    getFieldError,
    isFieldValid,
    isFormValid,
  };
}

/**
 * Hook for validating a single field
 *
 * @example
 * ```tsx
 * const { value, error, isValid, setValue, validate } = useFieldValidation({
 *   initialValue: '',
 *   validator: (val) => validateEmail(val, { required: true }),
 *   validateOnBlur: true,
 * });
 * ```
 */
export interface UseFieldValidationOptions<T = any> {
  initialValue?: T;
  validator: (value: T) => ValidationResult;
  validateOnChange?: boolean;
  validateOnBlur?: boolean;
}

export interface UseFieldValidationReturn<T = any> {
  value: T;
  error?: string;
  isValid: boolean;
  touched: boolean;
  dirty: boolean;
  setValue: (value: T) => void;
  validate: () => ValidationResult;
  reset: () => void;
}

export function useFieldValidation<T = any>(
  options: UseFieldValidationOptions<T>
): UseFieldValidationReturn<T> {
  const {
    initialValue,
    validator,
    validateOnChange = false,
    validateOnBlur = true,
  } = options;

  const [value, setValueState] = useState<T>(initialValue as T);
  const [error, setError] = useState<string | undefined>();
  const [isValid, setIsValid] = useState(true);
  const [touched, setTouched] = useState(false);
  const [initialVal] = useState(initialValue);

  const validate = useCallback((): ValidationResult => {
    const result = validator(value);
    setError(result.error);
    setIsValid(result.isValid);
    return result;
  }, [value, validator]);

  const setValue = useCallback(
    (newValue: T) => {
      setValueState(newValue);
      if (validateOnChange) {
        const result = validator(newValue);
        setError(result.error);
        setIsValid(result.isValid);
      }
    },
    [validator, validateOnChange]
  );

  const handleBlur = useCallback(() => {
    setTouched(true);
    if (validateOnBlur) {
      validate();
    }
  }, [validateOnBlur, validate]);

  const reset = useCallback(() => {
    setValueState(initialVal as T);
    setError(undefined);
    setIsValid(true);
    setTouched(false);
  }, [initialVal]);

  return {
    value,
    error,
    isValid,
    touched,
    dirty: value !== initialVal,
    setValue,
    validate,
    reset,
  };
}

// Convenience hooks for specific input types
export function useEmailValidation(
  initialValue: string = '',
  options: EmailValidationOptions = {}
) {
  return useFieldValidation({
    initialValue,
    validator: (val) => validateEmail(val, options),
    validateOnBlur: true,
  });
}

export function usePasswordValidation(
  initialValue: string = '',
  options: PasswordValidationOptions = {}
) {
  return useFieldValidation({
    initialValue,
    validator: (val) => validatePassword(val, options),
    validateOnBlur: true,
  });
}

export function useNumberValidation(
  initialValue: string | number = '',
  options: NumberValidationOptions = {}
) {
  return useFieldValidation({
    initialValue,
    validator: (val) => validateNumber(val, options),
    validateOnBlur: true,
  });
}

export function useTextValidation(
  initialValue: string = '',
  options: TextValidationOptions = {}
) {
  return useFieldValidation({
    initialValue,
    validator: (val) => validateText(val, options),
    validateOnBlur: true,
  });
}

export function useBooleanValidation(
  initialValue: boolean = false,
  options: BooleanValidationOptions = {}
) {
  return useFieldValidation({
    initialValue,
    validator: (val) => validateBoolean(val, options),
    validateOnBlur: false,
  });
}

