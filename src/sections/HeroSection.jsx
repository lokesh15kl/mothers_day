import { motion } from 'framer-motion';
import { useState } from 'react';
import { heroMedia } from '../assets/content';

export default function HeroSection({ onOpenLove, onOpenMemories }) {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [videoError, setVideoError] = useState(false);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden px-4 pb-16 pt-28 sm:px-6 lg:px-8"
      onMouseMove={(event) => {
        const { innerWidth, innerHeight } = window;
        setPointer({ x: (event.clientX / innerWidth - 0.5) * 20, y: (event.clientY / innerHeight - 0.5) * 20 });
      }}
    >
      <div className="absolute inset-0 bg-hero-radial" />
      <div className="absolute inset-0 soft-grid opacity-25" />
      <div className="absolute inset-0 noise-overlay opacity-40" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/60 to-transparent" />

      {!videoError ? (
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1.14 }}
          transition={{ duration: 18, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
          style={{ transform: `translate3d(${pointer.x * 0.35}px, ${pointer.y * 0.35}px, 0)` }}
        >
          <video
            className="absolute inset-0 h-full w-full object-cover opacity-70"
            autoPlay
            loop
            muted
            playsInline
            poster={heroMedia.poster}
            onError={() => setVideoError(true)}
          >
            <source src={heroMedia.video} type="video/mp4" />
          </video>
        </motion.div>
      ) : (
        <div
          className="absolute inset-0 bg-cover bg-center opacity-70"
          style={{
            backgroundImage:
              'linear-gradient(180deg, rgba(9,6,13,0.26), rgba(9,6,13,0.82)), url(https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=1600&q=80)',
          }}
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-b from-[#09060d]/20 via-[#09060d]/55 to-[#09060d]" />

      <div className="relative mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="max-w-3xl">
          <motion.p
            className="mb-5 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.45em] text-blush-100/80 backdrop-blur-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
          >
            From your child, with all my love
          </motion.p>

          <motion.h1
            className="premium-heading font-display text-6xl leading-[0.95] text-white sm:text-7xl md:text-8xl lg:text-[7.5rem]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.9 }}
          >
            Happy Mother&apos;s Day <span className="text-blush-200">❤️</span>
          </motion.h1>

          <motion.p
            className="mt-6 max-w-2xl text-lg leading-8 text-white/70 sm:text-xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32, duration: 0.8 }}
          >
            You gave me everything I needed before I ever knew how to ask. This story is my way of saying thank you, softly and forever.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.46, duration: 0.8 }}
          >
            <motion.button
              type="button"
              onClick={onOpenLove}
              whileHover={{ scale: 1.03, boxShadow: '0 0 36px rgba(255, 120, 160, 0.35)' }}
              whileTap={{ scale: 0.98 }}
              className="rounded-full bg-gradient-to-r from-blush-400 via-blush-500 to-white px-7 py-4 text-sm font-semibold text-[#130b19] shadow-glow transition"
            >
              Read my love note
            </motion.button>
            <button
              type="button"
              onClick={onOpenMemories}
              className="rounded-full border border-white/15 bg-white/5 px-7 py-4 text-sm font-semibold text-white/90 backdrop-blur-xl transition hover:border-blush-300/30 hover:bg-white/10"
            >
              Open our memories
            </button>
          </motion.div>
        </div>

        <motion.div
          className="relative mx-auto w-full max-w-xl"
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.32, duration: 0.8 }}
        >
          <div className="glass-panel neon-ring relative overflow-hidden rounded-[2rem] p-4 shadow-glass">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-blush-300/10" />
            <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/20">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-blush-300/20 via-white/10 to-transparent">
                <img
                  src={videoError ? heroMedia.fallbackPoster : heroMedia.poster}
                  alt="Mother and child sharing a soft moment"
                  className="h-full w-full object-cover opacity-85"
                />
              </div>
              <div className="absolute inset-x-4 bottom-4 rounded-[1.25rem] border border-white/10 bg-[#0d0912]/65 p-4 backdrop-blur-xl">
                <p className="text-xs uppercase tracking-[0.35em] text-blush-100/70">A child&apos;s tribute</p>
                <p className="mt-2 font-display text-2xl text-white">I carry your love everywhere.</p>
              </div>
            </div>
          </div>

          <div className="absolute -left-6 top-10 rounded-full border border-white/10 bg-white/10 px-4 py-3 text-sm text-white/80 shadow-glass backdrop-blur-xl">
            Your voice in my heart
          </div>
          <div className="absolute -right-4 bottom-10 rounded-full border border-white/10 bg-white/10 px-4 py-3 text-sm text-white/80 shadow-glass backdrop-blur-xl">
            Your hands, my home
          </div>
        </motion.div>
      </div>

      <FloatingHearts />
    </section>
  );
}

function FloatingHearts() {
  const hearts = Array.from({ length: 7 });

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {hearts.map((_, index) => (
        <motion.span
          key={index}
          className="absolute text-blush-200/50"
          style={{ left: `${10 + index * 12}%`, bottom: '-20px' }}
          animate={{ y: [0, -200 - index * 10], opacity: [0, 1, 0], x: [0, index % 2 === 0 ? 18 : -18] }}
          transition={{ duration: 6 + index * 0.6, repeat: Infinity, delay: index * 0.7, ease: 'easeInOut' }}
        >
          ❤️
        </motion.span>
      ))}
    </div>
  );
}