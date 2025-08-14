import { Bell } from 'lucide-react';

interface HeaderProps {
  title: string;
  description: string;
}

export default function Header({ title, description }: HeaderProps) {
  return (
    <header className="bg-white/80 backdrop-blur-xl shadow-elegant border-b border-slate-200/60 sticky top-0 z-20">
      <div className="px-6 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center shadow-card">
              <span className="text-white font-bold text-lg">📊</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight" data-testid="text-page-title">
                {title}
              </h1>
              <p className="text-sm text-slate-600 mt-1" data-testid="text-page-description">
                {description}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="hidden md:flex items-center space-x-2 bg-slate-50/80 rounded-xl px-4 py-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs font-medium text-slate-600">System Online</span>
            </div>
            <button className="p-3 text-slate-400 hover:text-slate-600 hover:bg-slate-100/80 rounded-xl relative transition-all duration-300 hover-lift" data-testid="button-notifications">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full flex items-center justify-center">
                <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
