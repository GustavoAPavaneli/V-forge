'use client';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { treino } from '@/app/data/treino';
import { useProgress } from '@/app/hooks/useProgress';
import DayCard from './DayCard';
import ProgressRing from './ProgressRing';

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.11 } },
};

const card = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

export default function WeekOverview() {
  const { reset, isCompleted } = useProgress();

  const totalEx = treino.reduce((n, d) => n + d.exercicios.length, 0);
  const doneEx = treino.reduce(
    (n, d) => n + d.exercicios.filter((e) => isCompleted(e.id)).length,
    0
  );
  const weekProgress = totalEx > 0 ? (doneEx / totalEx) * 100 : 0;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Cabeçalho semanal */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="flex items-center justify-between gap-4"
      >
        <div>
          <p className="text-[10px] font-semibold text-forge-muted uppercase tracking-widest mb-1">
            Esta Semana
          </p>
          <h2 className="font-display font-bold text-3xl text-forge-text">
            Progresso Semanal
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <ProgressRing progress={weekProgress} size={76} strokeWidth={5}>
            <div className="flex flex-col items-center leading-none">
              <span className="font-display font-bold text-base text-forge-text">
                {Math.round(weekProgress)}%
              </span>
            </div>
          </ProgressRing>

          <motion.button
            onClick={reset}
            whileTap={{ scale: 0.88 }}
            className="p-2 rounded-full text-forge-muted hover:text-forge-red hover:bg-forge-surface transition-all"
            aria-label="Resetar progresso da semana"
            title="Resetar semana"
          >
            <RotateCcw size={18} />
          </motion.button>
        </div>
      </motion.div>

      {/* Grid de dias */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        {treino.map((dia) => {
          const done = dia.exercicios.filter((e) => isCompleted(e.id)).length;
          return (
            <motion.div key={dia.dia} variants={card}>
              <DayCard dia={dia} completedCount={done} />
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
