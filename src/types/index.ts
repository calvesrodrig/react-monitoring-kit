import { ReactNode } from "react";

/**
 * Detailed information about an error captured by the Error Boundary.
 * Contains structured data about the error location, stack trace, and context.
 */
export type ErrorDetails = {
    /** Error message */
    message: string;
    
    /** Error name (e.g., TypeError, ReferenceError) */
    name: string;
    
    /** Full stack trace string */
    stack?: string;
    
    /** React component stack trace */
    componentStack: string | null | undefined;
    
    /** Timestamp when the error occurred */
    timestamp: Date;
    
    /** URL where the error happened */
    url: string;
    
    /** Browser user agent string */
    userAgent: string;
    
    /** Current route information (optional, requires route tracking) */
    route?: string;
    
    /** User ID for error attribution (optional) */
    userId?: string;
    
    /** Exact source file where the error occurred */
    sourceFile?: string;
    
    /** Line number where the error occurred */
    sourceLine?: number;
    
    /** Column number where the error occurred */
    sourceColumn?: number;
    
    /** Name of the React component that failed */
    componentName?: string;
    
    /** Filtered stack trace containing only user code (excludes node_modules) */
    userStack?: string[];
    
    /** Additional custom context data */
    additionalContext?: Record<string, any>;
}

/**
 * Props for the ErrorBoundary component.
 */
export type ErrorBoundaryProps = {
    /** Child components to be wrapped by the error boundary */
    children: ReactNode;
    
    /** Callback function invoked when an error is caught */
    onError?: (errorDetails: ErrorDetails) => void;
    
    /** Fallback UI to display when an error occurs */
    fallback?: ReactNode;
    
    /** Function to capture additional context data when an error occurs */
    captureContext?: () => Record<string, any>;
}

/**
 * Internal state for the ErrorBoundary component.
 */
export type ErrorBoundaryState = {
    /** Whether an error has been caught */
    hasError: boolean;
}

/**
 * Configuration options for the ErrorMonitoringProvider.
 */
export type ErrorMonitoringConfig = {
    /** Callback function invoked when an error is caught. Can be async. */
    onError?: (errorDetails: ErrorDetails) => void | Promise<void>;
    
    /** Fallback UI to display when an error occurs */
    fallback?: ReactNode;
    
    /** Whether to capture the current URL (default: true) */
    captureUrl?: boolean;
    
    /** Whether to capture the user agent string (default: true) */
    captureUserAgent?: boolean;
    
    /** Custom context data to include with every error */
    customContext?: Record<string, any>;
}

/**
 * Context value provided by ErrorMonitoringProvider.
 * Allows components to add/remove contextual information dynamically.
 */
export type ErrorMonitoringContextValue = {
    /** Current monitoring configuration */
    config?: ErrorMonitoringConfig;
    
    /** Add a custom context key-value pair */
    addContext: (key: string, value: any) => void;
    
    /** Remove a custom context key */
    removeContext: (key: string) => void;
}

/**
 * Props for the ErrorMonitoringProvider component.
 */
export type ErrorMonitoringProviderProps = {
    /** Child components to be wrapped by the error monitoring provider */
    children: ReactNode;
    
    /** Configuration options for error monitoring */
    config?: ErrorMonitoringConfig;
}