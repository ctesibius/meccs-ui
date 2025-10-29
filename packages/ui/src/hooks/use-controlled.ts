import { useCallback, useRef } from 'react';

interface UseControlledOptions<T> {
  value?: T;
  defaultValue?: T;
  onChange?: (value: T) => void;
}

export function useControlled<T>({
  value,
  defaultValue,
  onChange,
}: UseControlledOptions<T>) {
  const isControlled = value !== undefined;
  const uncontrolledValue = useRef(defaultValue);

  const currentValue = isControlled ? value : uncontrolledValue.current;

  const setValue = useCallback((newValue: T) => {
    if (!isControlled) {
      uncontrolledValue.current = newValue;
    }
    onChange?.(newValue);
  }, [isControlled, onChange]);

  return [currentValue, setValue] as const;
}
