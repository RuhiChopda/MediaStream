import { useLocation } from 'wouter';
import { cn } from '@/lib/utils';
import { authService } from '@/lib/auth';
import { 
  LayoutDashboard, 
  Video, 
  Users, 
  BarChart3, 
  FileText, 
  LogOut 
} from 'lucide-react';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Media Assets', href: '/media', icon: Video },
  { name: 'Admin Users', href: '/users', icon: Users },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'API Docs', href: '/api-docs', icon: FileText },
];

export default function Sidebar() {
  const [location, setLocation] = useLocation();
  const user = authService.getUser();

  const handleLogout = () => {
    authService.logout();
    setLocation('/login');
  };

  const getInitials = (email: string) => {
    return email.split('@')[0].slice(0, 2).toUpperCase();
  };

  return (
    <div className="fixed inset-y-0 left-0 w-64 bg-white/80 backdrop-blur-xl shadow-elegant border-r border-slate-200/60">
      <div className="flex flex-col h-full custom-scrollbar">
        {/* Logo */}
        <div className="flex items-center px-6 py-6 border-b border-slate-200/60">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center shadow-card">
              <span className="text-white font-bold text-sm">MS</span>
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900">MediaStream</h1>
              <span className="px-2 py-0.5 text-xs bg-primary/10 text-primary rounded-full badge-glow">Admin</span>
            </div>
          </div>
        </div>
        
        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-3">
          {navigation.map((item) => {
            const isActive = location === item.href;
            return (
              <button
                key={item.name}
                onClick={() => setLocation(item.href)}
                className={cn(
                  "w-full flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-300 hover-lift relative group",
                  isActive
                    ? "text-white bg-gradient-to-r from-primary to-primary/80 shadow-card"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 hover:shadow-elegant"
                )}
                data-testid={`nav-${item.name.toLowerCase().replace(' ', '-')}`}
              >
                <div className={cn(
                  "w-8 h-8 rounded-lg flex items-center justify-center mr-3 transition-all duration-300",
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-slate-100 text-slate-600 group-hover:bg-primary/10 group-hover:text-primary"
                )}>
                  <item.icon className="w-4 h-4" />
                </div>
                {item.name}
                {isActive && (
                  <div className="absolute right-3 w-2 h-2 bg-white/50 rounded-full"></div>
                )}
              </button>
            );
          })}
        </nav>
        
        {/* User Profile */}
        <div className="px-4 py-6 border-t border-slate-200/60">
          <div className="flex items-center bg-slate-50/80 hover:bg-slate-100/80 rounded-xl p-3 transition-all duration-300 hover-lift group">
            <div className="flex-shrink-0 w-10 h-10 gradient-bg rounded-xl flex items-center justify-center shadow-elegant status-online">
              <span className="text-sm font-bold text-white" data-testid="text-user-initials">
                {user ? getInitials(user.email) : 'AD'}
              </span>
            </div>
            <div className="ml-3 flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-900 truncate" data-testid="text-user-email">
                {user?.email || 'admin@mediastream.com'}
              </p>
              <p className="text-xs text-slate-500">Administrator</p>
            </div>
            <button
              onClick={handleLogout}
              className="ml-2 p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-300 group-hover:opacity-100 opacity-60"
              data-testid="button-logout"
              title="Sign out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
