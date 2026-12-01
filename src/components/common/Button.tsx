import React from 'react';
import { NavLink } from 'react-router-dom';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  external?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  onClick,
  type = 'button',
  className = '',
  icon,
  disabled = false,
  external = false,
}) => {
  const baseClasses =
    'inline-flex items-center justify-center font-medium transition-all duration-200 rounded focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2';

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs tracking-wider uppercase',
    md: 'px-5 py-2.5 text-sm tracking-wide',
    lg: 'px-7 py-3.5 text-base tracking-wide',
  };

  const variantClasses = {
    primary:
      'bg-gold text-navy font-semibold hover:bg-gold-hover shadow-subtle hover:shadow-gold focus:ring-offset-ivory',
    secondary:
      'bg-navy text-ivory hover:bg-navy-surface border border-navy-border hover:border-gold/50 shadow-sm focus:ring-offset-ivory',
    outline:
      'bg-transparent text-navy border border-navy/30 hover:border-navy hover:bg-navy/5 focus:ring-offset-ivory',
    ghost:
      'bg-transparent text-gold hover:text-navy hover:bg-gold/10 focus:ring-offset-ivory',
  };

  const combinedClasses = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${
    disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
  } ${className}`;

  if (to) {
    return (
      <NavLink to={to} className={combinedClasses}>
        <span>{children}</span>
        {icon && <span className="ml-2">{icon}</span>}
      </NavLink>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={combinedClasses}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
      >
        <span>{children}</span>
        {icon && <span className="ml-2">{icon}</span>}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedClasses}
    >
      <span>{children}</span>
      {icon && <span className="ml-2">{icon}</span>}
    </button>
  );
};
