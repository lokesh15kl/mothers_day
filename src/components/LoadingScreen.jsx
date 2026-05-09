import { motion } from 'framer-motion';

export default function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[90] flex items-center justify-center overflow-hidden bg-[#060409]"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6 } }}
    >
      <div className="absolute inset-0 bg-hero-radial opacity-80" />
      <div className="absolute inset-0 noise-overlay opacity-40" />
      <motion.div
        className="relative flex flex-col items-center gap-5 rounded-[2rem] border border-white/10 bg-white/5 px-8 py-10 text-center backdrop-blur-2xl"
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <motion.div
          className="h-20 w-20 rounded-full bg-gradient-to-br from-blush-300 via-blush-500 to-white shadow-glow"
          animate={{ scale: [1, 1.06, 1], opacity: [0.68, 1, 0.68] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div>
          <p className="font-display text-3xl text-white">Preparing the tribute</p>
          <p className="mt-2 text-sm uppercase tracking-[0.4em] text-blush-200/70">A cinematic moment is loading</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
