// Section component for consistent spacing and layout

import { ReactNode } from 'react';
import Container from './Container';

interface SectionProps {
  children: ReactNode;
  className?: string;
  containerSize?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  padding?: 'sm' | 'md' | 'lg' | 'xl';
  background?: 'white' | 'gray' | 'transparent';
}

export default function Section({ 
  children, 
  className = '',
  containerSize = 'lg',
  padding = 'lg',
  background = 'transparent'
}: SectionProps) {
  const paddingClasses = {
    sm: 'py-8',
    md: 'py-12',
    lg: 'py-16 lg:py-20',
    xl: 'py-20 lg:py-24'
  };

  const backgroundClasses = {
    white: 'bg-white',
    gray: 'bg-gray-50',
    transparent: ''
  };

  const classes = `
    ${paddingClasses[padding]}
    ${backgroundClasses[background]}
    ${className}
  `.trim();

  return (
    <section className={classes}>
      <Container size={containerSize}>
        {children}
      </Container>
    </section>
  );
}