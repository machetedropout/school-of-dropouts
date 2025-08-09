// Reusable error alert component for displaying errors

'use client'

import { useState } from 'react';
import { AlertCircle, X, RefreshCw, MessageCircle } from 'lucide-react';
import { Button } from './ui';
import { AppError, RecoveryAction } from '@/lib/error-handling/error-types';

interface ErrorAlertProps {
  error: AppError | string;
  onDismiss?: () => void;
  onRetry?: () => void;
  showRetry?: boolean;
  showSupport?: boolean;
  className?: string;
}

export default function ErrorAlert({
  error,
  onDismiss,
  onRetry,
  showRetry = true,
  showSupport = true,
  className = ''
}: ErrorAlertProps) {
  const [isDismissed, setIsDismissed] = useState(false);

  if (isDismissed) return null;

  const errorObj = typeof error === 'string' 
    ? { userMessage: error, code: 'GENERIC_ERROR', message: error, timestamp: new Date() }
    : error;

  const handleDismiss = () => {
    setIsDismissed(true);
    onDismiss?.();
  };

  const handleRetry = () => {
    onRetry?.();
  };

  const handleSupport = () => {
    const message = `I need help with an error: ${errorObj.userMessage} (Code: ${errorObj.code})`;
    window.open(`https://wa.me/26771234567?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className={`
      bg-red-50 border border-red-200 rounded-lg p-4 
      ${className}
    `}>
      <div className="flex items-start">
        <AlertCircle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
        
        <div className="ml-3 flex-1">
          <h3 className="text-sm font-medium text-red-800">
            Error
          </h3>
          <p className="text-sm text-red-700 mt-1">
            {errorObj.userMessage}
          </p>
          
          {/* Recovery Actions */}
          {(errorObj.recoveryActions || showRetry || showSupport) && (
            <div className="mt-3 flex flex-wrap gap-2">
              {/* Custom recovery actions */}
              {errorObj.recoveryActions?.map((action, index) => (
                <Button
                  key={index}
                  variant={action.type === 'primary' ? 'primary' : 'secondary'}
                  size="sm"
                  onClick={action.action}
                >
                  {action.label}
                </Button>
              ))}
              
              {/* Default retry action */}
              {showRetry && onRetry && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleRetry}
                >
                  <RefreshCw className="w-3 h-3 mr-1" />
                  Try Again
                </Button>
              )}
              
              {/* Support action */}
              {showSupport && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleSupport}
                >
                  <MessageCircle className="w-3 h-3 mr-1" />
                  Get Help
                </Button>
              )}
            </div>
          )}
          
          {/* Error details for development */}
          {process.env.NODE_ENV === 'development' && (
            <details className="mt-3">
              <summary className="text-xs text-red-600 cursor-pointer">
                Error Details (Development)
              </summary>
              <pre className="text-xs text-red-600 mt-2 bg-red-100 p-2 rounded overflow-auto">
                {JSON.stringify(errorObj, null, 2)}
              </pre>
            </details>
          )}
        </div>
        
        {/* Dismiss button */}
        {onDismiss && (
          <button
            onClick={handleDismiss}
            className="ml-3 flex-shrink-0 text-red-400 hover:text-red-600"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

// Success alert variant
interface SuccessAlertProps {
  message: string;
  onDismiss?: () => void;
  className?: string;
}

export const SuccessAlert = ({ message, onDismiss, className = '' }: SuccessAlertProps) => {
  const [isDismissed, setIsDismissed] = useState(false);

  if (isDismissed) return null;

  const handleDismiss = () => {
    setIsDismissed(true);
    onDismiss?.();
  };

  return (
    <div className={`
      bg-green-50 border border-green-200 rounded-lg p-4 
      ${className}
    `}>
      <div className="flex items-start">
        <div className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0">
          ✓
        </div>
        
        <div className="ml-3 flex-1">
          <p className="text-sm text-green-700">
            {message}
          </p>
        </div>
        
        {onDismiss && (
          <button
            onClick={handleDismiss}
            className="ml-3 flex-shrink-0 text-green-400 hover:text-green-600"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};

// Warning alert variant
interface WarningAlertProps {
  message: string;
  onDismiss?: () => void;
  className?: string;
}

export const WarningAlert = ({ message, onDismiss, className = '' }: WarningAlertProps) => {
  const [isDismissed, setIsDismissed] = useState(false);

  if (isDismissed) return null;

  const handleDismiss = () => {
    setIsDismissed(true);
    onDismiss?.();
  };

  return (
    <div className={`
      bg-yellow-50 border border-yellow-200 rounded-lg p-4 
      ${className}
    `}>
      <div className="flex items-start">
        <div className="w-5 h-5 text-yellow-500 mt-0.5 flex-shrink-0">
          ⚠
        </div>
        
        <div className="ml-3 flex-1">
          <p className="text-sm text-yellow-700">
            {message}
          </p>
        </div>
        
        {onDismiss && (
          <button
            onClick={handleDismiss}
            className="ml-3 flex-shrink-0 text-yellow-400 hover:text-yellow-600"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};