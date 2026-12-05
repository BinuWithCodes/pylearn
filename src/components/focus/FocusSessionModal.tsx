import { useState, useEffect } from 'react';
import { X, Play, Pause, RotateCcw, Clock, ShieldAlert } from 'lucide-react';
import { Button } from '../ui';

interface FocusSessionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onFocusCompleted?: (minutes: number) => void;
}

export function FocusSessionModal({
  isOpen,
  onClose,
  onFocusCompleted,
}: FocusSessionModalProps) {
  const [secondsRemaining, setSecondsRemaining] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [isPausedDueToTabSwitch, setIsPausedDueToTabSwitch] = useState(false);

  // Page Visibility API gentle pause
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        if (isActive) {
          setIsActive(false);
          setIsPausedDueToTabSwitch(true);
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isActive]);

  // Timer interval
  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          setIsActive(false);
          if (onFocusCompleted) {
            onFocusCompleted(25);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, [isActive, onFocusCompleted]);

  if (!isOpen) return null;

  const minutes = Math.floor(secondsRemaining / 60);
  const seconds = secondsRemaining % 60;
  const timeFormatted = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  const handleReset = () => {
    setIsActive(false);
    setIsPausedDueToTabSwitch(false);
    setSecondsRemaining(25 * 60);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="w-full max-w-md bg-surface-panel-alt rounded-2xl border border-surface-border shadow-2xl p-4 sm:p-6 space-y-5 max-h-[90dvh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-surface-border">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-led-cyan" />
            <div>
              <h3 className="text-sm font-bold text-text-primary">
                Deep Focus Session (25m)
              </h3>
              <p className="text-xs text-text-secondary">
                Undistracted flow with gentle Page Visibility pause
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-text-muted hover:text-text-primary transition-colors p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Visibility Alert if paused */}
        {isPausedDueToTabSwitch && (
          <div className="p-3 bg-led-amber/10 border border-led-amber/30 rounded-xl flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 text-led-amber shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <span className="text-xs font-bold text-led-amber font-code">
                Focus Paused Gently
              </span>
              <p className="text-xs text-text-secondary leading-relaxed">
                You switched tabs or minimized the workstation. Take a breath — your streak and time are preserved.
              </p>
            </div>
          </div>
        )}

        {/* Timer display */}
        <div className="text-center py-4 bg-surface-desktop rounded-2xl border border-surface-border">
          <span className="text-5xl font-code font-bold tracking-wider text-text-primary">
            {timeFormatted}
          </span>
          <span className="block text-xs font-code text-text-muted mt-2">
            {isActive ? 'FOCUS IN PROGRESS' : 'TIMER PAUSED'}
          </span>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-3">
          {isActive ? (
            <Button
              variant="secondary"
              size="md"
              onClick={() => setIsActive(false)}
              className="font-code text-xs gap-1.5"
            >
              <Pause className="w-4 h-4" />
              <span>Pause</span>
            </Button>
          ) : (
            <Button
              variant="primary"
              size="md"
              onClick={() => {
                setIsActive(true);
                setIsPausedDueToTabSwitch(false);
              }}
              className="font-code text-xs gap-1.5"
            >
              <Play className="w-4 h-4" />
              <span>{isPausedDueToTabSwitch ? 'Resume Focus' : 'Start Focus'}</span>
            </Button>
          )}

          <Button
            variant="secondary"
            size="md"
            onClick={handleReset}
            className="font-code text-xs gap-1.5"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset (25m)</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
