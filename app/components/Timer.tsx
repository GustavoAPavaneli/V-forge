'use client';
import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw } from 'lucide-react';
import ProgressRing from './ProgressRing';

type Props = {
  /** Para countdown: total de segundos. Sem este prop o timer conta para cima. */
  initialSeconds?: number;
  label?: string;
};

export default function Timer({ initialSeconds, label }: Props) {
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const isCountdown = initialSeconds !== undefined;
  const total = initialSeconds ?? 0;

  const display = isCountdown ? Math.max(0, total - elapsed) : elapsed;
  const progress = isCountdown && total > 0 ? ((total - elapsed) / total) * 100 : 0;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setElapsed((s) => {
        if (isCountdown && s >= total) {
          setRunning(false);
          return s;
        }
        return s + 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, isCountdown, total]);

  const reset = useCallback(() => {
    setRunning(false);
    setElapsed(0);
  }, []);

  const mm = String(Math.floor(display / 60)).padStart(2, '0');
  const ss = String(display % 60).padStart(2, '0');

  return (
    <div className="flex flex-col items-center gap-3">
      {label && (
        <p className="text-[10px] font-semibold text-forge-muted uppercase tracking-widest">
          {label}
        </p>
      )}

      <ProgressRing
        progress={isCountdown ? progress : 0}
        size={96}
        strokeWidth={5}
        color="#f59e0b"
      >
        <span className="font-display font-bold text-xl text-forge-text tabular-nums">
          {mm}:{ss}
        </span>
      </ProgressRing>

      <div className="flex gap-3">
        <motion.button
          onClick={() => setRunning((r) => !r)}
          whileTap={{ scale: 0.88 }}
          className="flex items-center justify-center w-10 h-10 rounded-full bg-forge-amber text-forge-bg hover:bg-forge-orange transition-colors"
          aria-label={running ? 'Pausar timer' : 'Iniciar timer'}
        >
          {running ? <Pause size={16} /> : <Play size={16} />}
        </motion.button>

        <motion.button
          onClick={reset}
          whileTap={{ scale: 0.88 }}
          className="flex items-center justify-center w-10 h-10 rounded-full bg-forge-border text-forge-muted hover:text-forge-text transition-colors"
          aria-label="Resetar timer"
        >
          <RotateCcw size={16} />
        </motion.button>
      </div>
    </div>
  );
}
