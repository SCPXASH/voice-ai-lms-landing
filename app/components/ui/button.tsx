// filepath: app/components/ui/button.tsx
import React from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'default' | 'outline';
};

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'default',
  className = '',
  ...props
}) => {
  const base =
    'rounded-2xl px-6 py-3 font-medium transition-colors focus:outline-none';
  const variants = {
    default: 'bg-pink-500 hover:bg-pink-600 text-white shadow-lg',
    outline: 'border-2 border-blue-500 text-blue-600 hover:bg-blue-50',
  };
  return (
    <button
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};