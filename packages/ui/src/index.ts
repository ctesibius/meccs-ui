// MECCS UI Library Exports

// Export all UI components
export * from './components/ui/accordion';
export * from './components/ui/alert';
export * from './components/ui/alert-dialog';
export * from './components/ui/aspect-ratio';
export * from './components/ui/avatar';
export * from './components/ui/badge';
export * from './components/ui/breadcrumb';
export * from './components/ui/button';
export * from './components/ui/calendar';
export * from './components/ui/card';
export * from './components/ui/date-picker';
// Deprecated - use DatePicker with enableRange and enableTime props instead
// export * from './components/ui/date-range-picker';
// export * from './components/ui/date-time-picker';
// export * from './components/ui/date-time-range-picker';
export * from './components/ui/carousel';
export * from './components/ui/chart';
export * from './components/ui/line-chart';
export * from './components/ui/bar-chart';
export * from './components/ui/area-chart';
export * from './components/ui/donut-chart';
export * from './components/ui/bar-list';

// Export chart utilities
export * from './lib/chartUtils';
export * from './components/ui/checkbox';
export * from './components/ui/collapsible';
export * from './components/ui/color-picker';
export * from './components/ui/color-slider';
export * from './components/ui/command';
export * from './components/ui/context-menu';
export * from './components/ui/dialog';
export * from './components/ui/drawer';
export * from './components/ui/dropdown-menu';
export * from './components/ui/file-upload';
export * from './components/ui/files';
export * from './components/ui/group';
export * from './components/ui/hover-card';
export * from './components/ui/input';
export * from './components/ui/label';
export * from './components/ui/number-field';
export * from './components/ui/navigation-menu';
export * from './components/ui/pagination';
export * from './components/ui/popover';
export * from './components/ui/progress';
export * from './components/ui/radio-group';
export * from './components/ui/rating';
export * from './components/ui/resizable';
export * from './components/ui/scroll-area';
export * from './components/ui/search';
export * from './components/ui/select';
export * from './components/ui/separator';
export * from './components/ui/sheet';
export * from './components/ui/sidebar';
export * from './components/ui/skeleton';
export * from './components/ui/slider';
export * from './components/ui/slot';
export * from './components/ui/sonner';
export * from './components/ui/switch';
export * from './components/ui/table';
export * from './components/ui/data-table';
export * from './components/ui/data-table-advanced';
export * from './components/ui/table-of-contents';
export * from './components/ui/tabs';
export * from './components/ui/textarea';
export * from './components/ui/toast';
export * from './components/ui/toaster';
export * from './components/ui/theme-toggle';
export * from './components/ui/timeline';
export * from './components/ui/toggle';
export * from './components/ui/toggle-group';
export * from './components/ui/tooltip';
export * from './components/ui/use-toast';

// Export debug components (dev only)
export * from './components/debug';

// Export contexts
export * from './contexts/DesignSystemContext';
// Export ThemeContext but not useTheme to avoid conflict with hooks/use-theme
export { ThemeProvider, type ThemeContextType } from './contexts/ThemeContext';

// Export hooks
export * from './hooks/use-click-outside';
export * from './hooks/use-controlled';
export * from './hooks/use-focus-trap';
export * from './hooks/use-keyboard';
export * from './hooks/use-keyboard-shortcut';
export * from './hooks/use-list-navigation';
export * from './hooks/use-mobile';
export * from './hooks/use-portal';
export * from './hooks/use-position';
export * from './hooks/use-slider-with-input';
export * from './hooks/use-scroll-spy';
export * from './hooks/use-theme';
export * from './hooks/use-toast';
export * from './hooks/use-detect-touch';
export * from './hooks/use-date-input';
export * from './hooks/use-validation';

// Export utilities
export * from './lib/utils';
export * from './lib/colorThemeUtils';
export * from './lib/dateUtils';
export * from './lib/validation';

// Export design token constants
export * from './constants/design-tokens';

// Export blocks
export * from './blocks';

// Import styles
import './styles/index.css';
