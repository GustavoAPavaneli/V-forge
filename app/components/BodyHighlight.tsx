'use client';
import { motion } from 'framer-motion';

type Props = {
  activeMuscles: string[];
};

const ACTIVE = '#f59e0b';
const INACTIVE = '#27272a';
const BODY_FILL = '#1e1e22';
const BODY_STROKE = '#3f3f46';

function mProps(id: string, active: string[]) {
  const on = active.includes(id);
  return {
    initial: { fill: INACTIVE, opacity: 0.35 },
    animate: on
      ? { fill: [ACTIVE, '#fb923c', ACTIVE], opacity: [0.75, 1, 0.75] }
      : { fill: INACTIVE, opacity: 0.35 },
    transition: on
      ? ({ duration: 2, repeat: Infinity, ease: 'easeInOut' } as const)
      : { duration: 0.4 },
  };
}

/* ---------- Shared body silhouette (front + back, same geometry) ---------- */
function BodyBase() {
  return (
    <g fill={BODY_FILL} stroke={BODY_STROKE} strokeWidth="0.7">
      {/* Head */}
      <ellipse cx="45" cy="16" rx="11" ry="13" />
      {/* Neck */}
      <rect x="39" y="28" width="12" height="8" rx="2" />
      {/* Torso */}
      <rect x="28" y="35" width="34" height="56" rx="5" />
      {/* Left arm */}
      <rect x="11" y="37" width="15" height="36" rx="5" />
      {/* Right arm */}
      <rect x="64" y="37" width="15" height="36" rx="5" />
      {/* Left forearm */}
      <rect x="9" y="73" width="13" height="28" rx="5" />
      {/* Right forearm */}
      <rect x="68" y="73" width="13" height="28" rx="5" />
      {/* Hips */}
      <rect x="24" y="88" width="42" height="16" rx="5" />
      {/* Left thigh */}
      <rect x="25" y="101" width="17" height="46" rx="5" />
      {/* Right thigh */}
      <rect x="48" y="101" width="17" height="46" rx="5" />
      {/* Left knee */}
      <rect x="26" y="145" width="15" height="8" rx="3" />
      {/* Right knee */}
      <rect x="49" y="145" width="15" height="8" rx="3" />
      {/* Left calf */}
      <rect x="27" y="153" width="13" height="38" rx="5" />
      {/* Right calf */}
      <rect x="50" y="153" width="13" height="38" rx="5" />
      {/* Left foot */}
      <rect x="24" y="191" width="18" height="10" rx="3" />
      {/* Right foot */}
      <rect x="48" y="191" width="18" height="10" rx="3" />
    </g>
  );
}

/* ---------- Front view ---------- */
function FrontMuscles({ activeMuscles }: { activeMuscles: string[] }) {
  const mp = (id: string) => mProps(id, activeMuscles);
  return (
    <>
      {/* Deltoide Lateral — left */}
      <motion.ellipse cx="14" cy="52" rx="8" ry="12" {...mp('deltoide-lateral')} />
      {/* Deltoide Lateral — right */}
      <motion.ellipse cx="76" cy="52" rx="8" ry="12" {...mp('deltoide-lateral')} />

      {/* Peito — left */}
      <motion.ellipse cx="36" cy="52" rx="11" ry="9" {...mp('peito')} />
      {/* Peito — right */}
      <motion.ellipse cx="54" cy="52" rx="11" ry="9" {...mp('peito')} />

      {/* Core */}
      <motion.rect x="33" y="64" width="24" height="27" rx="4" {...mp('core')} />

      {/* Quadríceps — left */}
      <motion.rect x="26" y="102" width="15" height="41" rx="4" {...mp('quadriceps')} />
      {/* Quadríceps — right */}
      <motion.rect x="49" y="102" width="15" height="41" rx="4" {...mp('quadriceps')} />

      {/* Panturrilha — left */}
      <motion.rect x="28" y="154" width="11" height="34" rx="4" {...mp('panturrilha')} />
      {/* Panturrilha — right */}
      <motion.rect x="51" y="154" width="11" height="34" rx="4" {...mp('panturrilha')} />
    </>
  );
}

/* ---------- Back view ---------- */
function BackMuscles({ activeMuscles }: { activeMuscles: string[] }) {
  const mp = (id: string) => mProps(id, activeMuscles);
  return (
    <>
      {/* Trapézio */}
      <motion.polygon
        points="45,29 66,42 54,62 36,62 24,42"
        {...mp('trapezio')}
      />

      {/* Dorsais — left lat */}
      <motion.ellipse cx="34" cy="65" rx="11" ry="19" {...mp('dorsais')} />
      {/* Dorsais — right lat */}
      <motion.ellipse cx="56" cy="65" rx="11" ry="19" {...mp('dorsais')} />

      {/* Deltoide Posterior — left */}
      <motion.ellipse cx="14" cy="50" rx="8" ry="11" {...mp('deltoide-posterior')} />
      {/* Deltoide Posterior — right */}
      <motion.ellipse cx="76" cy="50" rx="8" ry="11" {...mp('deltoide-posterior')} />

      {/* Deltoide Lateral (visible from back too) — left */}
      <motion.ellipse cx="12" cy="43" rx="6" ry="9" {...mp('deltoide-lateral')} />
      {/* Deltoide Lateral — right */}
      <motion.ellipse cx="78" cy="43" rx="6" ry="9" {...mp('deltoide-lateral')} />

      {/* Glúteos — left */}
      <motion.ellipse cx="34" cy="100" rx="11" ry="10" {...mp('gluteos')} />
      {/* Glúteos — right */}
      <motion.ellipse cx="56" cy="100" rx="11" ry="10" {...mp('gluteos')} />

      {/* Posterior de Coxa — left */}
      <motion.rect x="26" y="112" width="15" height="35" rx="4" {...mp('posterior-coxa')} />
      {/* Posterior de Coxa — right */}
      <motion.rect x="49" y="112" width="15" height="35" rx="4" {...mp('posterior-coxa')} />

      {/* Panturrilha (back) — left */}
      <motion.rect x="28" y="154" width="11" height="34" rx="4" {...mp('panturrilha')} />
      {/* Panturrilha (back) — right */}
      <motion.rect x="51" y="154" width="11" height="34" rx="4" {...mp('panturrilha')} />
    </>
  );
}

export default function BodyHighlight({ activeMuscles }: Props) {
  return (
    <div className="flex items-start justify-center gap-8 py-2">
      {/* Frontal */}
      <div className="flex flex-col items-center gap-2">
        <svg
          viewBox="0 0 90 210"
          className="w-24 h-auto"
          aria-label="Vista frontal do corpo"
        >
          <BodyBase />
          <FrontMuscles activeMuscles={activeMuscles} />
        </svg>
        <span className="text-[10px] text-forge-muted uppercase tracking-widest">
          Frontal
        </span>
      </div>

      {/* Dorsal */}
      <div className="flex flex-col items-center gap-2">
        <svg
          viewBox="0 0 90 210"
          className="w-24 h-auto"
          aria-label="Vista dorsal do corpo"
        >
          <BodyBase />
          <BackMuscles activeMuscles={activeMuscles} />
        </svg>
        <span className="text-[10px] text-forge-muted uppercase tracking-widest">
          Dorsal
        </span>
      </div>
    </div>
  );
}
