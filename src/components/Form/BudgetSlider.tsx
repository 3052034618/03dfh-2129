import { useState, useCallback } from 'react';
import { Wallet } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BudgetSliderProps {
  minValue: number;
  maxValue: number;
  onChange: (min: number, max: number) => void;
  min?: number;
  max?: number;
  step?: number;
  error?: string;
}

const BudgetSlider = ({
  minValue,
  maxValue,
  onChange,
  min = 50,
  max = 2000,
  step = 50,
  error,
}: BudgetSliderProps) => {
  const [activeThumb, setActiveThumb] = useState<'min' | 'max' | null>(null);

  const percent = useCallback((value: number) => {
    return ((value - min) / (max - min)) * 100;
  }, [min, max]);

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newMin = Math.min(Number(e.target.value), maxValue - step);
    onChange(newMin, maxValue);
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newMax = Math.max(Number(e.target.value), minValue + step);
    onChange(minValue, newMax);
  };

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-slate-300 mb-3">
        预算区间
      </label>
      <div className={cn(
        'p-5 rounded-xl border',
        error ? 'border-crimson-500' : 'border-mystery-700 bg-mystery-800'
      )}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Wallet className="w-5 h-5 text-gold-500" />
            <span className="text-slate-400 text-sm">预算范围</span>
          </div>
          <div className="font-display text-xl text-gold-400">
            ¥{minValue} - ¥{maxValue}
          </div>
        </div>

        <div className="relative h-2 py-4">
          <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 bg-mystery-700 rounded-full" />
          <div
            className="absolute top-1/2 h-1.5 -translate-y-1/2 bg-gradient-to-r from-gold-500 to-gold-400 rounded-full"
            style={{
              left: `${percent(minValue)}%`,
              right: `${100 - percent(maxValue)}%`,
            }}
          />

          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={minValue}
            onChange={handleMinChange}
            onMouseDown={() => setActiveThumb('min')}
            onMouseUp={() => setActiveThumb(null)}
            onTouchStart={() => setActiveThumb('min')}
            onTouchEnd={() => setActiveThumb(null)}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            style={{ zIndex: minValue > max - step ? 20 : 10 }}
          />
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={maxValue}
            onChange={handleMaxChange}
            onMouseDown={() => setActiveThumb('max')}
            onMouseUp={() => setActiveThumb(null)}
            onTouchStart={() => setActiveThumb('max')}
            onTouchEnd={() => setActiveThumb(null)}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            style={{ zIndex: maxValue < min + step ? 20 : 10 }}
          />

          <div
            className={cn(
              'absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-gold-500 border-2 border-mystery-900 transition-shadow duration-200 cursor-pointer z-20',
              activeThumb === 'min' && 'shadow-gold-glow scale-110'
            )}
            style={{ left: `${percent(minValue)}%` }}
          />
          <div
            className={cn(
              'absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-gold-500 border-2 border-mystery-900 transition-shadow duration-200 cursor-pointer z-20',
              activeThumb === 'max' && 'shadow-gold-glow scale-110'
            )}
            style={{ left: `${percent(maxValue)}%` }}
          />
        </div>

        <div className="flex justify-between text-xs text-slate-500 mt-2">
          <span>¥{min}</span>
          <span>¥{max}</span>
        </div>
      </div>
      {error && (
        <p className="mt-2 text-sm text-crimson-500">{error}</p>
      )}
    </div>
  );
};

export default BudgetSlider;
