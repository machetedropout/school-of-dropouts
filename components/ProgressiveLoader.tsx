// Progressive loading component for slow connections

'use client'

import { useState, useEffect, ReactNode } from 'react';
import { LoadingSpinner, SkeletonCard } from './ui';

interface ProgressiveLoaderProps {
  children: ReactNode;
  fallback?: ReactNode;
  delay?: number;
  timeout?: number;
}

export default function ProgressiveLoader({ 
  children, 
  fallback, 
  delay = 100, 
  timeout = 5000 
}: ProgressiveLoaderProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [showFallback, setShowFallback] = useState(false);
  const [hasTimedOut, setHasTimedOut] = useState(false);

  useEffect(() => {
    // Show fallback after delay
    const delayTimer = setTimeout(() => {
      setShowFallback(true);
    }, delay);

    // Set timeout for loading
    const timeoutTimer = setTimeout(() => {
      setHasTimedOut(true);
      setIsLoading(false);
    }, timeout);

    // Simulate content loading (in real app, this would be actual loading)
    const loadTimer = setTimeout(() => {
      setIsLoading(false);
    }, Math.random() * 2000 + 500); // Random delay between 500ms-2.5s

    return () => {
      clearTimeout(delayTimer);
      clearTimeout(timeoutTimer);
      clearTimeout(loadTimer);
    };
  }, [delay, timeout]);

  if (hasTimedOut) {
    return (
      <div className="text-center py-8">
        <div className="text-gray-600 mb-4">
          Content is taking longer than expected to load.
        </div>
        <button 
          onClick={() => window.location.reload()}
          className="text-sod-red hover:text-red-700 underline"
        >
          Try refreshing the page
        </button>
      </div>
    );
  }

  if (isLoading && showFallback) {
    return fallback || <SkeletonCard />;
  }

  if (isLoading) {
    return <LoadingSpinner size="sm" />;
  }

  return <>{children}</>;
}

// Hook to detect slow connections
export const useSlowConnection = () => {
  const [isSlowConnection, setIsSlowConnection] = useState(false);

  useEffect(() => {
    // Check if Network Information API is available
    if ('connection' in navigator) {
      const connection = (navigator as any).connection;
      
      const checkConnection = () => {
        // Consider 2G or slow-2g as slow connections
        const slowTypes = ['slow-2g', '2g'];
        setIsSlowConnection(
          slowTypes.includes(connection.effectiveType) || 
          connection.downlink < 1.5 // Less than 1.5 Mbps
        );
      };

      checkConnection();
      connection.addEventListener('change', checkConnection);

      return () => {
        connection.removeEventListener('change', checkConnection);
      };
    }
  }, []);

  return isSlowConnection;
};

// Component for slow connection optimization
interface SlowConnectionOptimizerProps {
  children: ReactNode;
  lightVersion?: ReactNode;
}

export const SlowConnectionOptimizer = ({ 
  children, 
  lightVersion 
}: SlowConnectionOptimizerProps) => {
  const isSlowConnection = useSlowConnection();

  if (isSlowConnection && lightVersion) {
    return <>{lightVersion}</>;
  }

  return <>{children}</>;
};