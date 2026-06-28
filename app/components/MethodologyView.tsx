'use client';
import { motion } from 'framer-motion';
import { Zap, TrendingUp, Target, Shield } from 'lucide-react';

const card = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

function Bullet({
  color,
  title,
  text,
}: {
  color: string;
  title: string;
  text: string;
}) {
  return (
    <div className="flex gap-3">
      <div
        className="flex-shrink-0 w-1 rounded-full mt-1"
        style={{ background: color, minHeight: 36 }}
      />
      <p className="text-sm text-forge-muted leading-relaxed">
        <strong className="text-forge-text font-semibold">{title}</strong>{' '}
        {text}
      </p>
    </div>
  );
}

export default function MethodologyView() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="max-w-2xl mx-auto px-4 py-8 space-y-6"
    >
      {/* Título */}
      <div>
        <p className="text-[10px] font-semibold text-forge-muted uppercase tracking-widest mb-1">
          A Filosofia
        </p>
        <h1 className="font-display font-bold text-3xl text-forge-text">
          Metodologia
        </h1>
        <p className="mt-1 text-sm text-forge-muted">
          Os 2 pilares que constroem o shape em V.
        </p>
      </div>

      {/* Pilar 1 – Híbrido */}
      <motion.div
        variants={card}
        initial="hidden"
        animate="visible"
        className="rounded-2xl glass-card border border-forge-border p-6 space-y-5"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-forge-amber/10">
            <Zap size={20} className="text-forge-amber" />
          </div>
          <h2 className="font-display font-bold text-2xl gradient-text">
            Pilar 1 — Híbrido
          </h2>
        </div>

        <div className="space-y-4">
          <Bullet
            color="#f59e0b"
            title="Força antes do cardio."
            text="No mesmo dia, o treino de força tem prioridade absoluta. O cardio é o finalizador — nunca o contrário."
          />
          <Bullet
            color="#f97316"
            title="Só 1–2 sessões duras por semana."
            text="O Dia 4 é o único dia de condicionamento intenso. Mais do que isso compromete a recuperação e o ganho muscular."
          />
          <Bullet
            color="#ef4444"
            title="Maioria do cardio em Zona 2."
            text="Ritmo fácil, onde você ainda consegue conversar. Maximiza a queima de gordura sem catabolizar músculo."
          />
        </div>
      </motion.div>

      {/* Pilar 2 – Shape em V */}
      <motion.div
        variants={card}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.14 }}
        className="rounded-2xl glass-card border border-forge-border p-6 space-y-5"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-forge-orange/10">
            <TrendingUp size={20} className="text-forge-orange" />
          </div>
          <h2 className="font-display font-bold text-2xl gradient-text">
            Pilar 2 — Shape em V
          </h2>
        </div>

        <div className="space-y-4">
          <Bullet
            color="#f59e0b"
            title="Alta frequência em dorsais e deltoide lateral."
            text="Aparecem em todos os dias de treino. São os únicos músculos que criam a ilusão visual de largura."
          />
          <Bullet
            color="#f97316"
            title="Elevação lateral é inegociável."
            text="Cada semana tem 12–16+ séries de elevação lateral. O deltoide lateral não responde com pouco volume — ele precisa de frequência."
          />
          <Bullet
            color="#ef4444"
            title="Evitar oblíquo pesado."
            text="Exercícios que engrossam a cintura (oblíquos pesados, rotações carregadas) destroem a proporção em V. Prefira core anti-rotação: prancha, Pallof press."
          />
          <Bullet
            color="#71717a"
            title="Ficar lean revela o V."
            text="Com gordura corporal baixa, a musculatura aparece e a proporção se evidencia. Sem isso, nenhum exercício torna a silhueta visível."
          />
        </div>
      </motion.div>

      {/* Cards adicionais de contexto */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <motion.div
          variants={card}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.25 }}
          className="rounded-2xl glass-card border border-forge-border p-5 space-y-2"
        >
          <div className="flex items-center gap-2 mb-3">
            <Target size={16} className="text-forge-amber" />
            <span className="font-display font-semibold text-base text-forge-text">
              Frequência semanal
            </span>
          </div>
          <p className="text-sm text-forge-muted leading-relaxed">
            4 dias de treino. Dorsais e deltoides trabalhados em{' '}
            <strong className="text-forge-text">todos os dias</strong> — alta
            frequência nos músculos certos.
          </p>
        </motion.div>

        <motion.div
          variants={card}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.32 }}
          className="rounded-2xl glass-card border border-forge-border p-5 space-y-2"
        >
          <div className="flex items-center gap-2 mb-3">
            <Shield size={16} className="text-forge-orange" />
            <span className="font-display font-semibold text-base text-forge-text">
              Recuperação
            </span>
          </div>
          <p className="text-sm text-forge-muted leading-relaxed">
            Só 1 sessão de cardio intenso por semana. O restante é{' '}
            <strong className="text-forge-text">Zona 2</strong> — aeróbico
            leve que acelera a recuperação em vez de prejudicá-la.
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
