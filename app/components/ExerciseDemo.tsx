'use client';
import { motion } from 'framer-motion';
import { Dumbbell } from 'lucide-react';

type Props = {
  musculo: string;
  // ↓ Quando presente, exibe a mídia real. Passe gifUrl no arquivo treino.ts.
  gifUrl?: string;
};

export default function ExerciseDemo({ musculo, gifUrl }: Props) {
  /* ── Mídia real (GIF/imagem) ─────────────────────────────────────────── */
  if (gifUrl) {
    return (
      <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-forge-card border border-forge-border">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={gifUrl}
          alt={`Demonstração: ${musculo}`}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  /* ── Placeholder animado (sem GIF ainda) ─────────────────────────────── */
  return (
    <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-forge-card border border-forge-border flex flex-col items-center justify-center gap-3">
      {/* Pulso de fundo */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(245,158,11,0.14) 0%, transparent 65%)',
        }}
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Ícone pulsante */}
      <motion.div
        animate={{ scale: [1, 1.14, 1], opacity: [0.65, 1, 0.65] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="text-forge-amber"
      >
        <Dumbbell size={32} strokeWidth={1.5} />
      </motion.div>

      {/* Nome do músculo */}
      <span className="text-xs font-semibold text-forge-muted uppercase tracking-widest">
        {musculo}
      </span>

      {/* Hint para o desenvolvedor */}
      <span className="absolute bottom-2 right-3 text-[9px] text-forge-border uppercase tracking-wider select-none">
        {/* Para ativar: adicione gifUrl no arquivo src/data/treino.ts */}
        demo pendente
      </span>
    </div>
  );
}
