'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import type { DiaTreino } from '@/app/data/treino';
import ProgressRing from './ProgressRing';

type Props = {
  dia: DiaTreino;
  completedCount: number;
};

export default function DayCard({ dia, completedCount }: Props) {
  const total = dia.exercicios.length;
  const progress = total > 0 ? (completedCount / total) * 100 : 0;
  const isDone = completedCount === total && total > 0;

  return (
    <motion.div
      whileHover={{ scale: 1.025, y: -4 }}
      whileTap={{ scale: 0.975 }}
      transition={{ type: 'spring', stiffness: 380, damping: 24 }}
      className="h-full"
    >
      <Link href={`/dia/${dia.dia}`} className="block h-full">
        <div
          className={`relative h-full rounded-2xl glass-card border p-5 overflow-hidden transition-colors duration-300 group ${
            isDone ? 'border-forge-amber/40' : 'border-forge-border hover:border-forge-amber/30'
          }`}
        >
          {/* Gradiente hover */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
            style={{
              background:
                'linear-gradient(135deg, rgba(245,158,11,0.06) 0%, transparent 55%)',
            }}
          />

          {/* Header: número do dia + anel de progresso */}
          <div className="flex items-start justify-between mb-4">
            <span className="font-display font-bold text-5xl gradient-text leading-none">
              D{dia.dia}
            </span>
            <ProgressRing progress={progress} size={50} strokeWidth={4}>
              <span className="text-[10px] font-bold text-forge-text">
                {Math.round(progress)}%
              </span>
            </ProgressRing>
          </div>

          {/* Título */}
          <h3 className="font-display font-bold text-xl text-forge-text leading-tight mb-0.5">
            {dia.titulo}
          </h3>

          {/* Foco */}
          <p className="text-xs text-forge-muted mb-3 leading-snug">{dia.foco}</p>

          {/* Tags de músculos */}
          <div className="flex flex-wrap gap-1 mb-4">
            {dia.musculos.slice(0, 3).map((m) => (
              <span
                key={m}
                className="px-2 py-0.5 text-[10px] font-medium rounded-full bg-forge-border text-forge-muted capitalize"
              >
                {m.replace(/-/g, ' ')}
              </span>
            ))}
            {dia.musculos.length > 3 && (
              <span className="px-2 py-0.5 text-[10px] font-medium rounded-full bg-forge-border text-forge-muted">
                +{dia.musculos.length - 3}
              </span>
            )}
          </div>

          {/* Barra de progresso */}
          <div className="h-1 bg-forge-border rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{
                background: 'linear-gradient(90deg, #f59e0b, #f97316, #ef4444)',
              }}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
            />
          </div>
          <p className="mt-1.5 text-xs text-forge-muted">
            {completedCount}/{total} exercícios
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
