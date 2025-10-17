import { useRef } from "react";
import { ErrorDetails, ErrorMonitoringProviderProps } from "../types";
import { ErrorMonitoringContext } from "../hooks/useErrorMonitoring";
import ErrorBoundary from "../core/ErrorBoundary";

export const ErrorMonitoringProvider: React.FC<ErrorMonitoringProviderProps> = ({
    children, config
}) => {
    const contextRef = useRef<Record<string, any>>(config?.customContext || {});

    const addContext = (key: string, value: any) => {
        contextRef.current[key] = value;
    }

    const removeContext = (key: string) => {
        delete contextRef.current[key];
    }

    const captureContext = () => {
        return {
            ...contextRef.current,
        }
    }

    const handleError = (errorDetails: ErrorDetails) => {
        if (config?.onError) {
            config.onError(errorDetails);
        }
    }

    return (
        <ErrorMonitoringContext.Provider value={{ config, addContext, removeContext }}>
            <ErrorBoundary
                onError={handleError}
                fallback={config?.fallback}
                captureContext={captureContext}
            >
                {children}
            </ErrorBoundary>
        </ErrorMonitoringContext.Provider>
    )
}