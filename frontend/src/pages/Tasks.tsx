import { useState, useCallback } from 'react';
import { useGetTasks, useCompleteTask } from '../hooks/useQueries';
import TaskCard from '../components/TaskCard';
import RewardPopup from '../components/RewardPopup';
import { Skeleton } from '@/components/ui/skeleton';
import { ListTodo, Zap, CheckCircle2 } from 'lucide-react';

interface CompletedTask {
  taskId: bigint;
  reward: number;
}

export default function Tasks() {
  const { data: tasks, isLoading } = useGetTasks();
  const completeTask = useCompleteTask();
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(new Set());
  const [rewardPopup, setRewardPopup] = useState<{ reward: number } | null>(null);
  const [loadingTaskId, setLoadingTaskId] = useState<string | null>(null);

  const handleComplete = useCallback(async (taskId: bigint) => {
    const taskIdStr = taskId.toString();
    setLoadingTaskId(taskIdStr);
    try {
      const task = tasks?.find((t) => t.id === taskId);
      await completeTask.mutateAsync(taskId);
      setCompletedTasks((prev) => new Set([...prev, taskIdStr]));
      if (task) {
        setRewardPopup({ reward: Number(task.reward) });
      }
    } catch (err) {
      console.error('Failed to complete task:', err);
    } finally {
      setLoadingTaskId(null);
    }
  }, [tasks, completeTask]);

  const availableTasks = tasks?.filter((t) => !completedTasks.has(t.id.toString())) ?? [];
  const doneTasks = tasks?.filter((t) => completedTasks.has(t.id.toString())) ?? [];

  return (
    <div className="min-h-screen bg-background">
      {rewardPopup && (
        <RewardPopup
          amount={rewardPopup.reward}
          onDismiss={() => setRewardPopup(null)}
        />
      )}

      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <div className="space-y-2 animate-slide-in-up">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-gold flex items-center justify-center shadow-gold">
              <ListTodo className="w-5 h-5 text-surface-1" />
            </div>
            <div>
              <h1 className="font-display font-black text-3xl text-foreground">
                Available Tasks
              </h1>
              <p className="text-muted-foreground text-sm">
                Complete tasks to earn coins and boost your balance
              </p>
            </div>
          </div>

          {/* Stats bar */}
          {!isLoading && tasks && (
            <div className="flex items-center gap-6 pt-2">
              <div className="flex items-center gap-2 text-sm">
                <Zap className="w-4 h-4 text-gold" />
                <span className="text-muted-foreground">
                  <span className="font-bold text-foreground">{availableTasks.length}</span> available
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-accent" />
                <span className="text-muted-foreground">
                  <span className="font-bold text-foreground">{doneTasks.length}</span> completed
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Loading state */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-40 bg-surface-2 rounded-xl" />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!isLoading && (!tasks || tasks.length === 0) && (
          <div className="text-center py-20 space-y-4">
            <div className="w-20 h-20 rounded-full bg-surface-2 flex items-center justify-center mx-auto">
              <ListTodo className="w-10 h-10 text-muted-foreground" />
            </div>
            <h2 className="font-display font-bold text-xl text-foreground">No tasks yet</h2>
            <p className="text-muted-foreground">
              Tasks will appear here once an admin adds them.
            </p>
          </div>
        )}

        {/* Available Tasks */}
        {!isLoading && availableTasks.length > 0 && (
          <section className="space-y-4">
            <h2 className="font-display font-bold text-lg text-foreground flex items-center gap-2">
              <div className="w-1 h-5 gradient-gold rounded-full" />
              Available to Complete
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {availableTasks.map((task) => (
                <TaskCard
                  key={task.id.toString()}
                  task={task}
                  isCompleted={false}
                  onComplete={handleComplete}
                  isLoading={loadingTaskId === task.id.toString()}
                />
              ))}
            </div>
          </section>
        )}

        {/* Completed Tasks */}
        {!isLoading && doneTasks.length > 0 && (
          <section className="space-y-4">
            <h2 className="font-display font-bold text-lg text-foreground flex items-center gap-2">
              <div className="w-1 h-5 gradient-emerald rounded-full" />
              Completed This Session
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {doneTasks.map((task) => (
                <TaskCard
                  key={task.id.toString()}
                  task={task}
                  isCompleted={true}
                  onComplete={handleComplete}
                  isLoading={false}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
