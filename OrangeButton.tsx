import React from 'react';

interface OrangeButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'outline';
  size?: 'default' | 'large';
  className?: string;
  disabled?: boolean;
}

export function OrangeButton({ 
  children, 
  onClick, 
  variant = 'primary', 
  size = 'default',
  className = '',
  disabled = false
}: OrangeButtonProps) {
  const baseStyles = 'rounded-lg transition-all duration-200 font-medium';
  
  const variantStyles = {
    primary: 'bg-primary-orange text-white hover:opacity-90 active:scale-[0.98]',
    outline: 'border-2 border-primary-orange text-primary-orange bg-white hover:bg-primary-orange hover:text-white'
  };
  
  const sizeStyles = {
    default: 'px-6 py-3',
    large: 'px-8 py-4'
  };
  
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      {children}
    </button>
  );
}
