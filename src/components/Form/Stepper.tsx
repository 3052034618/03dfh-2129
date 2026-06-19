import { Minus, Plus, Users } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  error?: string;
}

const Stepper = ({ value, onChange, min = 1, max = 30, error }: StepperProps) => {
  const handleDecrease = () => {
    if (value > min) {
      onChange(value - 1);
    }
  };

  const handleIncrease = () => {
    if (value < max) {
      onChange(value + 1);
    }
  };

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-slate-300 mb-2">
        玩家人数
      </label>
      <div className={cn(
        'flex items-center gap-4 px-4 py-3 bg-mystery-800 border rounded-xl',
        error ? 'border-crimson-500' : 'border-mystery-700'
      )}>
        <Users className="w-5 h-5 text-gold-500 flex-shrink-0" />
        <button
          type="button"
          onClick={handleDecrease}
          disabled={value <= min}
          className={cn(
            'w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200',
            value <= min
              ? 'bg-mystery-900 text-slate-600 cursor-not-allowed'
              : 'bg-mystery-700 text-slate-300 hover:bg-mystery-600 hover:text-white'
          )}
        >
          <Minus className="w-5 h-5" />
        </button>
        <span className="flex-1 text-center font-display text-2xl text-gold-400">
          {value}
          <span className="text-sm text-slate-500 font-body ml-1">人</span>
        </span>
        <button
          type="button"
          onClick={handleIncrease}
          disabled={value >= max}
          className={cn(
            'w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200',
            value >= max
              ? 'bg-mystery-900 text-slate-600 cursor-not-allowed'
              : 'bg-mystery-700 text-slate-300 hover:bg-mystery-600 hover:text-white'
          )}
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>
      {error && (
        <p className="mt-1 text-sm text-crimson-500">{error}</p>
      )}
    </div>
  );
};

export default Stepper;
