import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'gold' | 'navy' | 'slate' | 'neutral';
  size?: 'sm' | 'md';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'gold',
  size = 'md',
  className = '',
}) => {
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-[10px] tracking-wider uppercase font-semibold',
    md: 'px-2.5 py-1 text-xs tracking-wide font-medium',
  };

  const variantClasses = {
    gold: 'bg-gold-subtle text-navy border border-gold/40',
    navy: 'bg-navy text-ivory border border-navy-border',
    slate: 'bg-slate-muted/10 text-slate-dark border border-slate-muted/20',
    neutral: 'bg-ivory-dark/60 text-navy border border-slate-muted/15',
  };

  return (
    <span
      className={`inline-flex items-center rounded ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
