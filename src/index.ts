export { default as ErrorBoundary } from './core/ErrorBoundary';
export { ErrorMonitoringProvider } from './provider/ErrorMonitoringProvider';

export { useErrorMonitoring } from './hooks/useErrorMonitoring';
export { useRouteTracking } from './hooks/useRouteTracking';

export type {
  ErrorDetails,
  ErrorBoundaryProps,
  ErrorBoundaryState,
  ErrorMonitoringConfig,
  ErrorMonitoringContextValue,
  ErrorMonitoringProviderProps,
} from './types';