import { motion } from 'framer-motion';

// Self-contained animated illustrations — no external requests, so they
// always load. Same interface as the old Lottie wrapper (name, className, loop).

const draw = {
  initial: { pathLength: 0, opacity: 0 },
  animate: { pathLength: 1, opacity: 1 },
};

function HeroArt() {
  return (
    <svg viewBox="0 0 200 200" fill="none" className="w-full h-full">
      <motion.circle
        cx="100" cy="100" r="78"
        stroke="currentColor" strokeOpacity="0.15" strokeWidth="10"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      />
      {/* wrench handle */}
      <motion.rect
        x="94" y="78" width="12" height="72" rx="6"
        fill="currentColor" fillOpacity="0.85"
        initial={{ scaleY: 0 }} animate={{ scaleY: 1 }}
        style={{ transformOrigin: '100px 150px' }}
        transition={{ duration: 0.5, delay: 0.2 }}
      />
      {/* wrench head */}
      <motion.path
        d="M100 30 a26 26 0 0 1 24 36 l-12 -8 a12 12 0 1 0 -24 0 l-12 8 a26 26 0 0 1 24 -36 z"
        fill="currentColor" fillOpacity="0.9"
        initial={draw.initial} animate={draw.animate}
        transition={{ duration: 0.7, delay: 0.35 }}
      />
      {/* orbiting dot */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, rotate: 360 }}
        style={{ transformOrigin: '100px 100px' }}
        transition={{ opacity: { delay: 0.8 }, rotate: { duration: 8, repeat: Infinity, ease: 'linear' } }}
      >
        <circle r="7" cx="100" cy="22" fill="currentColor" />
      </motion.g>
    </svg>
  );
}

function EmptyArt() {
  return (
    <svg viewBox="0 0 200 200" fill="none" className="w-full h-full">
      <motion.g
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <rect x="45" y="55" width="110" height="90" rx="10" stroke="currentColor" strokeWidth="5" strokeOpacity="0.8" />
        <path d="M45 75 h110" stroke="currentColor" strokeWidth="5" strokeOpacity="0.5" />
        <motion.line
          x1="65" y1="100" x2="120" y2="100"
          stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeOpacity="0.4"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        />
        <motion.line
          x1="65" y1="118" x2="100" y2="118"
          stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeOpacity="0.3"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        />
      </motion.g>
      <motion.circle
        cx="100" cy="165" r="4" fill="currentColor" fillOpacity="0.4"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>
  );
}

function SuccessArt() {
  return (
    <svg viewBox="0 0 200 200" fill="none" className="w-full h-full">
      <motion.circle
        cx="100" cy="100" r="62"
        stroke="currentColor" strokeWidth="8"
        initial={draw.initial} animate={draw.animate}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      />
      <motion.path
        d="M70 102 L92 124 L132 80"
        stroke="currentColor" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"
        initial={draw.initial} animate={draw.animate}
        transition={{ duration: 0.5, delay: 0.55, ease: 'easeOut' }}
      />
      {[45, 135, 225, 315].map((deg, i) => (
        <motion.circle
          key={deg}
          cx={convertX(deg)} cy={convertY(deg)} r="5"
          fill="currentColor" fillOpacity="0.5"
          initial={{ scale: 0 }} animate={{ scale: [0, 1.3, 1] }}
          transition={{ delay: 0.9 + i * 0.08, duration: 0.4 }}
        />
      ))}
    </svg>
  );
}

const convertX = (deg) => 100 + 82 * Math.cos((deg * Math.PI) / 180);
const convertY = (deg) => 100 + 82 * Math.sin((deg * Math.PI) / 180);

function LoadingArt() {
  return (
    <svg viewBox="0 0 200 200" fill="none" className="w-full h-full">
      <circle cx="100" cy="100" r="52" stroke="currentColor" strokeOpacity="0.15" strokeWidth="10" />
      <motion.circle
        cx="100" cy="100" r="52"
        stroke="currentColor" strokeWidth="10" strokeLinecap="round"
        strokeDasharray="90 240"
        initial={{ rotate: 0 }}
        animate={{ rotate: 360 }}
        style={{ transformOrigin: '100px 100px' }}
        transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
      />
      <motion.circle
        cx="100" cy="100" r="30"
        stroke="currentColor" strokeOpacity="0.4" strokeWidth="8" strokeLinecap="round"
        strokeDasharray="50 140"
        initial={{ rotate: 360 }}
        animate={{ rotate: 0 }}
        style={{ transformOrigin: '100px 100px' }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
      />
    </svg>
  );
}

function LoginArt() {
  return (
    <svg viewBox="0 0 200 200" fill="none" className="w-full h-full">
      <motion.g initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
        <rect x="52" y="42" width="96" height="116" rx="12" stroke="currentColor" strokeWidth="6" strokeOpacity="0.85" />
        <circle cx="100" cy="80" r="16" stroke="currentColor" strokeWidth="6" strokeOpacity="0.7" />
        <path d="M76 128 a24 24 0 0 1 48 0" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeOpacity="0.7" />
      </motion.g>
      <motion.path
        d="M30 100 h48"
        stroke="currentColor" strokeWidth="7" strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      />
      <motion.path
        d="M66 86 L82 100 L66 114"
        stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"
        initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, delay: 0.7 }}
      />
    </svg>
  );
}

const ART = {
  hero: HeroArt,
  empty: EmptyArt,
  success: SuccessArt,
  loading: LoadingArt,
  login: LoginArt,
};

export default function LottieAnimation({ name, className = '' }) {
  const Art = ART[name] || EmptyArt;
  return (
    <div className={`text-primary ${className}`} role="img" aria-label={`${name} illustration`}>
      <Art />
    </div>
  );
}
