import { useEffect, useState } from 'react';
import { Coins } from 'lucide-react';

interface RewardPopupProps {
  amount: number;
  onDismiss: () => void;
}

export default function RewardPopup({ amount, onDismiss }: RewardPopupProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onDismiss, 300);
    }, 2000);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  return (
    <div
      className={`fixed inset-0 pointer-events-none z-50 flex items-center justify-center transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="animate-pop-in flex flex-col items-center gap-2">
        <div className="relative">
          <div className="w-24 h-24 rounded-full gradient-gold flex items-center justify-center shadow-gold-lg animate-pulse-gold">
            <Coins className="w-12 h-12 text-surface-1" strokeWidth={2.5} />
          </div>
          {/* Particles */}
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-gold-bright animate-float-up-fade"
              style={{
                top: '50%',
                left: '50%',
                transform: `rotate(${i * 45}deg) translateX(${30 + Math.random() * 20}px)`,
                animationDelay: `${i * 0.1}s`,
                animationDuration: `${1 + Math.random() * 0.5}s`,
              }}
            />
          ))}
        </div>
        <div className="text-center animate-slide-in-up" style={{ animationDelay: '0.1s' }}>
          <p className="font-display font-black text-4xl text-gold-bright">
            +{amount.toLocaleString()}
          </p>
          <p className="font-display font-semibold text-sm text-emerald-accent uppercase tracking-widest mt-1">
            Coins Earned!
          </p>
        </div>
      </div>
    </div>
  );
}
