import React from 'react';

interface SafetyCardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'default' | 'large' | 'small';
}

export function SafetyCard({ children, className = '', padding = 'default' }: SafetyCardProps) {
  const paddingStyles = {
    default: 'p-4',
    large: 'p-6',
    small: 'p-3'
  };
  
  return (
    <div className={`bg-white rounded-xl shadow-sm ${paddingStyles[padding]} ${className}`}>
      {children}
    </div>
  );
}
