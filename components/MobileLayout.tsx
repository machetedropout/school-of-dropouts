// Mobile-optimized layout wrapper

'use client'

import { ReactNode } from 'react';
import { useIsMobile, useIsTouch } from './ui/MobileOptimized';

interface MobileLayoutProps {
  children: ReactNode;
  className?: string;
}

export default function MobileLayout({ children, className = '' }: MobileLayoutProps) {
  const isMobile = useIsMobile();
  const isTouch = useIsTouch();

  return (
    <div className={`
      min-h-screen
      ${isMobile ? 'mobile-optimized' : ''}
      ${isTouch ? 'touch-device' : ''}
      ${className}
    `}>
      {children}
      
      {/* Mobile-specific elements */}
      {isMobile && (
        <>
          {/* Safe area for iOS devices */}
          <style jsx global>{`
            @supports (padding: max(0px)) {
              .mobile-safe-area {
                padding-left: max(16px, env(safe-area-inset-left));
                padding-right: max(16px, env(safe-area-inset-right));
                padding-bottom: max(16px, env(safe-area-inset-bottom));
              }
            }
          `}</style>
          
          {/* Viewport meta tag for proper mobile scaling */}
          <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5, user-scalable=yes" />
        </>
      )}
    </div>
  );
}