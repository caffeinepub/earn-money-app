import { useGetBalance, useGetCallerUserProfile } from '../hooks/useQueries';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import AnimatedCounter from '../components/AnimatedCounter';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent } from '@/components/ui/card';
import { Coins, TrendingUp, Zap, Trophy, ArrowRight } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';

export default function Dashboard() {
  const { identity } = useInternetIdentity();
  const { data: balance, isLoading: balanceLoading } = useGetBalance();
  const { data: userProfile } = useGetCallerUserProfile();

  const balanceNum = balance !== undefined ? Number(balance) : 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Banner */}
      <div className="relative w-full overflow-hidden">
        <img
          src="/assets/generated/earnhub-hero.dim_1200x400.png"
          alt="EarnHub Hero"
          className="w-full object-cover max-h-64 md:max-h-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute inset-0 flex items-end pb-8 px-6 md:px-12">
          <div className="animate-slide-in-up">
            <h1 className="font-display font-black text-3xl md:text-5xl text-foreground">
              Welcome back,{' '}
              <span className="text-gold">
                {userProfile?.name ?? 'Earner'}
              </span>
              !
            </h1>
            <p className="text-muted-foreground mt-1 text-base md:text-lg">
              Keep completing tasks to grow your earnings.
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Balance Card */}
          <Card className="bg-surface-1 border-gold/30 shadow-gold col-span-1 sm:col-span-2 lg:col-span-1 animate-pulse-gold">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="text-muted-foreground font-display font-semibold text-sm uppercase tracking-widest">
                  Current Balance
                </p>
                <div className="w-10 h-10 rounded-full gradient-gold flex items-center justify-center">
                  <Coins className="w-5 h-5 text-surface-1" />
                </div>
              </div>
              {balanceLoading ? (
                <Skeleton className="h-12 w-40 bg-surface-3" />
              ) : (
                <div className="flex items-end gap-2">
                  <AnimatedCounter
                    target={balanceNum}
                    className="font-display font-black text-5xl text-gold"
                    duration={1500}
                  />
                  <span className="text-gold-dim font-display font-semibold text-lg mb-1">
                    coins
                  </span>
                </div>
              )}
              <p className="text-muted-foreground text-xs mt-2">
                Your total available balance
              </p>
            </CardContent>
          </Card>

          {/* Total Earned Card */}
          <Card className="bg-surface-1 border-border hover:border-emerald-accent/30 transition-colors">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="text-muted-foreground font-display font-semibold text-sm uppercase tracking-widest">
                  Total Earned
                </p>
                <div className="w-10 h-10 rounded-full gradient-emerald flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-surface-1" />
                </div>
              </div>
              {balanceLoading ? (
                <Skeleton className="h-10 w-32 bg-surface-3" />
              ) : (
                <div className="flex items-end gap-2">
                  <AnimatedCounter
                    target={balanceNum}
                    className="font-display font-black text-4xl text-emerald-accent"
                    duration={1200}
                  />
                  <span className="text-muted-foreground font-display font-semibold text-base mb-0.5">
                    coins
                  </span>
                </div>
              )}
              <p className="text-muted-foreground text-xs mt-2">
                Lifetime earnings
              </p>
            </CardContent>
          </Card>

          {/* Quick Actions Card */}
          <Card className="bg-surface-1 border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="text-muted-foreground font-display font-semibold text-sm uppercase tracking-widest">
                  Quick Actions
                </p>
                <div className="w-10 h-10 rounded-full bg-surface-3 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-gold" />
                </div>
              </div>
              <div className="space-y-2">
                <Link to="/tasks">
                  <Button
                    variant="outline"
                    className="w-full justify-between border-gold/20 hover:border-gold/50 hover:bg-gold/5 text-foreground font-display font-semibold"
                  >
                    <span className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-gold" />
                      Complete Tasks
                    </span>
                    <ArrowRight className="w-4 h-4 text-muted-foreground" />
                  </Button>
                </Link>
                <Link to="/leaderboard">
                  <Button
                    variant="outline"
                    className="w-full justify-between border-emerald-accent/20 hover:border-emerald-accent/50 hover:bg-emerald-accent/5 text-foreground font-display font-semibold"
                  >
                    <span className="flex items-center gap-2">
                      <Trophy className="w-4 h-4 text-emerald-accent" />
                      View Leaderboard
                    </span>
                    <ArrowRight className="w-4 h-4 text-muted-foreground" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* User Info */}
        {identity && (
          <Card className="bg-surface-1 border-border">
            <CardContent className="p-6">
              <h2 className="font-display font-bold text-lg text-foreground mb-4 flex items-center gap-2">
                <div className="w-1 h-5 gradient-gold rounded-full" />
                Your Account
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-surface-2 rounded-xl p-4 border border-border">
                  <p className="text-muted-foreground text-xs font-semibold uppercase tracking-wider mb-1">
                    Display Name
                  </p>
                  <p className="font-display font-bold text-foreground text-lg">
                    {userProfile?.name ?? '—'}
                  </p>
                </div>
                <div className="bg-surface-2 rounded-xl p-4 border border-border">
                  <p className="text-muted-foreground text-xs font-semibold uppercase tracking-wider mb-1">
                    Principal ID
                  </p>
                  <p className="font-mono text-xs text-muted-foreground truncate">
                    {identity.getPrincipal().toString()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* CTA Banner */}
        <div className="relative rounded-2xl overflow-hidden border border-gold/20 bg-surface-1 p-8 text-center">
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0 gradient-gold" />
          </div>
          <div className="relative z-10 space-y-4">
            <div className="flex justify-center">
              <div className="w-14 h-14 rounded-full gradient-gold flex items-center justify-center shadow-gold">
                <Zap className="w-7 h-7 text-surface-1" />
              </div>
            </div>
            <h2 className="font-display font-black text-2xl text-foreground">
              Ready to earn more?
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              Complete available tasks to earn coins and rise through the leaderboard rankings.
            </p>
            <Link to="/tasks">
              <Button className="gradient-gold text-surface-1 font-display font-bold text-base px-8 py-5 border-0 hover:opacity-90 transition-opacity shadow-gold">
                <Zap className="w-5 h-5 mr-2" />
                Browse Tasks
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
