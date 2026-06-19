import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', fullWidth, ...props }, ref) => {
    const baseStyles = 'font-body font-medium rounded-xl transition-all duration-200 inline-flex items-center justify-center gap-2 active:scale-[0.98]';

    const variants: Record<ButtonVariant, string> = {
      primary: 'bg-gradient-to-r from-gold-500 to-gold-600 text-mystery-950 hover:shadow-gold-glow hover:-translate-y-0.5',
      secondary: 'bg-mystery-800 text-slate-100 hover:bg-mystery-700 border border-mystery-700',
      ghost: 'bg-transparent text-slate-300 hover:bg-mystery-800 hover:text-slate-100',
      danger: 'bg-crimson-500 text-white hover:bg-crimson-600',
    };

    const sizes: Record<ButtonSize, string> = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-3 text-base',
      lg: 'px-8 py-4 text-lg',
    };

    return (
      <button
        ref={ref}
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          fullWidth && 'w-full',
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';

export default Button;
