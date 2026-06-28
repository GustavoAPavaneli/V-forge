'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === '/';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-14 glass-card border-b border-forge-border">
      <div className="max-w-5xl mx-auto h-full px-4 flex items-center gap-3">
        {/* Botão de voltar */}
        <AnimatedBack show={!isHome} />

        {/* Logo */}
        <Link href="/" className={isHome ? '' : 'ml-auto sm:ml-0'}>
          <motion.span
            className="font-display font-bold text-xl tracking-widest gradient-text select-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            V-FORGE
          </motion.span>
        </Link>

        {/* Nav direita */}
        {isHome && (
          <nav className="ml-auto">
            <Link
              href="/metodologia"
              className="text-sm text-forge-muted hover:text-forge-amber transition-colors"
            >
              Metodologia
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}

function AnimatedBack({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25 }}
    >
      <Link
        href="/"
        className="flex items-center gap-1.5 text-forge-muted hover:text-forge-text transition-colors"
        aria-label="Voltar para a visão semanal"
      >
        <ArrowLeft size={17} />
        <span className="text-sm hidden sm:inline">Semana</span>
      </Link>
    </motion.div>
  );
}
