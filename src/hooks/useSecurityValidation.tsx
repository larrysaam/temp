import { useState } from 'react';

interface ValidationError {
  field: string;
  message: string;
}

export const useSecurityValidation = () => {
  const [validationErrors, setValidationErrors] = useState<ValidationError[]>([]);

  const validateFormData = (data: Record<string, any>): boolean => {
    const errors: ValidationError[] = [];

    // Email validation
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      errors.push({ field: 'email', message: 'Invalid email format' });
    }

    // Password validation
    if (data.password && data.password.length < 6) {
      errors.push({ field: 'password', message: 'Password must be at least 6 characters' });
    }

    setValidationErrors(errors);
    return errors.length === 0;
  };

  const clearValidationErrors = () => {
    setValidationErrors([]);
  };

  return {
    validateFormData,
    validationErrors,
    clearValidationErrors,
  };
};