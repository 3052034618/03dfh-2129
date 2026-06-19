import { Link, Outlet, useLocation } from 'react-router-dom';
import { Car, Plus, List } from 'lucide-react';
import { cn } from '@/lib/utils';

const AppLayout = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: '车源列表', icon: List },
    { path: '/publish', label: '发布车源', icon: Plus },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-mystery-950 via-mystery-900 to-mystery-950">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      </div>

      <header className="relative z-10 border-b border-mystery-800/50 backdrop-blur-sm bg-mystery-950/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-500 to-gold-600 flex items-center justify-center group-hover:shadow-gold-glow transition-shadow">
                <Car className="w-5 h-5 text-mystery-950" />
              </div>
              <div>
                <h1 className="font-display text-lg text-gold-400 leading-tight">剧本杀包车</h1>
                <p className="text-xs text-slate-500">车源发布工具</p>
              </div>
            </Link>

            <nav className="flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={cn(
                      'px-4 py-2 rounded-xl flex items-center gap-2 font-body text-sm transition-all duration-200',
                      isActive
                        ? 'bg-gold-500/20 text-gold-400'
                        : 'text-slate-400 hover:bg-mystery-800 hover:text-slate-200'
                    )}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>

      <footer className="relative z-10 border-t border-mystery-800/50 mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-slate-500 font-body">
            剧本杀包场车源发布工具 · 解决临时找车难题
          </p>
        </div>
      </footer>
    </div>
  );
};

export default AppLayout;
