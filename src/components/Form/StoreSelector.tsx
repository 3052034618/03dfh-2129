import { useState } from 'react';
import { ChevronDown, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';
import { defaultStores } from '@/data/mock';

interface StoreSelectorProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

const StoreSelector = ({ value, onChange, error }: StoreSelectorProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectedStore = defaultStores.find(s => s.name === value);

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-slate-300 mb-2">
        门店
      </label>
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            'w-full px-4 py-3 bg-mystery-800 border rounded-xl text-left font-body transition-all duration-200 flex items-center justify-between',
            error
              ? 'border-crimson-500'
              : 'border-mystery-700 focus-within:border-gold-500 focus-within:shadow-gold-glow'
          )}
        >
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-gold-500" />
            {selectedStore ? (
              <div>
                <p className="text-slate-100">{selectedStore.name}</p>
                <p className="text-xs text-slate-500">{selectedStore.address}</p>
              </div>
            ) : (
              <span className="text-slate-500">请选择门店</span>
            )}
          </div>
          <ChevronDown className={cn(
            'w-5 h-5 text-slate-400 transition-transform duration-200',
            isOpen && 'rotate-180'
          )} />
        </button>

        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-mystery-800 border border-mystery-700 rounded-xl overflow-hidden shadow-card z-50 animate-fade-in">
            {defaultStores.map((store) => (
              <button
                key={store.id}
                type="button"
                onClick={() => {
                  onChange(store.name);
                  setIsOpen(false);
                }}
                className={cn(
                  'w-full px-4 py-3 text-left transition-colors duration-150 flex items-center gap-3',
                  value === store.name
                    ? 'bg-gold-500/10 text-gold-400'
                    : 'text-slate-300 hover:bg-mystery-700'
                )}
              >
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <div>
                  <p className="font-medium">{store.name}</p>
                  <p className="text-xs text-slate-500">{store.address}</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
      {error && (
        <p className="mt-1 text-sm text-crimson-500">{error}</p>
      )}
    </div>
  );
};

export default StoreSelector;
