import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useSaveCallerUserProfile } from '../hooks/useQueries';
import { Loader2, Sparkles } from 'lucide-react';

interface ProfileSetupModalProps {
  open: boolean;
}

export default function ProfileSetupModal({ open }: ProfileSetupModalProps) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const saveProfile = useSaveCallerUserProfile();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Please enter your name');
      return;
    }
    if (trimmed.length < 2) {
      setError('Name must be at least 2 characters');
      return;
    }
    setError('');
    await saveProfile.mutateAsync({ name: trimmed });
  };

  return (
    <Dialog open={open}>
      <DialogContent
        className="bg-surface-1 border-border max-w-md"
        onInteractOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
      >
        <DialogHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-full gradient-gold flex items-center justify-center shadow-gold">
              <Sparkles className="w-8 h-8 text-surface-1" />
            </div>
          </div>
          <DialogTitle className="font-display font-black text-2xl text-foreground">
            Welcome to <span className="text-gold">EarnHub</span>!
          </DialogTitle>
          <DialogDescription className="text-muted-foreground mt-2">
            Set up your profile to start earning coins and climbing the leaderboard.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-foreground font-semibold">
              Your Display Name
            </Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name..."
              className="bg-surface-2 border-border text-foreground placeholder:text-muted-foreground focus:border-gold focus:ring-gold"
              maxLength={50}
              autoFocus
            />
            {error && <p className="text-destructive text-sm">{error}</p>}
          </div>

          <Button
            type="submit"
            disabled={saveProfile.isPending}
            className="w-full gradient-gold text-surface-1 font-display font-bold text-base py-5 border-0 hover:opacity-90 transition-opacity"
          >
            {saveProfile.isPending ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
                Setting up...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 mr-2" />
                Start Earning!
              </>
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
