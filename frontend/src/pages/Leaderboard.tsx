import { useGetLeaderboard, useGetCallerUserProfile } from '../hooks/useQueries';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useActor } from '../hooks/useActor';
import { useQuery } from '@tanstack/react-query';
import { Skeleton } from '@/components/ui/skeleton';
import { Trophy, Medal, Crown, Coins } from 'lucide-react';
import type { LeaderboardEntry, UserProfile } from '../backend';
import { Principal } from '@dfinity/principal';

function RankIcon({ rank }: { rank: number }) {
  if (rank === 1) return <Crown className="w-5 h-5 text-gold-bright" />;
  if (rank === 2) return <Medal className="w-5 h-5 text-muted-foreground" />;
  if (rank === 3) return <Medal className="w-5 h-5 text-amber-600" />;
  return (
    <span className="font-display font-black text-sm text-muted-foreground w-5 text-center">
      {rank}
    </span>
  );
}

function LeaderboardRow({
  entry,
  rank,
  isCurrentUser,
}: {
  entry: LeaderboardEntry;
  rank: number;
  isCurrentUser: boolean;
}) {
  const { actor } = useActor();
  const principalStr = entry.principal.toString();

  const { data: profile } = useQuery<UserProfile | null>({
    queryKey: ['userProfile', principalStr],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getUserProfile(Principal.fromText(principalStr));
    },
    enabled: !!actor,
  });

  const displayName = profile?.name ?? `${principalStr.slice(0, 8)}...`;
  const balance = Number(entry.balance);

  return (
    <div
      className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-200 ${
        isCurrentUser
          ? 'bg-emerald-accent/10 border-emerald-accent/40 shadow-emerald'
          : rank <= 3
          ? 'bg-surface-2 border-gold/20'
          : 'bg-surface-1 border-border hover:border-border/80'
      }`}
    >
      {/* Rank */}
      <div className="w-8 flex items-center justify-center shrink-0">
        <RankIcon rank={rank} />
      </div>

      {/* Avatar */}
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-display font-black text-sm ${
          isCurrentUser
            ? 'gradient-emerald text-surface-1'
            : rank === 1
            ? 'gradient-gold text-surface-1'
            : 'bg-surface-3 text-foreground'
        }`}
      >
        {displayName.charAt(0).toUpperCase()}
      </div>

      {/* Name */}
      <div className="flex-1 min-w-0">
        <p
          className={`font-display font-bold text-sm truncate ${
            isCurrentUser ? 'text-emerald-accent' : 'text-foreground'
          }`}
        >
          {displayName}
          {isCurrentUser && (
            <span className="ml-2 text-xs font-semibold text-emerald-accent/70">(You)</span>
          )}
        </p>
        <p className="text-muted-foreground text-xs font-mono truncate">
          {principalStr.slice(0, 16)}...
        </p>
      </div>

      {/* Balance */}
      <div className="flex items-center gap-1.5 shrink-0">
        <Coins
          className={`w-4 h-4 ${
            isCurrentUser ? 'text-emerald-accent' : rank === 1 ? 'text-gold-bright' : 'text-gold'
          }`}
        />
        <span
          className={`font-display font-black text-base ${
            isCurrentUser ? 'text-emerald-accent' : rank === 1 ? 'text-gold-bright' : 'text-gold'
          }`}
        >
          {balance.toLocaleString()}
        </span>
      </div>
    </div>
  );
}

