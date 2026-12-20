import { motion, AnimatePresence } from 'framer-motion';

// Ikon Bintang 4 Sudut Khas Motion Graphics Wrapped
function FourPointStar({ className }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="currentColor">
      <path d="M50 0 C54 36 64 46 100 50 C64 54 54 64 50 100 C46 64 36 54 0 50 C36 46 46 36 50 0 Z" />
    </svg>
  );
}

// Komponen Equalizer Mini untuk Header
export function MiniEqualizer({ isPlaying, isLightScene }) {
  const barColor = isLightScene ? 'bg-blue-600' : 'bg-amber-400';
  return (
    <div className="flex items-end gap-[2.5px] h-3.5 px-1">
      {[0, 1, 2, 3].map((bar) => (
        <motion.span
          key={bar}
          animate={
            isPlaying
              ? {
                  scaleY: [0.3, 1, 0.45, 0.85, 0.3],
                }
              : { scaleY: 0.25 }
          }
          transition={
            isPlaying
              ? {
                  duration: 0.9 + bar * 0.15,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: bar * 0.12,
                }
              : { duration: 0.2 }
          }
          className={`w-[2.5px] h-full rounded-full origin-bottom ${barColor}`}
        />
      ))}
    </div>
  );
}

// Teks Latar Berjalan Miring (Kinetic Marquee)
const MARQUEE_WORDS = [
  'WRAPPED 2026 • 31 DESEMBER • ',
  'HARI PERTAMA • KILAS BALIK • ',
  'DALAM ANGKA • 109 HARI • ',
  'TOP 5 MOMEN • TERBAIK • ',
  'PERSONA MAGANG • 2026 • ',
  'JEJAK PERJALANAN • PROSES • ',
  'REEL MEMORI • KENANGAN • ',
  'TERIMA KASIH • TIM HEBAT • ',
  'GILIRAN KAMU • MINI QUIZ • ',
  'SURAT TERAKHIR • 31 DES • ',
  'THAT’S A WRAP • SAMPAI JUMPA • ',
];

