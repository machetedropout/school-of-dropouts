// Error boundary component for catching and handling React errors

'use client'

import React, { Component, ReactNode } from 'react';
import { Button, Card } from './ui';
import { AlertCircle, RefreshCw, Home, MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '@/utils/constants';

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
  errorId?: string;
}

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: React.ComponentType<{ error: Error; retry: () => void; errorId: string }>;
  onError?: (error: Error, errorInfo: any) => void;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    const errorId = `error_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    return {
      hasError: true,
      error,
      errorId
    };
  }

  componentDidCatch(error: Error, errorInfo: any) {
    // Log error to monitoring service
    console.error('Error Boundary caught an error:', error, errorInfo);
    
    // Call custom error handler if provided
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }

    // In production, send error to monitoring service
    this.logErrorToService(error, errorInfo);
  }

  logErrorToService = (error: Error, errorInfo: any) => {
    // In production, integrate with error monitoring service like Sentry
    const errorData = {
      message: error.message,
      stack: error.stack,
      componentStack: errorInfo.componentStack,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      url: window.location.href,
      errorId: this.state.errorId
    };

    console.log('Error logged:', errorData);
    // Example: Sentry.captureException(error, { extra: errorData });
  };

  retry = () => {
    this.setState({ hasError: false, error: undefined, errorId: undefined });
  };

  render() {
    if (this.state.hasError && this.state.error) {
      // Use custom fallback if provided
      if (this.props.fallback) {
        const FallbackComponent = this.props.fallback;
        return (
          <FallbackComponent 
            error={this.state.error} 
            retry={this.retry}
            errorId={this.state.errorId || 'unknown'}
          />
        );
      }

      // Default error UI
      return <DefaultErrorFallback 
        error={this.state.error} 
        retry={this.retry}
        errorId={this.state.errorId || 'unknown'}
      />;
    }

    return this.props.children;
  }
}

// Default error fallback component
interface DefaultErrorFallbackProps {
  error: Error;
  retry: () => void;
  errorId: string;
}

const DefaultErrorFallback: React.FC<DefaultErrorFallbackProps> = ({ error, retry, errorId }) => {
  const isDevelopment = process.env.NODE_ENV === 'development';

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
      <Card className="max-w-lg w-full text-center">
        <div className="mb-6">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-red-500" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Oops! Something went wrong
          </h1>
          <p className="text-gray-600">
            We encountered an unexpected error. Don't worry, our team has been notified.
          </p>
        </div>

        {isDevelopment && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-left">
            <h3 className="font-semibold text-red-800 mb-2">Error Details (Development)</h3>
            <p className="text-sm text-red-700 font-mono break-all">
              {error.message}
            </p>
            <p className="text-xs text-red-600 mt-2">
              Error ID: {errorId}
            </p>
          </div>
        )}

        <div className="space-y-3">
          <Button
            variant="primary"
            onClick={retry}
            className="w-full"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Try Again
          </Button>

          <div className="flex flex-col sm:flex-row gap-2">
            <Button
              variant="secondary"
              onClick={() => window.location.href = '/'}
              className="flex-1"
            >
              <Home className="w-4 h-4 mr-2" />
              Go Home
            </Button>

            <a
              href={`https://wa.me/${COMPANY_INFO.whatsapp.replace(/\D/g, '')}?text=I encountered an error (ID: ${errorId})`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1"
            >
              <Button variant="outline" className="w-full">
                <MessageCircle className="w-4 h-4 mr-2" />
                Get Help
              </Button>
            </a>
          </div>
        </div>

        <div className="mt-6 text-sm text-gray-500">
          <p>Error ID: {errorId}</p>
          <p>If the problem persists, please contact our support team.</p>
        </div>
      </Card>
    </div>
  );
};

export default ErrorBoundary;