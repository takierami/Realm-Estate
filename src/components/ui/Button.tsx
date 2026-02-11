import { ButtonHTMLAttributes, forwardRef } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'accent';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  magnetic?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      magnetic = false,
      disabled,
      ...props
    },
    ref
  ) => {
    const variants = {
      primary:
        'bg-[var(--color-obsidian)] text-[var(--color-alabaster)] hover:bg-[var(--color-slate)] border border-transparent',
      secondary:
        'bg-[var(--color-mist)] text-[var(--color-obsidian)] hover:bg-[var(--color-border)] border border-transparent',
      outline:
        'bg-transparent border border-[var(--color-border)] text-[var(--color-obsidian)] hover:bg-[var(--color-mist)]',
      ghost:
        'bg-transparent text-[var(--color-obsidian)] hover:bg-[var(--color-mist)] border border-transparent',
      accent:
        'bg-[var(--color-gold)] text-[var(--color-obsidian)] hover:bg-[var(--color-bronze)] border border-transparent',
    };

    const sizes = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-3 text-base',
      lg: 'px-8 py-4 text-lg',
    };

    const MotionButton = motion.button;

    return (
      <MotionButton
        ref={ref}
        className={cn(
          'relative inline-flex items-center justify-center gap-2',
          'font-medium transition-all duration-300',
          'rounded-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2',
          'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
          variants[variant],
          sizes[size],
          className
        )}
        whileHover={
          !disabled && !isLoading
            ? { scale: magnetic ? 1.05 : 1.02 }
            : undefined
        }
        whileTap={!disabled && !isLoading ? { scale: 0.98 } : undefined}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <>
            <svg
              className="animate-spin h-5 w-5"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span>Loading...</span>
          </>
        ) : (
          children
        )}
      </MotionButton>
    );
  }
);

Button.displayName = 'Button';
