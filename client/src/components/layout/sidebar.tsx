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
    <div className="fixed inset-y-0 left-0 w-64 bg-white shadow-sm border-r border-slate-200">
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="flex items-center px-6 py-4 border-b border-slate-200">
          <h1 className="text-xl font-bold text-slate-900">MediaStream</h1>
          <span className="ml-2 px-2 py-1 text-xs bg-primary text-white rounded">Admin</span>
        </div>
        
        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navigation.map((item) => {
            const isActive = location === item.href;
            return (
              <button
                key={item.name}
                onClick={() => setLocation(item.href)}
                className={cn(
                  "w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200",
                  isActive
                    ? "text-slate-900 bg-slate-100"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                )}
                data-testid={`nav-${item.name.toLowerCase().replace(' ', '-')}`}
              >
                <item.icon className="w-5 h-5 mr-3" />
                {item.name}
              </button>
            );
          })}
        </nav>
        
        {/* User Profile */}
        <div className="px-4 py-4 border-t border-slate-200">
          <div className="flex items-center">
            <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-xs font-medium text-white" data-testid="text-user-initials">
                {user ? getInitials(user.email) : 'AD'}
              </span>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-slate-900" data-testid="text-user-email">
                {user?.email || 'admin@mediastream.com'}
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="ml-auto text-slate-400 hover:text-slate-600"
              data-testid="button-logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
