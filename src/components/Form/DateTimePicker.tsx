import { Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DateTimePickerProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  min?: string;
  error?: string;
}

const DateTimePicker = ({ label, value, onChange, min, error }: DateTimePickerProps) => {
  const formatForInput = (isoString: string): string => {
    if (!isoString) return '';
    const date = new Date(isoString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day}T${hours}:${minutes}`;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    if (inputValue) {
      const date = new Date(inputValue);
      onChange(date.toISOString());
    } else {
      onChange('');
    }
  };

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-slate-300 mb-2">
        {label}
      </label>
      <div className="relative">
        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gold-500" />
        <input
          type="datetime-local"
          value={formatForInput(value)}
          min={min ? formatForInput(min) : undefined}
          onChange={handleChange}
          className={cn(
            'w-full pl-12 pr-4 py-3 bg-mystery-800 border rounded-xl text-slate-100 font-body',
            'transition-all duration-200 focus:outline-none',
            '[color-scheme:dark]',
            error
              ? 'border-crimson-500'
              : 'border-mystery-700 focus:border-gold-500 focus:shadow-gold-glow'
          )}
        />
      </div>
      {error && (
        <p className="mt-1 text-sm text-crimson-500">{error}</p>
      )}
    </div>
  );
};

export default DateTimePicker;
