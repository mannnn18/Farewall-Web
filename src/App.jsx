import { useState, useEffect, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
} from 'framer-motion';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Camera,
  Mail,
  RotateCcw,
  Hand,
  Calendar,
  Film,
  CheckCircle2,
  Heart,
  Trophy,
  Award,
  Layers,
  Users,
  RefreshCw,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import WrappedBackdrop, { MiniEqualizer } from './components/WrappedBackdrop';
import {
  STORY_CONFIG,
  STATS_DATA,
  VIBE_TAGS,
  TOP_MOMENTS,
  INTERN_PERSONA,
  JOURNEY_PHASES,
  FILM_PHOTOS,
  SHOUTOUTS,
  INTERACTIVE_CHOICES,
  FAREWELL_LETTER,
} from './storyData';

// Durasi tiap adegan (10 adegan) dalam milidetik
const SCENE_DURATIONS = [
  7500,   // 1. Prolog
  8500,   // 2. Dalam Angka
  9500,   // 3. Top 5 Momen
  10000,  // 4. Vibe Card
  9500,   // 5. Jejak & Fase
  13000,  // 6. Roll Film
  12000,  // 7. Apresiasi Spesial
  13000,  // 8. Mini Quiz
  15000,  // 9. Surat Bersegel
  999999, // 10. Epilog (tidak auto-skip)
];

const TOTAL_SCENES = SCENE_DURATIONS.length;

// Tema dinamis tiap adegan
const SCENE_THEMES = [
  { bg: 'bg-[#0F172A] text-white', isLight: false, orb1: 'bg-blue-600/25', orb2: 'bg-amber-500/20' },
  { bg: 'bg-[#F8FAFC] text-[#0F172A]', isLight: true, orb1: 'bg-blue-400/20', orb2: 'bg-amber-400/20' },
  { bg: 'bg-[#1D4ED8] text-white', isLight: false, orb1: 'bg-sky-300/25', orb2: 'bg-slate-950/30' },
  { bg: 'bg-[#0B1120] text-white', isLight: false, orb1: 'bg-amber-500/25', orb2: 'bg-blue-500/25' },
  { bg: 'bg-[#F8FAFC] text-[#0F172A]', isLight: true, orb1: 'bg-indigo-400/20', orb2: 'bg-sky-400/20' },
  { bg: 'bg-[#0F172A] text-white', isLight: false, orb1: 'bg-amber-500/20', orb2: 'bg-blue-600/20' },
  { bg: 'bg-[#0C4A6E] text-white', isLight: false, orb1: 'bg-amber-400/20', orb2: 'bg-sky-300/20' },
  { bg: 'bg-[#F8FAFC] text-[#0F172A]', isLight: true, orb1: 'bg-blue-400/20', orb2: 'bg-amber-400/20' },
  { bg: 'bg-[#0F172A] text-white', isLight: false, orb1: 'bg-blue-600/25', orb2: 'bg-amber-500/25' },
  { bg: 'bg-[#020617] text-white', isLight: false, orb1: 'bg-blue-500/30', orb2: 'bg-amber-500/25' },
];

// Komponen Angka Berjalan
function AnimatedCounter({ value, suffix = '' }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const duration = 1350;
    const startTime = performance.now();
    let frameId;

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.floor(value * eased));
      if (progress < 1) frameId = requestAnimationFrame(step);
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [value]);

  return (
    <span>
      {display}
      {suffix}
    </span>
  );
}

