import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Mail, Lock, User as UserIcon } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { useAuthStore } from '@/lib/store';

interface SignInModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SignInModal({ open, onOpenChange }: SignInModalProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const { signIn, signUp } = useAuthStore();

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (isSignUp) {
      // Sign Up validation
      if (!formData.name || !formData.email || !formData.password) {
        toast.error('Please fill in all fields');
        return;
      }

      if (formData.password.length < 6) {
        toast.error('Password must be at least 6 characters');
        return;
      }

      // Mock sign up
      setTimeout(() => {
        signUp(formData.name, formData.email);
        toast.success(`Welcome, ${formData.name}! Your account has been created.`);
        onOpenChange(false);
        setFormData({ name: '', email: '', password: '' });
      }, 800);
    } else {
      // Sign In validation
      if (!formData.email || !formData.password) {
        toast.error('Please enter your email and password');
        return;
      }

      // Mock sign in
      setTimeout(() => {
        const name = formData.email.split('@')[0];
        const capitalizedName = name.charAt(0).toUpperCase() + name.slice(1);
        signIn(capitalizedName, formData.email);
        toast.success(`Welcome back, ${capitalizedName}!`);
        onOpenChange(false);
        setFormData({ name: '', email: '', password: '' });
      }, 800);
    }
  };

  const handleToggleMode = () => {
    setIsSignUp(!isSignUp);
    setFormData({ name: '', email: '', password: '' });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl text-[var(--color-obsidian)]">
            {isSignUp ? 'Create Account' : 'Welcome Back'}
          </DialogTitle>
          <DialogDescription className="text-[var(--color-obsidian)]/70">
            {isSignUp
              ? 'Join LUXE REALTY to save properties and get personalized recommendations'
              : 'Sign in to access your saved properties and preferences'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          {isSignUp && (
            <div>
              <label className="flex items-center gap-2 text-sm font-medium mb-3 text-[var(--color-obsidian)]">
                <UserIcon className="w-4 h-4 text-[var(--color-gold)]" />
                Full Name *
              </label>
              <Input
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className="w-full"
                autoComplete="name"
              />
            </div>
          )}

          <div>
            <label className="flex items-center gap-2 text-sm font-medium mb-3 text-[var(--color-obsidian)]">
              <Mail className="w-4 h-4 text-[var(--color-gold)]" />
              Email Address *
            </label>
            <Input
              type="email"
              placeholder="your.email@example.com"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className="w-full"
              autoComplete="email"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-medium mb-3 text-[var(--color-obsidian)]">
              <Lock className="w-4 h-4 text-[var(--color-gold)]" />
              Password *
            </label>
            <Input
              type="password"
              placeholder={isSignUp ? 'Create a password (min 6 characters)' : 'Enter your password'}
              value={formData.password}
              onChange={(e) => handleInputChange('password', e.target.value)}
              className="w-full"
              autoComplete={isSignUp ? 'new-password' : 'current-password'}
            />
          </div>

          {!isSignUp && (
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-[var(--color-obsidian)]/70">
                <input type="checkbox" className="rounded border-gray-300" />
                Remember me
              </label>
              <button
                type="button"
                className="text-[var(--color-gold)] hover:text-[var(--color-bronze)] transition-colors"
              >
                Forgot password?
              </button>
            </div>
          )}

          <Button type="submit" variant="accent" className="w-full">
            {isSignUp ? 'Create Account' : 'Sign In'}
          </Button>

          <div className="text-center text-sm text-[var(--color-obsidian)]/70">
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button
              type="button"
              onClick={handleToggleMode}
              className="text-[var(--color-gold)] hover:text-[var(--color-bronze)] font-medium transition-colors"
            >
              {isSignUp ? 'Sign In' : 'Sign Up'}
            </button>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-[var(--color-obsidian)]/50">
                Or continue with
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => toast.info('Social sign-in coming soon!')}
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Google
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => toast.info('Social sign-in coming soon!')}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z" />
              </svg>
              GitHub
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
