'use client';
import { motion } from 'framer-motion';
import { Clock, Zap } from 'lucide-react';
import type { DiaTreino } from '@/app/data/treino';
import { useProgress } from '@/app/hooks/useProgress';
import ExerciseCard from './ExerciseCard';
import BodyHighlight from './BodyHighlight';
import Timer from './Timer';
import ProgressRing from './ProgressRing';

type Props = {
  dia: DiaTreino;
};

const list = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.38, ease: 'easeOut' as const } },
};

export default function DayView({ dia }: Props) {
  const { toggle, isCompleted } = useProgress();

  const total = dia.exercicios.length;
  const done = dia.exercicios.filter((e) => isCompleted(e.id)).length;
  const progress = total > 0 ? (done / total) * 100 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="max-w-2xl mx-auto px-4 py-8 space-y-6"
    >
      {/* ── Cabeçalho do dia ─────────────────────────────────────────────── */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold text-forge-muted uppercase tracking-widest mb-1">
            Dia {dia.dia}
          </p>
          <h1 className="font-display font-bold text-3xl text-forge-text leading-tight">
            {dia.titulo}
          </h1>
          <p className="mt-1 text-sm text-forge-muted">{dia.foco}</p>
        </div>

        <ProgressRing progress={progress} size={70} strokeWidth={5}>
          <span className="text-xs font-bold text-forge-text">
            {Math.round(progress)}%
          </span>
        </ProgressRing>
      </div>

      {/* ── Silhueta + músculos em foco ──────────────────────────────────── */}
      <div className="rounded-2xl glass-card border border-forge-border p-5">
        <p className="text-[10px] font-semibold text-forge-muted uppercase tracking-widest mb-4">
          Músculos em Foco
        </p>
        <BodyHighlight activeMuscles={dia.musculos} />
      </div>

      {/* ── Lista de exercícios ───────────────────────────────────────────── */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-bold text-xl text-forge-text">
            Exercícios
          </h2>
          <span className="text-xs text-forge-muted">
            {done}/{total} concluídos
          </span>
        </div>

        <motion.div
          variants={list}
          initial="hidden"
          animate="visible"
          className="space-y-3"
        >
          {dia.exercicios.map((ex) => (
            <motion.div key={ex.id} variants={item}>
              <ExerciseCard
                exercicio={ex}
                completed={isCompleted(ex.id)}
                onToggle={toggle}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* ── Bloco de condicionamento ─────────────────────────────────────── */}
      {dia.condicionamento && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.4 }}
          className="rounded-2xl glass-card border border-forge-orange/30 p-5 space-y-4"
          style={{ background: 'rgba(249,115,22,0.04)' }}
        >
          {/* Título do condicionamento */}
          <div className="flex items-center gap-2">
            <Zap size={16} className="text-forge-orange flex-shrink-0" />
            <h2 className="font-display font-bold text-xl text-forge-orange">
              {dia.condicionamento.tipo}
            </h2>
            <div className="ml-auto flex items-center gap-1 text-xs text-forge-muted">
              <Clock size={12} />
              <span>{dia.condicionamento.duracao}</span>
            </div>
          </div>

          <p className="text-sm text-forge-muted leading-relaxed">
            {dia.condicionamento.desc}
          </p>

          {/* Timer de condicionamento */}
          <div className="flex justify-center pt-1">
            <Timer label="Condicionamento" />
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
