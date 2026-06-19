import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

type TagVariant = 'default' | 'gold' | 'red' | 'green' | 'blue' | 'orange';

interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: TagVariant;
  size?: 'sm' | 'md';
}

const Tag = forwardRef<HTMLSpanElement, TagProps>(
  ({ className, variant = 'default', size = 'md', ...props }, ref) => {
    const variants: Record<TagVariant, string> = {
      default: 'bg-mystery-700 text-slate-300',
      gold: 'bg-gold-500/20 text-gold-400 border border-gold-500/30',
      red: 'bg-crimson-500/20 text-crimson-500 border border-crimson-500/30',
      green: 'bg-green-500/20 text-green-400 border border-green-500/30',
      blue: 'bg-blue-500/20 text-blue-400 border border-blue-500/30',
      orange: 'bg-orange-500/20 text-orange-400 border border-orange-500/30',
    };

    const sizes = {
      sm: 'px-2 py-0.5 text-xs',
      md: 'px-3 py-1 text-sm',
    };

    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center font-medium rounded-full',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);

Tag.displayName = 'Tag';

export default Tag;
