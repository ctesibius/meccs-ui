// Export all hooks
export { useDetectTouch } from './use-detect-touch';
export { useDateInput } from './use-date-input';
export type { UseDateInputOptions, UseDateInputReturn } from './use-date-input';

// Re-export other existing hooks if they exist
export { useClickOutside } from './use-click-outside';
export { useComputedColor } from './use-computed-color';
export { useControlled } from './use-controlled';
export { useFocusTrap } from './use-focus-trap';
export { useKeyboardShortcut } from './use-keyboard-shortcut';
export { useKeyboard } from './use-keyboard';
export { useListNavigation } from './use-list-navigation';
export { useIsMobile as useMobile } from './use-mobile';
export { Portal as usePortal } from './use-portal';
export { usePosition } from './use-position';
export { useScrollSpy } from './use-scroll-spy';
export { useSliderWithInput } from './use-slider-with-input';
export { useTablePersistence } from './use-table-persistence';
export { useTheme } from './use-theme';
export { useToast } from './use-toast';
export { useValidation, useFieldValidation, useEmailValidation, usePasswordValidation, useNumberValidation, useTextValidation, useBooleanValidation } from './use-validation';
export type { UseValidationOptions, UseValidationReturn, UseFieldValidationOptions, UseFieldValidationReturn } from './use-validation';