export default function Leaderboard() {
  const { data: entries, isLoading } = useGetLeaderboard();
  const { identity } = useInternetIdentity();
  const currentPrincipal = identity?.getPrincipal().toString();

  const currentUserRank = entries?.findIndex(
    (e) => e.principal.toString() === currentPrincipal
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 space-y-8 max-w-2xl">
        {/* Header */}
        <div className="text-center space-y-3 animate-slide-in-up">
          <div className="flex justify-center">
            <div className="w-16 h-16 rounded-full gradient-gold flex items-center justify-center shadow-gold-lg">
              <Trophy className="w-8 h-8 text-surface-1" />
            </div>
          </div>
          <h1 className="font-display font-black text-4xl text-foreground">
            Leaderboard
          </h1>
          <p className="text-muted-foreground">
            Top earners ranked by total coins accumulated
          </p>
          {currentUserRank !== undefined && currentUserRank >= 0 && (
            <div className="inline-flex items-center gap-2 bg-emerald-accent/10 border border-emerald-accent/30 rounded-full px-4 py-2">
              <Trophy className="w-4 h-4 text-emerald-accent" />
              <span className="font-display font-bold text-sm text-emerald-accent">
                Your rank: #{currentUserRank + 1}
              </span>
            </div>
          )}
        </div>

        {/* Top 3 Podium */}
        {!isLoading && entries && entries.length >= 3 && (
          <div className="grid grid-cols-3 gap-3 py-4">
            {/* 2nd place */}
            <div className="flex flex-col items-center gap-2 pt-6">
              <div className="w-12 h-12 rounded-full bg-surface-3 border-2 border-muted-foreground/30 flex items-center justify-center">
                <Medal className="w-6 h-6 text-muted-foreground" />
              </div>
              <div className="text-center">
                <p className="font-display font-bold text-xs text-muted-foreground">#2</p>
                <p className="font-display font-bold text-xs text-foreground truncate max-w-[80px]">
                  {entries[1].principal.toString().slice(0, 6)}...
                </p>
                <p className="text-gold text-xs font-bold">{Number(entries[1].balance).toLocaleString()}</p>
              </div>
            </div>

            {/* 1st place */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 rounded-full gradient-gold border-2 border-gold-bright flex items-center justify-center shadow-gold-lg animate-pulse-gold">
                <Crown className="w-8 h-8 text-surface-1" />
              </div>
              <div className="text-center">
                <p className="font-display font-bold text-sm text-gold">#1</p>
                <p className="font-display font-bold text-xs text-foreground truncate max-w-[80px]">
                  {entries[0].principal.toString().slice(0, 6)}...
                </p>
                <p className="text-gold-bright text-sm font-black">{Number(entries[0].balance).toLocaleString()}</p>
              </div>
            </div>

            {/* 3rd place */}
            <div className="flex flex-col items-center gap-2 pt-8">
              <div className="w-10 h-10 rounded-full bg-surface-3 border-2 border-amber-700/30 flex items-center justify-center">
                <Medal className="w-5 h-5 text-amber-600" />
              </div>
              <div className="text-center">
                <p className="font-display font-bold text-xs text-muted-foreground">#3</p>
                <p className="font-display font-bold text-xs text-foreground truncate max-w-[80px]">
                  {entries[2].principal.toString().slice(0, 6)}...
                </p>
                <p className="text-gold text-xs font-bold">{Number(entries[2].balance).toLocaleString()}</p>
              </div>
            </div>
          </div>
        )}

        {/* Full List */}
        <div className="space-y-2">
          {isLoading && (
            <>
              {[...Array(5)].map((_, i) => (
                <Skeleton key={i} className="h-16 bg-surface-2 rounded-xl" />
              ))}
            </>
          )}

          {!isLoading && (!entries || entries.length === 0) && (
            <div className="text-center py-16 space-y-4">
              <div className="w-20 h-20 rounded-full bg-surface-2 flex items-center justify-center mx-auto">
                <Trophy className="w-10 h-10 text-muted-foreground" />
              </div>
              <h2 className="font-display font-bold text-xl text-foreground">
                No earners yet
              </h2>
              <p className="text-muted-foreground">
                Be the first to complete tasks and claim the top spot!
              </p>
            </div>
          )}

          {!isLoading &&
            entries?.map((entry, index) => (
              <LeaderboardRow
                key={entry.principal.toString()}
                entry={entry}
                rank={index + 1}
                isCurrentUser={entry.principal.toString() === currentPrincipal}
              />
            ))}
        </div>
      </div>
    </div>
  );
}