export default function App() {
  const [hasStarted, setHasStarted] = useState(false);
  const [scene, setScene] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);

  // State Interaktif per Adegan
  const [activeTags, setActiveTags] = useState([]);
  const [isPersonaFlipped, setIsPersonaFlipped] = useState(false);
  const [photoIdx, setPhotoIdx] = useState(0);
  const [isFlashing, setIsFlashing] = useState(false);
  const [activeShoutout, setActiveShoutout] = useState(SHOUTOUTS[0].id);
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [highFives, setHighFives] = useState(0);
  const [floatingClaps, setFloatingClaps] = useState([]);

  // State & Motion Value untuk Swipe & Hold-to-Pause ala IG Story
  const [isHolding, setIsHolding] = useState(false);
  const holdTimerRef = useRef(null);
  const audioRef = useRef(null);

  const dragX = useMotionValue(0);
  const dragRotate = useTransform(dragX, [-160, 0, 160], [-3, 0, 3]);
  const nextHintOpacity = useTransform(dragX, [-85, -20, 0], [1, 0.35, 0]);
  const prevHintOpacity = useTransform(dragX, [0, 20, 85], [0, 0.35, 1]);

  const effectivePaused = isPaused || isHolding;
  const theme = hasStarted ? SCENE_THEMES[scene] : SCENE_THEMES[0];
  const isLightScene = hasStarted && theme.isLight;

  // Preload & decode semua foto Reel Memori sejak awal agar instan di Bab 6
  useEffect(() => {
    FILM_PHOTOS.forEach((photo) => {
      const img = new Image();
      img.src = photo.image;
      if (img.decode) {
        img.decode().catch(() => {});
      }
    });
  }, []);

  const clearHoldTimer = () => {
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  };

  const handleHoldStart = (e) => {
    if (e.target.closest('button')) return;
    clearHoldTimer();
    holdTimerRef.current = setTimeout(() => {
      setIsHolding(true);
    }, 220);
  };

  const handleHoldEnd = () => {
    clearHoldTimer();
    setIsHolding(false);
  };

  useEffect(() => () => clearHoldTimer(), []);

  // 1. Auto-play Engine: khusus update progress bar (anti-skip StrictMode)
  useEffect(() => {
    if (!hasStarted || effectivePaused || scene === TOTAL_SCENES - 1) return;
    if (scene === 8 && envelopeOpen) return;

    const duration = SCENE_DURATIONS[scene];
    const stepMs = 50;
    const increment = (stepMs / duration) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100;
        return Math.min(prev + increment, 100);
      });
    }, stepMs);

    return () => clearInterval(timer);
  }, [hasStarted, effectivePaused, scene, envelopeOpen]);

  // 2. Transisi Bab: pindah tepat +1 bab saat progress menyentuh 100%
  useEffect(() => {
    if (!hasStarted || scene >= TOTAL_SCENES - 1) return;
    if (scene === 8 && envelopeOpen) return;

    if (progress >= 100) {
      setScene(scene + 1);
      setProgress(0);
    }
  }, [progress, hasStarted, scene, envelopeOpen]);

  // Confetti otomatis di Epilog
  useEffect(() => {
    if (hasStarted && scene === TOTAL_SCENES - 1) {
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.65 },
        colors: ['#2563EB', '#F59E0B', '#38BDF8', '#FFFFFF'],
      });
    }
  }, [hasStarted, scene]);

  const handleStartStory = () => {
    setHasStarted(true);
    setScene(0);
    setProgress(0);
    if (audioRef.current) {
      audioRef.current.volume = 0.45;
      audioRef.current.play().catch(() => {});
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const goToScene = (target) => {
    if (target < 0 || target >= TOTAL_SCENES) return;
    setScene(target);
    setProgress(0);
    setIsPaused(false);
    setIsHolding(false);
    dragX.set(0);
  };

  const handleSwipeEnd = (_, info) => {
    handleHoldEnd();
    const swipeThreshold = 55;
    const velocityThreshold = 400;

    if (
      (info.offset.x < -swipeThreshold || info.velocity.x < -velocityThreshold) &&
      scene < TOTAL_SCENES - 1
    ) {
      goToScene(scene + 1);
    } else if (
      (info.offset.x > swipeThreshold || info.velocity.x > velocityThreshold) &&
      scene > 0
    ) {
      goToScene(scene - 1);
    }
  };

  const handleReplay = () => {
    setActiveTags([]);
    setIsPersonaFlipped(false);
    setPhotoIdx(0);
    setActiveShoutout(SHOUTOUTS[0].id);
    setSelectedChoice(null);
    setEnvelopeOpen(false);
    goToScene(0);
  };

  const toggleTag = (tag) => {
    setActiveTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleNextPhoto = () => {
    setIsFlashing(true);
    setTimeout(() => setIsFlashing(false), 200);
    setPhotoIdx((prev) => (prev + 1) % FILM_PHOTOS.length);
    setProgress(0);
  };

  const handlePickChoice = (choice) => {
    setSelectedChoice(choice);
    confetti({
      particleCount: 35,
      spread: 55,
      origin: { y: 0.6 },
      colors: ['#2563EB', '#F59E0B', '#0F172A'],
    });
  };

  const handleHighFive = () => {
    setHighFives((c) => c + 1);
    const id = Date.now() + Math.random();
    const randomX = Math.floor(Math.random() * 140) - 70;
    setFloatingClaps((prev) => [...prev.slice(-8), { id, x: randomX }]);
    confetti({
      particleCount: 28,
      spread: 60,
      origin: { y: 0.78 },
      colors: ['#38BDF8', '#F59E0B', '#2563EB'],
    });
  };

  const currentShoutout =
    SHOUTOUTS.find((s) => s.id === activeShoutout) || SHOUTOUTS[0];

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center sm:py-4">
      <audio ref={audioRef} src={STORY_CONFIG.musicUrl} loop preload="auto" />

      {/* Mobile-First 9:16 Cinema Frame */}
      <div
        className={`relative w-full max-w-[430px] h-[100dvh] sm:h-[830px] sm:rounded-[34px] overflow-hidden shadow-2xl transition-colors duration-700 flex flex-col ${theme.bg}`}
      >
        {/* Latar Belakang Abstrak Dinamis ala Spotify Wrapped */}
        <WrappedBackdrop
          scene={scene}
          hasStarted={hasStarted}
          isLightScene={isLightScene}
          theme={theme}
        />

        <AnimatePresence mode="wait">
          {!hasStarted ? (
            /* ================= COVER SCREEN ================= */
            <motion.div
              key="cinema-cover"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.08 }}
              transition={{ duration: 0.6 }}
              className="relative z-10 flex-1 flex flex-col justify-between p-7"
            >
              <div className="flex items-center justify-between pt-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold text-amber-300 backdrop-blur-md">
                  <Film className="w-3.5 h-3.5" /> Magang Wrapped 2026
                </span>
                <span className="text-[11px] font-mono text-slate-400">
                  31.12.2026
                </span>
              </div>

              <div className="my-auto flex flex-col items-center text-center space-y-8">
                <div className="relative flex items-center justify-center">
                  <motion.div
                    animate={{ scale: [1, 1.7], opacity: [0.5, 0] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
                    className="absolute w-24 h-24 rounded-full border border-blue-400/50"
                  />
                  <motion.div
                    animate={{ scale: [1, 2.15], opacity: [0.35, 0] }}
                    transition={{
                      duration: 2.2,
                      delay: 0.6,
                      repeat: Infinity,
                      ease: 'easeOut',
                    }}
                    className="absolute w-24 h-24 rounded-full border border-amber-400/40"
                  />
                  <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleStartStory}
                    className="relative z-10 w-24 h-24 rounded-full bg-gradient-to-tr from-blue-600 to-sky-400 flex items-center justify-center shadow-2xl shadow-blue-500/40 cursor-pointer"
                  >
                    <Play className="w-10 h-10 text-white fill-white ml-1" />
                  </motion.button>
                </div>

                <div className="space-y-3">
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-xs font-bold tracking-[0.2em] uppercase text-sky-400"
                  >
                    🎧 INTERNSHIP WRAPPED!!
                  </motion.p>
                  <motion.h1
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 }}
                    className="text-3xl font-extrabold tracking-tight leading-tight"
                  >
                    The Recap of Journey <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-white to-sky-300">
                      {STORY_CONFIG.instansi}
                    </span>
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-xs text-slate-400 max-w-[270px] mx-auto leading-relaxed"
                  >
                    10 moments. Countless laughs. One unforgettable journey. Let&apos;s hit{' '}
                    <strong>Play!!</strong>.
                  </motion.p>
                </div>
              </div>

              <div className="text-center pb-2">
                <p className="text-[11px] text-slate-500">
                  Dari {STORY_CONFIG.nama}
                </p>
              </div>
            </motion.div>
          ) : (
            /* ================= STORY PLAYER ================= */
            <motion.div
              key="story-player"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="relative z-10 flex-1 flex flex-col h-full"
            >
              {/* TOP PROGRESS BARS & MINI EQUALIZER */}
              <header className="px-4 pt-4 pb-2 space-y-2.5 z-30">
                <div className="flex gap-1">
                  {SCENE_DURATIONS.map((_, i) => (
                    <div
                      key={i}
                      onClick={() => goToScene(i)}
                      className={`h-1 flex-1 rounded-full overflow-hidden cursor-pointer ${
                        isLightScene ? 'bg-slate-300/80' : 'bg-white/20'
                      }`}
                    >
                      <div
                        style={{
                          width:
                            i < scene
                              ? '100%'
                              : i === scene
                              ? `${scene === TOTAL_SCENES - 1 ? 100 : progress}%`
                              : '0%',
                        }}
                        className={`h-full transition-[width] duration-75 ease-linear ${
                          isLightScene ? 'bg-blue-600' : 'bg-amber-400'
                        }`}
                      />
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MiniEqualizer
                      isPlaying={!effectivePaused && !isMuted}
                      isLightScene={isLightScene}
                    />
                    <span
                      className={`text-[11px] font-bold tracking-wider uppercase ${
                        isLightScene ? 'text-slate-600' : 'text-white/80'
                      }`}
                    >
                      Bab {scene + 1} / {TOTAL_SCENES}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsPaused((p) => !p)}
                      aria-label="Pause or Play"
                      className={`p-2 rounded-full backdrop-blur-md cursor-pointer transition ${
                        isLightScene
                          ? 'bg-slate-200/80 text-slate-800'
                          : 'bg-white/10 text-white'
                      }`}
                    >
                      {isPaused ? (
                        <Play className="w-3.5 h-3.5 fill-current" />
                      ) : (
                        <Pause className="w-3.5 h-3.5 fill-current" />
                      )}
                    </button>
                    <button
                      onClick={toggleMute}
                      aria-label="Mute or Unmute"
                      className={`p-2 rounded-full backdrop-blur-md cursor-pointer transition ${
                        isLightScene
                          ? 'bg-slate-200/80 text-slate-800'
                          : 'bg-white/10 text-white'
                      }`}
                    >
                      {isMuted ? (
                        <VolumeX className="w-3.5 h-3.5" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              </header>

              {/* STAGE UTAMA (Dukung Swipe Kiri/Kanan & Hold-to-Pause) */}
              <motion.div
                drag="x"
                dragDirectionLock
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={{
                  left: scene < TOTAL_SCENES - 1 ? 0.32 : 0.08,
                  right: scene > 0 ? 0.32 : 0.08,
                }}
                style={{ x: dragX, rotate: dragRotate }}
                onPointerDown={handleHoldStart}
                onPointerUp={handleHoldEnd}
                onPointerCancel={handleHoldEnd}
                onDragStart={handleHoldEnd}
                onDragEnd={handleSwipeEnd}
                className="flex-1 relative px-6 py-2 flex flex-col justify-center overflow-hidden touch-pan-y select-none cursor-grab active:cursor-grabbing"
              >
                {/* Indikator Panah Kiri (Muncul saat digeser ke kanan) */}
                {scene > 0 && (
                  <motion.div
                    style={{ opacity: prevHintOpacity }}
                    className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 z-40 p-2 rounded-full bg-slate-900/60 text-white backdrop-blur-md"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </motion.div>
                )}

                {/* Indikator Panah Kanan (Muncul saat digeser ke kiri) */}
                {scene < TOTAL_SCENES - 1 && (
                  <motion.div
                    style={{ opacity: nextHintOpacity }}
                    className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 z-40 p-2 rounded-full bg-amber-400/90 text-slate-950 backdrop-blur-md"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </motion.div>
                )}

                <AnimatePresence mode="wait">
                  {/* ---------- SCENE 1: PROLOG ---------- */}
                  {scene === 0 && (
                    <motion.div
                      key="scene-0"
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -35, scale: 0.95 }}
                      transition={{ duration: 0.5 }}
                      className="space-y-7"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 180 }}
                        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-sky-300 text-xs font-semibold"
                      >
                        <Calendar className="w-3.5 h-3.5" /> Bab 01 • Awal Cerita
                      </motion.div>

                      <div className="space-y-1.5">
                        {['Day 1', 'vs', 'The Last Day.'].map(
                          (line, idx) => (
                            <motion.h2
                              key={line}
                              initial={{ opacity: 0, x: -35 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{
                                delay: 0.2 + idx * 0.2,
                                type: 'spring',
                                stiffness: 120,
                              }}
                              className={`text-4xl font-extrabold tracking-tight leading-[1.12] ${
                                idx === 2 ? 'text-amber-400' : 'text-white'
                              }`}
                            >
                              {line}
                            </motion.h2>
                          )
                        )}
                      </div>

                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.0 }}
                        className="text-sm text-slate-300 leading-relaxed"
                      >
                        Awalnya cuma datang buat magang. Eh, pulangnya bawa segudang cerita, pengalaman, dan memories. What a journey! ✨
                      </motion.p>

                      <div className="pt-1 space-y-2.5">
                        <svg viewBox="0 0 320 40" className="w-full h-10 overflow-visible">
                          <motion.path
                            d="M 10 20 Q 90 2, 160 20 T 310 20"
                            fill="transparent"
                            stroke="#38BDF8"
                            strokeWidth="3.5"
                            strokeLinecap="round"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 2.2, delay: 0.7, ease: 'easeInOut' }}
                          />
                          <motion.circle
                            cx="10"
                            cy="20"
                            r="6"
                            fill="#FFFFFF"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.6 }}
                          />
                          <motion.circle
                            cx="310"
                            cy="20"
                            r="7"
                            fill="#F59E0B"
                            initial={{ scale: 0 }}
                            animate={{ scale: [0, 1.35, 1] }}
                            transition={{ delay: 2.7, duration: 0.5 }}
                          />
                        </svg>
                        <div className="flex justify-between text-[11px] font-bold">
                          <span className="text-slate-400">
                            {STORY_CONFIG.tanggalMulai}
                          </span>
                          <span className="text-amber-400">
                            {STORY_CONFIG.tanggalSelesai}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* ---------- SCENE 2: DALAM ANGKA ---------- */}
                  {scene === 1 && (
                    <motion.div
                      key="scene-1"
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, x: -50 }}
                      transition={{ duration: 0.45 }}
                      className="space-y-6"
                    >
                      <div className="space-y-1">
                        <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                          Bab 02 • THE STATS ARE IN 📊
                        </p>
                        <h2 className="text-3xl font-extrabold text-[#0F172A] leading-tight">
                          Not Just an Internship!
                        </h2>
                      </div>

                      <div className="grid grid-cols-3 gap-2.5">
                        {STATS_DATA.map((stat, idx) => (
                          <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              delay: 0.15 + idx * 0.14,
                              type: 'spring',
                              stiffness: 150,
                            }}
                            whileTap={{ scale: 0.93 }}
                            className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm text-center space-y-1"
                          >
                            <div className={`text-2xl font-extrabold ${stat.color}`}>
                              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                            </div>
                            <p className="text-[10px] font-semibold text-slate-500 leading-tight">
                              {stat.label}
                            </p>
                          </motion.div>
                        ))}
                      </div>

                      <div className="space-y-2.5 pt-1">
                        <p className="text-xs font-semibold text-slate-500">
                          Sentuh momen yang paling sering kita alami 👇
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {VIBE_TAGS.map((tag, i) => {
                            const selected = activeTags.includes(tag);
                            return (
                              <motion.button
                                key={tag}
                                initial={{ opacity: 0, scale: 0.6 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.5 + i * 0.07, type: 'spring' }}
                                whileTap={{ scale: 0.88, rotate: -3 }}
                                onClick={() => toggleTag(tag)}
                                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                                  selected
                                    ? 'bg-[#0F172A] text-amber-400 border-[#0F172A] shadow-md'
                                    : 'bg-white text-slate-700 border-slate-200'
                                }`}
                              >
                                {selected ? '✨ ' : '#'}
                                {tag}
                              </motion.button>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* ---------- SCENE 3: TOP 5 MOMEN ---------- */}
                  {scene === 2 && (
                    <motion.div
                      key="scene-2"
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -50 }}
                      transition={{ duration: 0.45 }}
                      className="space-y-5"
                    >
                      <div className="space-y-1">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-amber-300">
                          <Trophy className="w-3.5 h-3.5" /> Bab 03 • Top 5 Magang
                        </span>
                        <h2 className="text-2xl font-extrabold leading-tight">
                          Momen Paling Sering <br /> Diputar di Ingatan
                        </h2>
                      </div>

                      <div className="space-y-3">
                        {TOP_MOMENTS.map((item, idx) => (
                          <motion.div
                            key={item.rank}
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              delay: 0.2 + idx * 0.14,
                              type: 'spring',
                              stiffness: 130,
                            }}
                            className="p-3 rounded-2xl bg-slate-950/30 border border-white/15 backdrop-blur-md space-y-2"
                          >
                            <div className="flex items-center gap-3">
                              <span className="text-xl font-black text-amber-300 font-mono w-7 shrink-0">
                                {item.rank}
                              </span>
                              <div className="min-w-0 flex-1">
                                <p className="text-xs font-bold text-white truncate">
                                  {item.title}
                                </p>
                                <p className="text-[11px] text-blue-100/80 truncate">
                                  {item.sub}
                                </p>
                              </div>
                            </div>
                            <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${item.percent}%` }}
                                transition={{
                                  delay: 0.45 + idx * 0.14,
                                  duration: 0.85,
                                  ease: 'easeOut',
                                }}
                                className="h-full rounded-full bg-gradient-to-r from-amber-300 to-sky-300"
                              />
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* ---------- SCENE 4: VIBE & ATMOSFER RUANGAN ---------- */}
                  {scene === 3 && (
                    <motion.div
                      key="scene-3"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.92 }}
                      transition={{ duration: 0.5 }}
                      className="space-y-5 text-center"
                    >
                      <div className="space-y-1">
                        <p className="text-xs font-bold uppercase tracking-widest text-amber-400">
                          Bab 04 • Vibe &amp; Atmosfer
                        </p>
                        <h2 className="text-2xl font-extrabold">
                          Energi Ruangan Ini
                        </h2>
                      </div>

                      <motion.div
                        onClick={() => setIsPersonaFlipped((f) => !f)}
                        whileTap={{ scale: 0.96 }}
                        className="relative w-full min-h-[320px] cursor-pointer select-none"
                      >
                        <AnimatePresence mode="wait">
                          {!isPersonaFlipped ? (
                            <motion.div
                              key="front-card"
                              initial={{ opacity: 0, rotateY: -80 }}
                              animate={{ opacity: 1, rotateY: 0 }}
                              exit={{ opacity: 0, rotateY: 80 }}
                              transition={{ duration: 0.4 }}
                              className="w-full min-h-[320px] p-6 rounded-3xl bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950 border border-white/15 shadow-2xl flex flex-col items-center justify-between"
                            >
                              <span className="px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-[10px] font-bold tracking-widest">
                                {INTERN_PERSONA.badge}
                              </span>

                              <div className="relative my-3 flex items-center justify-center">
                                <motion.div
                                  animate={{ rotate: 360 }}
                                  transition={{
                                    duration: 10,
                                    repeat: Infinity,
                                    ease: 'linear',
                                  }}
                                  className="w-24 h-24 rounded-full border border-dashed border-sky-400/50 flex items-start justify-center p-1"
                                >
                                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-lg shadow-amber-400" />
                                </motion.div>
                                <div className="absolute w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-sky-400 flex items-center justify-center shadow-xl">
                                  <Award className="w-8 h-8 text-white" />
                                </div>
                              </div>

                              <div className="space-y-2">
                                <h3 className="text-2xl font-black text-white">
                                  {INTERN_PERSONA.title}
                                </h3>
                                <p className="text-xs text-slate-300 leading-relaxed">
                                  {INTERN_PERSONA.subtitle}
                                </p>
                              </div>

                              <div className="flex flex-wrap justify-center gap-1.5 pt-2">
                                {INTERN_PERSONA.traits.map((trait) => (
                                  <span
                                    key={trait}
                                    className="px-2.5 py-1 rounded-lg bg-white/10 text-[10px] font-bold text-sky-300"
                                  >
                                    ✦ {trait}
                                  </span>
                                ))}
                              </div>
                            </motion.div>
                          ) : (
                            <motion.div
                              key="back-card"
                              initial={{ opacity: 0, rotateY: -80 }}
                              animate={{ opacity: 1, rotateY: 0 }}
                              exit={{ opacity: 0, rotateY: 80 }}
                              transition={{ duration: 0.4 }}
                              className="w-full min-h-[320px] p-6 rounded-3xl bg-gradient-to-br from-blue-600 to-slate-900 border border-amber-400/40 shadow-2xl flex flex-col justify-between text-left"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                                  {INTERN_PERSONA.secretTitle}
                                </span>
                                <Sparkles className="w-4 h-4 text-amber-300" />
                              </div>

                              <ul className="space-y-3 my-auto py-3">
                                {INTERN_PERSONA.secretFacts.map((fact, idx) => (
                                  <li
                                    key={idx}
                                    className="flex gap-2.5 text-xs text-slate-100 leading-relaxed"
                                  >
                                    <span className="text-amber-300 font-bold">
                                      0{idx + 1}.
                                    </span>
                                    <span>{fact}</span>
                                  </li>
                                ))}
                              </ul>

                              <p className="text-[11px] text-center text-sky-200/80 font-medium">
                                Ketuk lagi untuk kembali ke depan
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>

                      <p className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                        <RefreshCw className="w-3.5 h-3.5 text-amber-400" />
                        Ketuk kartu di atas untuk lihat cerita di baliknya
                      </p>
                    </motion.div>
                  )}

                  {/* ---------- SCENE 5: JEJAK & FASE PERJALANAN ---------- */}
                  {scene === 4 && (
                    <motion.div
                      key="scene-4"
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -30 }}
                      transition={{ duration: 0.45 }}
                      className="space-y-5"
                    >
                      <div className="space-y-1">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-blue-600">
                          <Layers className="w-3.5 h-3.5" /> Bab 05 • Jejak Perjalanan
                        </span>
                        <h2 className="text-2xl font-extrabold text-[#0F172A] leading-tight">
                          Dari Anak Baru  <br /> Jadi Lebih Tahu
                        </h2>
                      </div>

                      <div className="relative pl-5 space-y-3.5">
                        <motion.div
                          initial={{ scaleY: 0 }}
                          animate={{ scaleY: 1 }}
                          transition={{ duration: 1, ease: 'easeOut' }}
                          className="absolute left-1.5 top-2 bottom-2 w-0.5 bg-gradient-to-b from-blue-600 via-sky-500 to-amber-500 origin-top"
                        />

                        {JOURNEY_PHASES.map((item, idx) => (
                          <motion.div
                            key={item.phase}
                            initial={{ opacity: 0, x: 25 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              delay: 0.25 + idx * 0.22,
                              type: 'spring',
                              stiffness: 120,
                            }}
                            className="relative p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1"
                          >
                            <span className="absolute -left-[22px] top-5 w-3 h-3 rounded-full bg-blue-600 ring-4 ring-[#F8FAFC]" />
                            <p className="text-[10px] font-extrabold tracking-wider text-amber-600">
                              {item.phase}
                            </p>
                            <h3 className="text-sm font-extrabold text-[#0F172A]">
                              {item.title}
                            </h3>
                            <p className="text-xs text-slate-600 leading-relaxed">
                              {item.desc}
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* ---------- SCENE 6: ROLL FILM KENANGAN ---------- */}
                  {scene === 5 && (
                    <motion.div
                      key="scene-5"
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.92 }}
                      transition={{ duration: 0.45 }}
                      className="space-y-4 relative"
                    >
                      <AnimatePresence>
                        {isFlashing && (
                          <motion.div
                            initial={{ opacity: 0.85 }}
                            animate={{ opacity: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.22 }}
                            className="fixed inset-0 bg-white z-50 pointer-events-none"
                          />
                        )}
                      </AnimatePresence>

                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-widest text-amber-400">
                          Bab 06 • Reel Memori ({photoIdx + 1}/{FILM_PHOTOS.length})
                        </p>
                        <h2 className="text-2xl font-extrabold">Core Memories</h2>
                      </div>

                      <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-slate-900 shadow-2xl">
                        <motion.div
                          animate={{ y: [0, -28] }}
                          transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
                          className="absolute left-2 top-0 bottom-0 z-20 flex flex-col gap-3 py-2 pointer-events-none"
                        >
                          {Array.from({ length: 14 }).map((_, i) => (
                            <span key={i} className="w-1.5 h-3 rounded-sm bg-white/30" />
                          ))}
                        </motion.div>
                        <motion.div
                          animate={{ y: [-28, 0] }}
                          transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
                          className="absolute right-2 top-0 bottom-0 z-20 flex flex-col gap-3 py-2 pointer-events-none"
                        >
                          {Array.from({ length: 14 }).map((_, i) => (
                            <span key={i} className="w-1.5 h-3 rounded-sm bg-white/30" />
                          ))}
                        </motion.div>

                        <div className="relative h-[310px] w-full overflow-hidden bg-slate-800">
                          <AnimatePresence initial={false}>
                            <motion.img
                              key={FILM_PHOTOS[photoIdx].id}
                              src={FILM_PHOTOS[photoIdx].image}
                              alt={FILM_PHOTOS[photoIdx].date}
                              loading="eager"
                              decoding="async"
                              initial={{ opacity: 0, scale: 1.02, x: 0 }}
                              animate={{ opacity: 1, scale: 1.12, x: -8 }}
                              exit={{ opacity: 0 }}
                              transition={{
                                opacity: { duration: 0.22 },
                                scale: { duration: 7, ease: 'linear' },
                                x: { duration: 7, ease: 'linear' },
                              }}
                              className="absolute inset-0 w-full h-full object-cover will-change-transform"
                            />
                          </AnimatePresence>

                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent z-10" />

                          <motion.div
                            key={`cap-${photoIdx}`}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.25 }}
                            className="absolute bottom-4 left-6 right-6 z-20 space-y-1"
                          >
                            <span className="text-[10px] font-mono font-bold text-amber-400 tracking-wider">
                              {FILM_PHOTOS[photoIdx].date}
                            </span>
                            <p className="text-sm font-medium text-white leading-snug">
                              "{FILM_PHOTOS[photoIdx].caption}"
                            </p>
                          </motion.div>
                        </div>
                      </div>

                      <motion.button
                        whileTap={{ scale: 0.94 }}
                        onClick={handleNextPhoto}
                        className="w-full py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-bold flex items-center justify-center gap-2 backdrop-blur-md cursor-pointer"
                      >
                        <Camera className="w-4 h-4 text-amber-400" />
                        Jepret ke Foto Berikutnya
                      </motion.button>
                    </motion.div>
                  )}

                  {/* ---------- SCENE 7: APRESIASI SPESIAL ---------- */}
                  {scene === 6 && (
                    <motion.div
                      key="scene-6"
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -30 }}
                      transition={{ duration: 0.45 }}
                      className="space-y-5"
                    >
                      <div className="space-y-1">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-amber-300">
                          <Users className="w-3.5 h-3.5" /> Bab 07 • Terima Kasih Khusus
                        </span>
                        <h2 className="text-2xl font-extrabold leading-tight">
                          Untuk Orang-Orang di <br /> Balik Cerita Ini
                        </h2>
                      </div>

                      <div className="flex p-1 rounded-2xl bg-slate-950/35 border border-white/15">
                        {SHOUTOUTS.map((tabItem) => {
                          const isActive = activeShoutout === tabItem.id;
                          return (
                            <button
                              key={tabItem.id}
                              onClick={() => {
                                setActiveShoutout(tabItem.id);
                                setProgress(0);
                              }}
                              className={`relative flex-1 py-2.5 text-xs font-bold rounded-xl transition cursor-pointer ${
                                isActive ? 'text-slate-950' : 'text-sky-100/80'
                              }`}
                            >
                              {isActive && (
                                <motion.div
                                  layoutId="activeShoutoutPill"
                                  transition={{
                                    type: 'spring',
                                    stiffness: 300,
                                    damping: 25,
                                  }}
                                  className="absolute inset-0 bg-amber-400 rounded-xl shadow-md"
                                />
                              )}
                              <span className="relative z-10">{tabItem.tab}</span>
                            </button>
                          );
                        })}
                      </div>

                      <AnimatePresence mode="wait">
                        <motion.div
                          key={currentShoutout.id}
                          initial={{ opacity: 0, y: 18, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -15, scale: 0.96 }}
                          transition={{ duration: 0.35 }}
                          className="p-6 rounded-3xl bg-white/10 border border-white/20 backdrop-blur-md space-y-4 shadow-xl"
                        >
                          <div className="space-y-0.5">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                              {currentShoutout.role}
                            </p>
                            <h3 className="text-lg font-extrabold text-white">
                              {currentShoutout.recipient}
                            </h3>
                          </div>

                          <p className="text-sm text-sky-50 leading-relaxed">
                            "{currentShoutout.message}"
                          </p>

                          <div className="pt-2 flex items-center gap-2 text-[11px] text-amber-300 font-semibold">
                            <Heart className="w-3.5 h-3.5 fill-amber-300" />
                            Ketuk tab lain di atas untuk baca ucapan lainnya
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </motion.div>
                  )}

                  {/* ---------- SCENE 8: MINI-QUIZ INTERAKTIF ---------- */}
                  {scene === 7 && (
                    <motion.div
                      key="scene-7"
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -30 }}
                      transition={{ duration: 0.45 }}
                      className="space-y-5"
                    >
                      <div className="space-y-1.5">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-[11px] font-bold">
                          <Sparkles className="w-3.5 h-3.5" /> Bab 08 • Giliran Kamu!
                        </span>
                        <h2 className="text-2xl font-extrabold text-[#0F172A] leading-tight">
                         POV: Kalian Paling Sering Lihat Aku Lagi...
                        </h2>
                      </div>

                      <div className="space-y-2.5">
                        {INTERACTIVE_CHOICES.map((choice, idx) => {
                          const isPicked = selectedChoice?.id === choice.id;
                          return (
                            <motion.button
                              key={choice.id}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.15 + idx * 0.12 }}
                              whileTap={{ scale: 0.96 }}
                              onClick={() => handlePickChoice(choice)}
                              className={`w-full p-4 rounded-2xl text-left flex items-center justify-between border transition cursor-pointer ${
                                isPicked
                                  ? 'bg-[#0F172A] text-white border-[#0F172A] shadow-lg'
                                  : 'bg-white text-slate-800 border-slate-200 hover:border-blue-400'
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <span className="text-2xl">{choice.emoji}</span>
                                <span className="text-sm font-bold">{choice.title}</span>
                              </div>
                              {isPicked && (
                                <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0" />
                              )}
                            </motion.button>
                          );
                        })}
                      </div>

                      <AnimatePresence mode="wait">
                        {selectedChoice ? (
                          <motion.div
                            key={selectedChoice.id}
                            initial={{ opacity: 0, y: 15, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0 }}
                            className="p-4 rounded-2xl bg-blue-600 text-white text-xs leading-relaxed shadow-lg shadow-blue-600/25"
                          >
                            <p className="font-bold text-amber-300 mb-1">
                              Reply :
                            </p>
                            "{selectedChoice.reply}"
                          </motion.div>
                        ) : (
                          <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center text-xs text-slate-400 pt-1"
                          >
                            Ketuk salah satu pilihan di atas untuk melihat pesan rahasia
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  )}

                  {/* ---------- SCENE 9: SURAT BERSEGEL ---------- */}
                  {scene === 8 && (
                    <motion.div
                      key="scene-8"
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, y: -30 }}
                      transition={{ duration: 0.45 }}
                      className="flex flex-col items-center justify-center h-full"
                    >
                      <AnimatePresence mode="wait">
                        {!envelopeOpen ? (
                          <motion.div
                            key="closed-envelope"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 1.15 }}
                            transition={{ duration: 0.4 }}
                            className="w-full text-center space-y-6"
                          >
                            <div className="space-y-1.5">
                              <p className="text-xs font-bold uppercase tracking-widest text-amber-400">
                                Bab 09 • Pesan Terakhir
                              </p>
                              <h2 className="text-2xl font-extrabold">
                                Ada Surat Buat Kalian
                              </h2>
                            </div>

                            <motion.div
                              animate={{ y: [0, -8, 0] }}
                              transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: 'easeInOut',
                              }}
                              onClick={() => setEnvelopeOpen(true)}
                              whileTap={{ scale: 0.95 }}
                              className="relative mx-auto w-full max-w-[310px] h-52 rounded-3xl bg-gradient-to-br from-slate-800 to-slate-900 border border-white/15 shadow-2xl flex flex-col items-center justify-center cursor-pointer overflow-hidden"
                            >
                              <div className="absolute top-0 inset-x-0 h-24 bg-white/5 border-b border-white/10 rounded-b-[100%]" />
                              <motion.div
                                animate={{ scale: [1, 1.12, 1] }}
                                transition={{ duration: 1.6, repeat: Infinity }}
                                className="relative z-10 w-16 h-16 rounded-full bg-gradient-to-tr from-amber-600 to-amber-400 shadow-lg shadow-amber-500/40 flex flex-col items-center justify-center text-slate-950 font-extrabold"
                              >
                                <Mail className="w-6 h-6" />
                                <span className="text-[9px] tracking-tighter">BUKA</span>
                              </motion.div>
                              <p className="relative z-10 mt-5 text-xs text-slate-300 font-medium">
                                Ketuk segel emas untuk membuka surat
                              </p>
                            </motion.div>
                          </motion.div>
                        ) : (
                          <motion.div
                            key="opened-letter"
                            initial={{ opacity: 0, y: 50, scale: 0.92 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{
                              type: 'spring',
                              stiffness: 120,
                              damping: 18,
                            }}
                            className="w-full max-h-[470px] overflow-y-auto p-6 rounded-3xl bg-white text-[#0F172A] shadow-2xl space-y-3.5"
                          >
                            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600">
                                <Heart className="w-3.5 h-3.5 fill-blue-600" /> Untuk{' '}
                                {STORY_CONFIG.instansi}
                              </span>
                              <span className="text-[10px] font-mono text-slate-400">
                                31 DES 2026
                              </span>
                            </div>

                            {FAREWELL_LETTER.map((para, idx) => (
                              <motion.p
                                key={idx}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 + idx * 0.22 }}
                                className="text-[13px] text-slate-700 leading-relaxed"
                              >
                                {para}
                              </motion.p>
                            ))}

                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: 1.4 }}
                              className="pt-3 border-t border-slate-100 flex items-center justify-between"
                            >
                              <div>
                                <p className="text-sm font-extrabold text-[#0F172A]">
                                  {STORY_CONFIG.nama}
                                </p>
                                <p className="text-[11px] text-slate-500">
                                  {STORY_CONFIG.peran}
                                </p>
                              </div>
                              <button
                                onClick={() => goToScene(TOTAL_SCENES - 1)}
                                className="px-3.5 py-2 rounded-xl bg-[#0F172A] text-white text-xs font-bold cursor-pointer"
                              >
                                Ke Penutup →
                              </button>
                            </motion.div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  )}

                  {/* ---------- SCENE 10: EPILOG & CREDITS ---------- */}
                  {scene === 9 && (
                    <motion.div
                      key="scene-9"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6 }}
                      className="text-center space-y-5"
                    >
                      <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 2.5, repeat: Infinity }}
                        className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-tr from-amber-500 to-yellow-300 text-slate-950 flex items-center justify-center shadow-xl shadow-amber-500/30"
                      >
                        <Sparkles className="w-8 h-8" />
                      </motion.div>

                      <div className="space-y-2">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-400">
                          Bab 10 • That&apos;s A Wrap!
                        </p>
                        <h2 className="text-3xl font-extrabold leading-tight">
                          Sampai Jumpa di <br /> Kesempatan Terbaik!
                        </h2>
                        <p className="text-xs text-slate-400 max-w-[280px] mx-auto leading-relaxed">
                          Terima kasih sudah jadi bagian dari cerita 2026-ku. Tetap jaga silaturahmi ya!
                        </p>
                      </div>

                      <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-left grid grid-cols-2 gap-3">
                        <div>
                          <p className="text-[10px] text-slate-400 uppercase font-bold">
                            Periode
                          </p>
                          <p className="text-xs font-bold text-white mt-0.5">
                            Sept – Des 2026
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-400 uppercase font-bold">
                            Vibe Era
                          </p>
                          <p className="text-xs font-bold text-amber-400 mt-0.5">
                            {INTERN_PERSONA.title}
                          </p>
                        </div>
                      </div>

                      <div className="relative pt-1 flex flex-col items-center">
                        <AnimatePresence>
                          {floatingClaps.map((item) => (
                            <motion.span
                              key={item.id}
                              initial={{ opacity: 1, y: 0, x: item.x, scale: 0.8 }}
                              animate={{ opacity: 0, y: -110, scale: 1.4 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.9, ease: 'easeOut' }}
                              className="absolute -top-4 text-2xl pointer-events-none select-none"
                            >
                              🙌
                            </motion.span>
                          ))}
                        </AnimatePresence>

                        <motion.button
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={handleHighFive}
                          className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-blue-600 to-sky-500 text-white font-bold text-sm shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2.5 cursor-pointer"
                        >
                          <Hand className="w-5 h-5" />
                          {highFives === 0
                            ? 'Kirim Tos Perpisahan!'
                            : `Tos Terkirim! (${highFives}x 🙌)`}
                        </motion.button>
                      </div>

                      <button
                        onClick={handleReplay}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition cursor-pointer pt-1"
                      >
                        <RotateCcw className="w-3.5 h-3.5" /> Putar Ulang dari Awal
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* BOTTOM NAVIGATION */}
              <footer className="px-5 pb-5 pt-2 flex items-center justify-between z-30">
                <button
                  onClick={() => goToScene(scene - 1)}
                  disabled={scene === 0}
                  className={`flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer disabled:opacity-25 disabled:cursor-not-allowed ${
                    isLightScene
                      ? 'bg-slate-200/80 text-slate-800'
                      : 'bg-white/10 text-white'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" /> Kembali
                </button>

                <span
                  className={`text-[10px] font-medium ${
                    isLightScene ? 'text-slate-400' : 'text-white/50'
                  }`}
                >
                  {effectivePaused
                    ? 'Dijeda'
                    : scene === TOTAL_SCENES - 1
                    ? 'Selesai'
                    : 'Geser • Tahan untuk jeda'}
                </span>

                <button
                  onClick={() => goToScene(scene + 1)}
                  disabled={scene === TOTAL_SCENES - 1}
                  className={`flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer disabled:opacity-25 disabled:cursor-not-allowed ${
                    isLightScene
                      ? 'bg-[#0F172A] text-white'
                      : 'bg-amber-400 text-slate-950'
                  }`}
                >
                  Lanjut <ChevronRight className="w-4 h-4" />
                </button>
              </footer>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}