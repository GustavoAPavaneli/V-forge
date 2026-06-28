'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronDown, ChevronUp, Timer as TimerIcon } from 'lucide-react';
import type { Exercicio } from '@/app/data/treino';
import ExerciseDemo from './ExerciseDemo';
import Timer from './Timer';

type Props = {
  exercicio: Exercicio;
  completed: boolean;
  onToggle: (id: string) => void;
};

export default function ExerciseCard({ exercicio, completed, onToggle }: Props) {
  const [expanded, setExpanded] = useState(false);
  const [showTimer, setShowTimer] = useState(false);

  return (
    <motion.div
      layout
      className={`rounded-2xl overflow-hidden glass-card transition-colors duration-300 ${
        completed
          ? 'border-forge-amber/30'
          : 'border-forge-border hover:border-forge-border/80'
      }`}
    >
      {/* ── Header row ───────────────────────────────────────────────────── */}
      <div className="flex items-start gap-3 p-4">
        {/* Checkbox de conclusão */}
        <motion.button
          onClick={() => onToggle(exercicio.id)}
          whileTap={{ scale: 0.82 }}
          className={`flex-shrink-0 mt-0.5 w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
            completed
              ? 'bg-forge-amber border-forge-amber text-forge-bg'
              : 'border-forge-border hover:border-forge-amber'
          }`}
          aria-label={
            completed ? 'Marcar como não concluído' : 'Marcar como concluído'
          }
        >
          <AnimatePresence>
            {completed && (
              <motion.div
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0, rotate: 45 }}
                transition={{ type: 'spring', stiffness: 500, damping: 28 }}
              >
                <Check size={13} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>

        {/* Info do exercício */}
        <div className="flex-1 min-w-0">
          <h3
            className={`font-semibold text-sm leading-snug transition-colors ${
              completed ? 'text-forge-muted line-through' : 'text-forge-text'
            }`}
          >
            {exercicio.nome}
          </h3>

          {/* Séries × Reps em destaque */}
          <div className="mt-1.5 flex items-baseline gap-1.5">
            <span className="font-display font-bold text-2xl leading-none gradient-text">
              {exercicio.series}
            </span>
            <span className="font-display font-bold text-lg leading-none text-forge-muted">
              ×
            </span>
            <span className="font-display font-bold text-2xl leading-none text-forge-orange">
              {exercicio.reps}
            </span>
          </div>

          {exercicio.obs && (
            <p className="mt-1 text-xs text-forge-muted italic leading-snug">
              &ldquo;{exercicio.obs}&rdquo;
            </p>
          )}
        </div>

        {/* Expandir/colapsar */}
        <button
          onClick={() => setExpanded((e) => !e)}
          className="flex-shrink-0 p-1.5 text-forge-muted hover:text-forge-text transition-colors"
          aria-label={expanded ? 'Colapsar exercício' : 'Expandir exercício'}
        >
          {expanded ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
        </button>
      </div>

      {/* ── Conteúdo expandido ───────────────────────────────────────────── */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="expanded"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-5 space-y-4 border-t border-forge-border/40">
              {/* Área de demonstração
                  ↓ Para ativar a demo real, adicione gifUrl no arquivo app/data/treino.ts
                  Exemplo: gifUrl: "https://media.giphy.com/media/seu-gif.gif" */}
              <div className="pt-4">
                <ExerciseDemo
                  musculo={exercicio.musculo}
                  gifUrl={exercicio.gifUrl}
                />
              </div>

              {/* Botão timer de descanso */}
              <button
                onClick={() => setShowTimer((t) => !t)}
                className="flex items-center gap-2 text-xs text-forge-muted hover:text-forge-amber transition-colors"
                aria-label="Timer de descanso entre séries"
              >
                <TimerIcon size={13} />
                {showTimer ? 'Esconder timer' : 'Timer de descanso'}
              </button>

              <AnimatePresence>
                {showTimer && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex justify-center pt-1 overflow-hidden"
                  >
                    <Timer label="Descanso" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
