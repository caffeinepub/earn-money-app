import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerUserProfile } from '../hooks/useQueries';
import ProfileSetupModal from './ProfileSetupModal';
import { Button } from '@/components/ui/button';
import { LogIn, Loader2, Coins } from 'lucide-react';

interface AuthGuardProps {
  children: React.ReactNode;
}

export default function AuthGuard({ children }: AuthGuardProps) {
  const { login, loginStatus, identity, isInitializing } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const isLoggingIn = loginStatus === 'logging-in';

  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();

  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  if (isInitializing) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full gradient-gold flex items-center justify-center animate-pulse-gold">
            <Coins className="w-8 h-8 text-surface-1" />
          </div>
          <p className="text-muted-foreground font-display font-semibold animate-pulse">
            Loading...
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center space-y-8 animate-slide-in-up">
          {/* Logo */}
          <div className="flex justify-center">
            <img
              src="/assets/generated/earnhub-logo.dim_256x256.png"
              alt="EarnHub Logo"
              className="w-24 h-24 object-contain"
            />
          </div>

          <div className="space-y-3">
            <h1 className="font-display font-black text-5xl">
              <span className="shimmer-text">EarnHub</span>
            </h1>
            <p className="text-muted-foreground text-lg font-sans">
              Complete tasks. Earn coins. Climb the leaderboard.
            </p>
          </div>

          {/* Hero image */}
          <div className="rounded-2xl overflow-hidden border border-border shadow-card">
            <img
              src="/assets/generated/earnhub-hero.dim_1200x400.png"
              alt="EarnHub Hero"
              className="w-full object-cover"
            />
          </div>

          <div className="space-y-4">
            <Button
              onClick={login}
              disabled={isLoggingIn}
              className="w-full gradient-gold text-surface-1 font-display font-bold text-lg py-6 border-0 hover:opacity-90 transition-opacity shadow-gold"
            >
              {isLoggingIn ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin mr-2" />
                  Connecting...
                </>
              ) : (
                <>
                  <LogIn className="w-5 h-5 mr-2" />
                  Login to Start Earning
                </>
              )}
            </Button>
            <p className="text-muted-foreground text-sm">
              Secure login powered by Internet Identity
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (profileLoading && !isFetched) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-10 h-10 text-gold animate-spin" />
          <p className="text-muted-foreground font-display font-semibold">
            Loading your profile...
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      {showProfileSetup && <ProfileSetupModal open={showProfileSetup} />}
      {children}
    </>
  );
}
