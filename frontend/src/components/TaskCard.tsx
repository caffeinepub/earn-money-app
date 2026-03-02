import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Coins, CheckCircle2, Loader2, Zap } from 'lucide-react';
import type { Task } from '../backend';

interface TaskCardProps {
  task: Task;
  isCompleted: boolean;
  onComplete: (taskId: bigint) => void;
  isLoading: boolean;
}

export default function TaskCard({ task, isCompleted, onComplete, isLoading }: TaskCardProps) {
  const [justCompleted, setJustCompleted] = useState(false);

  const handleComplete = async () => {
    setJustCompleted(true);
    onComplete(task.id);
  };

  const reward = Number(task.reward);

  return (
    <Card
      className={`relative overflow-hidden border transition-all duration-300 ${
        isCompleted
          ? 'bg-surface-1 border-emerald-accent/30 opacity-80'
          : 'bg-surface-1 border-border hover:border-gold/40 hover:shadow-gold'
      }`}
    >
      {/* Completed overlay stripe */}
      {isCompleted && (
        <div className="absolute top-0 left-0 right-0 h-0.5 gradient-emerald" />
      )}
      {/* Available glow stripe */}
      {!isCompleted && (
        <div className="absolute top-0 left-0 right-0 h-0.5 gradient-gold" />
      )}

      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="font-display font-bold text-base text-foreground truncate">
                {task.title}
              </h3>
              {isCompleted && (
                <Badge className="bg-emerald-accent/20 text-emerald-accent border-emerald-accent/30 text-xs shrink-0">
                  Done
                </Badge>
              )}
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">
              {task.description}
            </p>
          </div>

          {/* Reward badge */}
          <div className={`shrink-0 flex flex-col items-center gap-1 px-3 py-2 rounded-xl border ${
            isCompleted
              ? 'bg-emerald-accent/10 border-emerald-accent/20'
              : 'bg-gold/10 border-gold/20'
          }`}>
            <Coins className={`w-5 h-5 ${isCompleted ? 'text-emerald-accent' : 'text-gold'}`} />
            <span className={`font-display font-black text-lg leading-none ${
              isCompleted ? 'text-emerald-accent' : 'text-gold'
            }`}>
              {reward.toLocaleString()}
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Zap className="w-3.5 h-3.5 text-gold" />
            <span className="font-semibold">{reward} coins reward</span>
          </div>

          {isCompleted ? (
            <div className="flex items-center gap-2 text-emerald-accent text-sm font-display font-semibold">
              <CheckCircle2 className="w-4 h-4" />
              Completed
            </div>
          ) : (
            <Button
              onClick={handleComplete}
              disabled={isLoading || justCompleted}
              size="sm"
              className="gradient-gold text-surface-1 font-display font-bold border-0 hover:opacity-90 transition-opacity shadow-gold gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Completing...
                </>
              ) : (
                <>
                  <Zap className="w-3.5 h-3.5" />
                  Complete Task
                </>
              )}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
