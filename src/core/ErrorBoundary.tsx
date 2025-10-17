import { Component, ErrorInfo, ReactNode } from "react";
import { ErrorBoundaryProps, ErrorBoundaryState, ErrorDetails } from "../types";

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
    constructor(props: ErrorBoundaryProps) {
        super(props);
        this.state = { hasError: false }
    }

    static getDerivedStateFromError(): ErrorBoundaryState {
        return { hasError: true }
    }

    private parseStackLine(line: string): { file: string; line: number; column: number } | null {
        // Firefox/Safari: getTableData@http://localhost:5173/src/file.tsx:48:9
        const firefoxMatch = line.match(/@(.+):(\d+):(\d+)/);
        if (firefoxMatch) {
            return {
                file: firefoxMatch[1],
                line: parseInt(firefoxMatch[2]),
                column: parseInt(firefoxMatch[3])
            };
        }

        // Chrome: at getTableData (http://localhost:5173/src/file.tsx:48:9)
        const chromeMatch = line.match(/\((.+):(\d+):(\d+)\)/);
        if (chromeMatch) {
            return {
                file: chromeMatch[1],
                line: parseInt(chromeMatch[2]),
                column: parseInt(chromeMatch[3])
            };
        }

        // Chrome (formato alternativo): at http://localhost:5173/src/file.tsx:48:9
        const chromeAltMatch = line.match(/at (.+):(\d+):(\d+)/);
        if (chromeAltMatch) {
            return {
                file: chromeAltMatch[1],
                line: parseInt(chromeAltMatch[2]),
                column: parseInt(chromeAltMatch[3])
            };
        }

        return null;
    }

    private extractUserStack(stack?: string): string[] {
        if (!stack) return [];
        
        return stack
            .split('\n')
            .filter(line => {
                if (!line.trim()) return false;
                if (line.includes('node_modules')) return false;
                if (line.includes('webpack')) return false;
                if (line.includes('__require')) return false;
                
                return true;
            })
            .slice(0, 5);
    }

    private extractComponentName(componentStack?: string | null): string | undefined {
        if (!componentStack) return undefined;
        
        const firstLine = componentStack.trim().split('\n')[0];
        const match = firstLine.match(/^(\w+)/);
        
        return match ? match[1] : undefined;
    }

    private extractErrorDetails(error: Error, errorInfo: ErrorInfo): ErrorDetails {
        const userStack = this.extractUserStack(error.stack);
        
        let sourceInfo: { file: string; line: number; column: number } | null = null;
        
        for (const line of userStack) {
            sourceInfo = this.parseStackLine(line);
            if (sourceInfo) break;
        }

        const componentName = this.extractComponentName(errorInfo.componentStack);

        const errorDetails: ErrorDetails = {
            message: error.message,
            name: error.name,
            stack: error.stack,
            componentStack: errorInfo.componentStack,
            sourceFile: sourceInfo?.file,
            sourceLine: sourceInfo?.line,
            sourceColumn: sourceInfo?.column,
            componentName,
            userStack,
            timestamp: new Date(),
            url: window?.location?.href,
            userAgent: navigator?.userAgent,
            additionalContext: {
                ...(this.props.captureContext?.() || {}),
            }
        }

        return errorDetails
    }

    componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
        try {
            const errorDetails = this.extractErrorDetails(error, errorInfo);
            if (this.props.onError) {
                this.props.onError(errorDetails)
            }
        } catch (callbackError) {
            console.error('Erro ao processar callback onError:', callbackError);
        }
    }

    render(): ReactNode {
        if (this.state.hasError) {
            return this.props.fallback || null
        }

        return this.props.children
    }
}

export default ErrorBoundary