import { useState, useMemo } from 'react';
import { ChevronDown, Search, Theater } from 'lucide-react';
import { cn } from '@/lib/utils';
import { defaultScripts } from '@/data/mock';

interface ScriptSelectorProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

const ScriptSelector = ({ value, onChange, error }: ScriptSelectorProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredScripts = useMemo(() => {
    if (!searchQuery) return defaultScripts;
    return defaultScripts.filter(s =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.type.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const selectedScript = defaultScripts.find(s => s.name === value);

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-slate-300 mb-2">
        剧本名称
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
            <Theater className="w-5 h-5 text-gold-500" />
            {selectedScript ? (
              <div>
                <p className="text-slate-100">{selectedScript.name}</p>
                <p className="text-xs text-slate-500">
                  {selectedScript.type} · {selectedScript.minPlayers}-{selectedScript.maxPlayers}人
                </p>
              </div>
            ) : (
              <span className="text-slate-500">请选择剧本</span>
            )}
          </div>
          <ChevronDown className={cn(
            'w-5 h-5 text-slate-400 transition-transform duration-200',
            isOpen && 'rotate-180'
          )} />
        </button>

        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-mystery-800 border border-mystery-700 rounded-xl overflow-hidden shadow-card z-50 animate-fade-in">
            <div className="p-2 border-b border-mystery-700">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="搜索剧本..."
                  className="w-full pl-10 pr-4 py-2 bg-mystery-900 border border-mystery-700 rounded-lg text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:border-gold-500"
                  onClick={(e) => e.stopPropagation()}
                />
              </div>
            </div>
            <div className="max-h-60 overflow-y-auto">
              {filteredScripts.length > 0 ? (
                filteredScripts.map((script) => (
                  <button
                    key={script.id}
                    type="button"
                    onClick={() => {
                      onChange(script.name);
                      setIsOpen(false);
                      setSearchQuery('');
                    }}
                    className={cn(
                      'w-full px-4 py-3 text-left transition-colors duration-150 flex items-center gap-3',
                      value === script.name
                        ? 'bg-gold-500/10 text-gold-400'
                        : 'text-slate-300 hover:bg-mystery-700'
                    )}
                  >
                    <Theater className="w-4 h-4 flex-shrink-0" />
                    <div>
                      <p className="font-medium">{script.name}</p>
                      <p className="text-xs text-slate-500">
                        {script.type} · {script.minPlayers}-{script.maxPlayers}人
                      </p>
                    </div>
                  </button>
                ))
              ) : (
                <div className="px-4 py-6 text-center text-slate-500 text-sm">
                  未找到相关剧本
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      {error && (
        <p className="mt-1 text-sm text-crimson-500">{error}</p>
      )}
    </div>
  );
};

export default ScriptSelector;
