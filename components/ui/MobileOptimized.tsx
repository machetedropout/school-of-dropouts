// Mobile optimization utilities and components

'use client'

import { useState, useEffect, ReactNode } from 'react';

// Hook to detect mobile devices
export const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);

    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  return isMobile;
};

// Hook to detect touch devices
export const useIsTouch = () => {
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  return isTouch;
};

// Progressive loading component
interface ProgressiveImageProps {
  src: string;
  alt: string;
  className?: string;
  placeholder?: string;
}

export const ProgressiveImage = ({ src, alt, className = '', placeholder }: ProgressiveImageProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isError, setIsError] = useState(false);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {!isLoaded && !isError && (
        <div className="absolute inset-0 skeleton" />
      )}
      <img
        src={src}
        alt={alt}
        className={`transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-0'} ${className}`}
        onLoad={() => setIsLoaded(true)}
        onError={() => setIsError(true)}
        loading="lazy"
      />
      {isError && placeholder && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 text-gray-500">
          {placeholder}
        </div>
      )}
    </div>
  );
};

// Mobile-optimized modal
interface MobileModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  title?: string;
}

export const MobileModal = ({ isOpen, onClose, children, title }: MobileModalProps) => {
  const isMobile = useIsMobile();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div 
        className="absolute inset-0 bg-black bg-opacity-50 mobile-menu-overlay"
        onClick={onClose}
      />
      <div className={`
        relative bg-white rounded-t-2xl sm:rounded-2xl w-full max-w-2xl mx-4 
        ${isMobile ? 'max-h-[90vh]' : 'max-h-[80vh]'} 
        overflow-hidden
      `}>
        {title && (
          <div className="flex items-center justify-between p-4 border-b">
            <h2 className="text-lg font-semibold">{title}</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full touch-target"
            >
              ✕
            </button>
          </div>
        )}
        <div className="overflow-y-auto mobile-scroll p-4">
          {children}
        </div>
      </div>
    </div>
  );
};

// Touch-friendly button wrapper
interface TouchButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}

export const TouchButton = ({ children, onClick, className = '', disabled }: TouchButtonProps) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        touch-target mobile-tap-highlight transition-all duration-200
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'active:scale-95'}
        ${className}
      `}
    >
      {children}
    </button>
  );
};

// Mobile-optimized form input
interface MobileInputProps {
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  autoComplete?: string;
}

export const MobileInput = ({ 
  type = 'text', 
  placeholder, 
  value, 
  onChange, 
  className = '',
  autoComplete
}: MobileInputProps) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      autoComplete={autoComplete}
      className={`
        form-input-mobile w-full px-4 py-3 border border-gray-300 rounded-lg
        focus:outline-none focus:ring-2 focus:ring-sod-red focus:border-transparent
        ${className}
      `}
    />
  );
};

// Skeleton loading components
export const SkeletonCard = () => (
  <div className="p-6 border border-gray-200 rounded-lg">
    <div className="skeleton-title" />
    <div className="skeleton-text" />
    <div className="skeleton-text" />
    <div className="skeleton h-10 w-32 mt-4" />
  </div>
);

export const SkeletonList = ({ count = 3 }: { count?: number }) => (
  <div className="space-y-4">
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className="flex items-center space-x-4">
        <div className="skeleton w-12 h-12 rounded-full" />
        <div className="flex-1">
          <div className="skeleton h-4 w-3/4 mb-2" />
          <div className="skeleton h-3 w-1/2" />
        </div>
      </div>
    ))}
  </div>
);

// Mobile navigation helper
export const MobileNavigation = ({ 
  isOpen, 
  onClose, 
  children 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  children: ReactNode; 
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <div className={`
      fixed inset-0 z-40 transform transition-transform duration-300 ease-in-out
      ${isOpen ? 'translate-x-0' : 'translate-x-full'}
      md:hidden
    `}>
      <div 
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      />
      <div className="absolute right-0 top-0 h-full w-80 bg-white shadow-xl overflow-y-auto mobile-scroll">
        <div className="p-4">
          <button
            onClick={onClose}
            className="mb-4 p-2 hover:bg-gray-100 rounded-full touch-target ml-auto block"
          >
            ✕
          </button>
          {children}
        </div>
      </div>
    </div>
  );
};

// Responsive container with mobile padding
interface ResponsiveContainerProps {
  children: ReactNode;
  className?: string;
}

export const ResponsiveContainer = ({ children, className = '' }: ResponsiveContainerProps) => {
  return (
    <div className={`px-4 sm:px-6 lg:px-8 ${className}`}>
      <div className="max-w-7xl mx-auto">
        {children}
      </div>
    </div>
  );
};

// Mobile-optimized sticky element
interface StickyMobileProps {
  children: ReactNode;
  className?: string;
  offset?: number;
}

export const StickyMobile = ({ children, className = '', offset = 0 }: StickyMobileProps) => {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > offset);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [offset]);

  return (
    <div className={`
      transition-all duration-200
      ${isSticky ? 'sticky top-0 z-30 shadow-md' : ''}
      ${className}
    `}>
      {children}
    </div>
  );
};