export default function WrappedBackdrop({ scene, hasStarted, isLightScene, theme }) {
  const activeKey = hasStarted ? `scene-${scene}` : 'cover';
  const marqueeText = hasStarted ? MARQUEE_WORDS[scene + 1] : MARQUEE_WORDS[0];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-0 select-none">
      {/* 1. Tekstur Dot-Grid Poster */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          isLightScene ? 'wrapped-dot-light opacity-65' : 'wrapped-dot-dark opacity-45'
        }`}
      />

      {/* 2. Ambient Glow Halus (Tetap Ringan) */}
      <motion.div
        animate={{ x: [0, 35, -25, 0], y: [0, -40, 25, 0], scale: [1, 1.15, 0.92, 1] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className={`absolute -top-24 -right-20 w-72 h-72 rounded-full blur-3xl transition-colors duration-700 will-change-transform ${theme.orb1}`}
      />
      <motion.div
        animate={{ x: [0, -35, 20, 0], y: [0, 35, -35, 0], scale: [1, 0.9, 1.12, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className={`absolute -bottom-24 -left-20 w-72 h-72 rounded-full blur-3xl transition-colors duration-700 will-change-transform ${theme.orb2}`}
      />

      {/* 3. Kinetic Diagonal Marquee Text (Khas Spotify Wrapped) */}
      <div className="absolute inset-x-[-20%] top-[14%] -rotate-6 flex flex-col gap-3 opacity-80">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          className={`flex whitespace-nowrap text-5xl font-black tracking-tighter uppercase will-change-transform ${
            isLightScene ? 'wrapped-stroke-light' : 'wrapped-stroke-dark'
          }`}
        >
          <span>{marqueeText.repeat(4)}</span>
          <span>{marqueeText.repeat(4)}</span>
        </motion.div>

        <motion.div
          animate={{ x: ['-50%', '0%'] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          className={`flex whitespace-nowrap text-4xl font-black tracking-tighter uppercase will-change-transform ${
            isLightScene ? 'wrapped-stroke-light' : 'wrapped-stroke-dark'
          }`}
        >
          <span>{marqueeText.repeat(4)}</span>
          <span>{marqueeText.repeat(4)}</span>
        </motion.div>
      </div>

      {/* 4. Elemen Abstrak Geometris Unik per Adegan */}
      <AnimatePresence mode="wait">
        {/* COVER & EPILOG: Rotating Geometric Sunburst + Orbiting Shapes */}
        {(activeKey === 'cover' || activeKey === 'scene-9') && (
          <motion.div
            key="motif-sunburst"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.15 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0"
          >
            {/* Sunburst Berputar Lambat */}
            <motion.svg
              viewBox="0 0 400 400"
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
              className="absolute -bottom-44 -right-32 w-[420px] h-[420px] text-amber-400/10 will-change-transform"
              fill="currentColor"
            >
              {Array.from({ length: 12 }).map((_, i) => (
                <rect
                  key={i}
                  x="194"
                  y="10"
                  width="12"
                  height="160"
                  rx="6"
                  transform={`rotate(${i * 30} 200 200)`}
                />
              ))}
            </motion.svg>

            {/* Bintang 4 Sudut Melayang */}
            <motion.div
              animate={{ y: [0, -14, 0], rotate: [0, 25, 0], scale: [1, 1.15, 1] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-24 left-8 text-sky-400/30"
            >
              <FourPointStar className="w-10 h-10" />
            </motion.div>
            <motion.div
              animate={{ y: [0, 12, 0], rotate: [0, -30, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-36 left-10 text-amber-400/35"
            >
              <FourPointStar className="w-7 h-7" />
            </motion.div>
          </motion.div>
        )}

        {/* BAB 1 (PROLOG) & BAB 9 (SURAT): Flowing Animated SVG Ribbons */}
        {(activeKey === 'scene-0' || activeKey === 'scene-8') && (
          <motion.div
            key="motif-ribbons"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            <svg viewBox="0 0 430 800" className="w-full h-full" fill="none">
              <motion.path
                d="M -40 160 C 120 40, 260 280, 470 110"
                stroke="#38BDF8"
                strokeOpacity="0.22"
                strokeWidth="26"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.6, ease: 'easeOut' }}
              />
              <motion.path
                d="M -30 670 C 140 540, 290 740, 470 590"
                stroke="#F59E0B"
                strokeOpacity="0.2"
                strokeWidth="18"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.8, delay: 0.2, ease: 'easeOut' }}
              />
            </svg>
            <motion.div
              animate={{ rotate: [0, 180, 360] }}
              transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
              className="absolute top-28 right-8 w-14 h-14 rounded-2xl border-2 border-amber-400/30"
            />
          </motion.div>
        )}

        {/* BAB 2 (ANGKA) & BAB 8 (QUIZ): Bold Geometric Bauhaus Shapes (Light Theme) */}
        {(activeKey === 'scene-1' || activeKey === 'scene-7') && (
          <motion.div
            key="motif-bauhaus"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            {/* Pil Geometris Berputar */}
            <motion.div
              animate={{ y: [0, -16, 0], rotate: [-15, -5, -15] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-20 -right-8 w-36 h-14 rounded-full bg-blue-600/12 border-2 border-blue-600/20"
            />
            {/* Lingkaran Hollow */}
            <motion.div
              animate={{ scale: [1, 1.12, 1], x: [0, 10, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-24 -left-10 w-36 h-36 rounded-full border-[14px] border-amber-500/15"
            />
            {/* Garis Zig-Zag / Squiggle Abstrak */}
            <svg viewBox="0 0 180 60" className="absolute bottom-32 right-4 w-32 text-slate-900/10" fill="none">
              <motion.path
                d="M10 30 Q 30 5, 50 30 T 90 30 T 130 30 T 170 30"
                stroke="currentColor"
                strokeWidth="8"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2 }}
              />
            </svg>
          </motion.div>
        )}

        {/* BAB 3 (TOP 5): Giant Graphic Soundwave Bars & Diagonal Stripes */}
        {activeKey === 'scene-2' && (
          <motion.div
            key="motif-equalizer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            {/* Equalizer Raksasa di Bawah */}
            <div className="absolute bottom-14 inset-x-4 h-36 flex items-end justify-between gap-2 opacity-20">
              {[0.5, 0.9, 0.4, 1, 0.65, 0.85, 0.45, 0.95, 0.55, 0.75].map((h, i) => (
                <motion.div
                  key={i}
                  animate={{ scaleY: [h * 0.4, h, h * 0.5, h * 0.9, h * 0.4] }}
                  transition={{
                    duration: 1.8 + (i % 4) * 0.35,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="flex-1 h-full rounded-t-xl bg-amber-300 origin-bottom will-change-transform"
                />
              ))}
            </div>
            {/* Garis Diagonal Bold di Kanan Atas */}
            <div className="absolute -top-6 -right-8 flex gap-3 rotate-45 opacity-15">
              <div className="w-5 h-44 bg-white rounded-full" />
              <div className="w-5 h-44 bg-amber-300 rounded-full" />
              <div className="w-5 h-44 bg-sky-300 rounded-full" />
            </div>
          </motion.div>
        )}

        {/* BAB 4 (PERSONA): Concentric Rotating Wireframes & Y2K Stars */}
        {activeKey === 'scene-3' && (
          <motion.div
            key="motif-orbit"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              className="w-[380px] h-[380px] rounded-full border border-dashed border-sky-400/20 will-change-transform"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute w-[310px] h-[310px] rounded-full border border-amber-400/20 will-change-transform"
            />
            <motion.div
              animate={{ scale: [1, 1.3, 1], rotate: [0, 45, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute top-24 right-7 text-amber-400/40"
            >
              <FourPointStar className="w-9 h-9" />
            </motion.div>
            <motion.div
              animate={{ scale: [1, 1.25, 1], rotate: [0, -45, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute bottom-28 left-7 text-blue-400/40"
            >
              <FourPointStar className="w-7 h-7" />
            </motion.div>
          </motion.div>
        )}

        {/* BAB 5 (JEJAK): Stacked Contours & Floating Capsules */}
        {activeKey === 'scene-4' && (
          <motion.div
            key="motif-contours"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            <motion.div
              animate={{ x: [0, -14, 0], y: [0, 10, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-12 -right-12 w-56 h-56 rounded-[48px] rotate-12 border-[10px] border-blue-600/10"
            />
            <motion.div
              animate={{ x: [0, 12, 0], y: [0, -10, 0] }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-16 -left-12 w-60 h-60 rounded-full border-[12px] border-amber-500/12"
            />
          </motion.div>
        )}

        {/* BAB 6 (ROLL FILM) & BAB 7 (APRESIASI): Overlapping Graphic Arcs */}
        {(activeKey === 'scene-5' || activeKey === 'scene-6') && (
          <motion.div
            key="motif-arcs"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            {/* Lengkungan Konsentris Kanan Bawah */}
            <svg viewBox="0 0 240 240" className="absolute -bottom-10 -right-10 w-64 h-64 text-amber-400/15" fill="none">
              <motion.circle
                cx="200"
                cy="200"
                r="60"
                stroke="currentColor"
                strokeWidth="12"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1 }}
              />
              <motion.circle
                cx="200"
                cy="200"
                r="105"
                stroke="currentColor"
                strokeWidth="12"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, delay: 0.15 }}
              />
              <motion.circle
                cx="200"
                cy="200"
                r="150"
                stroke="currentColor"
                strokeWidth="12"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.4, delay: 0.3 }}
              />
            </svg>
            {/* Crosshair / Plus Signs */}
            <motion.div
              animate={{ rotate: 90 }}
              transition={{ duration: 6, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
              className="absolute top-24 left-6 text-white/20 text-3xl font-black"
            >
              +
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}