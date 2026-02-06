import { useState, useCallback } from 'react';
import { validateForm, type ValidationRule, type FormErrors } from '@/lib/validation';

export function useFormValidation<T extends Record<string, any>>(
  initialData: T,
  validationRules: Record<keyof T, ValidationRule[]>
) {
  const [data, setData] = useState<T>(initialData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<keyof T, boolean>>(
    {} as Record<keyof T, boolean>
  );

  const handleChange = useCallback(
    (field: keyof T, value: any) => {
      setData((prev) => ({ ...prev, [field]: value }));
      
      if (touched[field]) {
        const result = validateForm({ ...data, [field]: value }, validationRules);
        setErrors(result.errors);
      }
    },
    [data, validationRules, touched]
  );

  const handleBlur = useCallback(
    (field: keyof T) => {
      setTouched((prev) => ({ ...prev, [field]: true }));
      const result = validateForm(data, validationRules);
      setErrors(result.errors);
    },
    [data, validationRules]
  );

  const validate = useCallback(() => {
    const result = validateForm(data, validationRules);
    setErrors(result.errors);
    
    const allTouched = Object.keys(data).reduce(
      (acc, key) => ({ ...acc, [key]: true }),
      {} as Record<keyof T, boolean>
    );
    setTouched(allTouched);
    
    return result.isValid;
  }, [data, validationRules]);

  const reset = useCallback(() => {
    setData(initialData);
    setErrors({});
    setTouched({} as Record<keyof T, boolean>);
  }, [initialData]);

  const setFieldError = useCallback((field: keyof T, error: string) => {
    setErrors((prev) => ({ ...prev, [field as string]: error }));
  }, []);

  return {
    data,
    errors,
    touched,
    handleChange,
    handleBlur,
    validate,
    reset,
    setFieldError,
    setData,
    isValid: Object.keys(errors).length === 0,
  };
}
