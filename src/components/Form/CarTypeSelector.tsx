import { Car, CarFront, Truck, Bus, CircleDot } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { CarType } from '@/types';
import { carTypeOptions } from '@/data/mock';

interface CarTypeSelectorProps {
  value: CarType[];
  onChange: (value: CarType[]) => void;
  error?: string;
}

const iconMap: Record<string, React.ElementType> = {
  sedan: Car,
  suv: CarFront,
  mpv: CircleDot,
  van: Truck,
  minibus: Bus,
};

const CarTypeSelector = ({ value, onChange, error }: CarTypeSelectorProps) => {
  const toggleType = (type: CarType) => {
    if (value.includes(type)) {
      onChange(value.filter(t => t !== type));
    } else {
      onChange([...value, type]);
    }
  };

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-slate-300 mb-3">
        可接受车型
      </label>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {carTypeOptions.map((option) => {
          const Icon = iconMap[option.value];
          const isSelected = value.includes(option.value);
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => toggleType(option.value)}
              className={cn(
                'p-4 rounded-xl border-2 transition-all duration-200 flex flex-col items-center gap-2',
                isSelected
                  ? 'border-gold-500 bg-gold-500/10 text-gold-400 shadow-gold-glow'
                  : 'border-mystery-700 bg-mystery-800 text-slate-400 hover:border-mystery-600 hover:text-slate-300'
              )}
            >
              <Icon className="w-6 h-6" />
              <span className="text-sm font-medium">{option.label}</span>
              <span className="text-xs text-slate-500">{option.seats}</span>
            </button>
          );
        })}
      </div>
      {error && (
        <p className="mt-2 text-sm text-crimson-500">{error}</p>
      )}
    </div>
  );
};

export default CarTypeSelector;
