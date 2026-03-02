import { Link, useLocation } from '@tanstack/react-router';
import { LayoutDashboard, ListTodo, Trophy, Coins } from 'lucide-react';
import LoginButton from './LoginButton';
import { useGetCallerUserProfile, useGetBalance } from '../hooks/useQueries';
import { useInternetIdentity } from '../hooks/useInternetIdentity';

const navLinks = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/tasks', label: 'Tasks', icon: ListTodo },
  { to: '/leaderboard', label: 'Leaderboard', icon: Trophy },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const { data: userProfile } = useGetCallerUserProfile();
  const { data: balance } = useGetBalance();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-surface-1/95 backdrop-blur-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          {/* Logo + Brand */}
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <img
              src="/assets/generated/earnhub-logo.dim_256x256.png"
              alt="EarnHub"
              className="w-9 h-9 object-contain"
            />
            <span className="font-display font-black text-xl text-gold hidden sm:block">
              EarnHub
            </span>
          </Link>

          {/* Nav */}
          <nav className="flex items-center gap-1">
            {navLinks.map(({ to, label, icon: Icon }) => {
              const isActive = location.pathname === to;
              return (
                <Link
                  key={to}
                  to={to}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-display font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-gold/10 text-gold border border-gold/30'
                      : 'text-muted-foreground hover:text-foreground hover:bg-surface-3'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden md:block">{label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3 shrink-0">
            {isAuthenticated && balance !== undefined && (
              <div className="hidden sm:flex items-center gap-2 bg-surface-2 border border-gold/20 rounded-full px-3 py-1.5">
                <Coins className="w-4 h-4 text-gold" />
                <span className="font-display font-bold text-sm text-gold">
                  {Number(balance).toLocaleString()}
                </span>
              </div>
            )}
            {isAuthenticated && userProfile && (
              <div className="hidden md:flex items-center gap-2">
                <div className="w-8 h-8 rounded-full gradient-gold flex items-center justify-center">
                  <span className="font-display font-black text-xs text-surface-1">
                    {userProfile.name.charAt(0).toUpperCase()}
                  </span>
                </div>
                <span className="text-sm font-semibold text-foreground max-w-[120px] truncate">
                  {userProfile.name}
                </span>
              </div>
            )}
            <LoginButton />
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-surface-1 py-6 mt-auto">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Coins className="w-4 h-4 text-gold" />
            <span className="font-display font-semibold text-foreground">EarnHub</span>
            <span>© {new Date().getFullYear()}</span>
          </div>
          <p className="flex items-center gap-1">
            Built with{' '}
            <span className="text-gold">♥</span>{' '}
            using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname || 'earnhub')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:text-gold-bright transition-colors font-semibold"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
