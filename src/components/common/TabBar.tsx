import { cn } from '@/lib/utils';

interface TabItem {
  key: string;
  label: string;
  count?: number;
}

interface TabBarProps {
  tabs: TabItem[];
  activeKey: string;
  onChange: (key: string) => void;
}

const TabBar = ({ tabs, activeKey, onChange }: TabBarProps) => {
  return (
    <div className="flex border-b border-mystery-800">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onChange(tab.key)}
          className={cn(
            'px-6 py-3 font-body text-sm transition-all duration-200 relative',
            activeKey === tab.key
              ? 'text-gold-400'
              : 'text-slate-400 hover:text-slate-200'
          )}
        >
          <span className="flex items-center gap-2">
            {tab.label}
            {tab.count !== undefined && (
              <span className={cn(
                'px-2 py-0.5 rounded-full text-xs',
                activeKey === tab.key
                  ? 'bg-gold-500/20 text-gold-400'
                  : 'bg-mystery-700 text-slate-400'
              )}>
                {tab.count}
              </span>
            )}
          </span>
          {activeKey === tab.key && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500 rounded-t" />
          )}
        </button>
      ))}
    </div>
  );
};

export default TabBar;
