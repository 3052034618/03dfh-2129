import { InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-slate-300 mb-2">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={cn(
            'w-full px-4 py-3 bg-mystery-800 border border-mystery-700 rounded-xl text-slate-100 placeholder-slate-500 font-body',
            'transition-all duration-200 focus:outline-none focus:border-gold-500 focus:shadow-gold-glow',
            error && 'border-crimson-500 focus:border-crimson-500 focus:shadow-none',
            className
          )}
          {...props}
        />
        {error && (
          <p className="mt-1 text-sm text-crimson-500">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
