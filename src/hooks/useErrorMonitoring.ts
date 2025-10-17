import { createContext, useContext } from "react";
import { ErrorMonitoringContextValue } from "../types";

export const ErrorMonitoringContext = createContext<ErrorMonitoringContextValue | null>(null)

export const useErrorMonitoring = () => {
    const context = useContext(ErrorMonitoringContext);
    if (!context) {
        throw new Error('useErrorMonitoring deve ser usado dentro de ErrorMonitoringProvider')
    }

    return context
}