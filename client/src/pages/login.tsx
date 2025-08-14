import { useState } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { authService } from '@/lib/auth';

export default function Login() {
  const [, setLocation] = useLocation();
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
  });
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (!isLogin && formData.password !== formData.confirmPassword) {
        toast({
          title: 'Error',
          description: 'Passwords do not match',
          variant: 'destructive',
        });
        return;
      }

      if (isLogin) {
        await authService.login(formData.email, formData.password);
      } else {
        await authService.signup(formData.email, formData.password);
      }

      toast({
        title: 'Success',
        description: isLogin ? 'Logged in successfully' : 'Account created successfully',
      });

      setLocation('/dashboard');
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Authentication failed',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-emerald-500/5"></div>
      <Card className="w-full max-w-md shadow-float hover-lift relative z-10 backdrop-blur-sm bg-white/90 border-slate-200/60">
        <CardHeader className="text-center pb-6">
          <div className="mx-auto mb-4 w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center shadow-card">
            <span className="text-white font-bold text-xl">MS</span>
          </div>
          <CardTitle className="text-3xl font-bold text-slate-900 tracking-tight">MediaStream Admin</CardTitle>
          <CardDescription className="text-slate-600 mt-2">
            {isLogin ? 'Welcome back! Sign in to your admin account' : 'Create your administrator account'}
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-2">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-5">
              <div className="form-floating-label">
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="admin@mediastream.com"
                  className="h-12 px-4 border-slate-200/60 focus:border-primary/50 focus:ring-primary/20 transition-all duration-300"
                  data-testid="input-email"
                />
                <Label htmlFor="email" className="text-sm font-medium text-slate-600">
                  Email address
                </Label>
              </div>
              <div className="form-floating-label">
                <Input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="••••••••"
                  className="h-12 px-4 border-slate-200/60 focus:border-primary/50 focus:ring-primary/20 transition-all duration-300"
                  data-testid="input-password"
                />
                <Label htmlFor="password" className="text-sm font-medium text-slate-600">
                  Password
                </Label>
              </div>
              {!isLogin && (
                <div className="form-floating-label">
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    required
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    placeholder="••••••••"
                    className="h-12 px-4 border-slate-200/60 focus:border-primary/50 focus:ring-primary/20 transition-all duration-300"
                    data-testid="input-confirm-password"
                  />
                  <Label htmlFor="confirmPassword" className="text-sm font-medium text-slate-600">
                    Confirm Password
                  </Label>
                </div>
              )}
            </div>

            <Button
              type="submit"
              className="w-full h-12 gradient-bg shadow-card hover:shadow-float text-white font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5"
              disabled={isLoading}
              data-testid="button-submit"
            >
              {isLoading ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Please wait...</span>
                </div>
              ) : (
                isLogin ? 'Sign in to Dashboard' : 'Create Admin Account'
              )}
            </Button>

            <div className="text-center pt-4">
              <button
                type="button"
                onClick={() => setIsLogin(!isLogin)}
                className="text-sm text-primary hover:text-primary/80 font-medium transition-colors duration-300"
                data-testid="link-toggle-mode"
              >
                {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
              </button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
