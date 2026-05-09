import { motion } from 'framer-motion';
import { finalVideo } from '../assets/content';

export default function FinalThankYouSection() {
  const confettiGif = 'https://media.giphy.com/media/3oEjI6SIIHBdRxXI40/giphy.gif';
  const balloonColors = ['🎈','🎈','🎈','🎈','🎈'];
  return (
    <section id="thank-you" className="relative flex min-h-screen items-center overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
      <div className="absolute inset-0">
        <video
          className="h-full w-full object-cover opacity-45"
          autoPlay
          loop
          muted
          playsInline
          poster={finalVideo.poster}
        >
          <source src={finalVideo.src} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#09060d]/60 via-[#09060d]/55 to-[#09060d]" />
      </div>

      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 18 }).map((_, index) => (
          <motion.span
            key={`petal-${index}`}
            className="petal absolute text-blush-200/60"
            style={{ left: `${index * 6}%`, top: '-20px', fontSize: 18 + (index % 4) * 6 }}
            animate={{ y: ['0vh', '120vh'], x: [0, index % 2 === 0 ? 60 : -60], rotate: [0, 180, 320], opacity: [0, 1, 0] }}
            transition={{ duration: 8 + index * 0.22, repeat: Infinity, delay: index * 0.35, ease: 'easeInOut' }}
          >
            ❀
          </motion.span>
        ))}

        {/* Floating balloons */}
        {balloonColors.map((b, i) => (
          <motion.div
            key={`balloon-${i}`}
            className="balloon"
            style={{ left: `${8 + i * 18}%` }}
            animate={{ translateY: ['0vh', '-86vh'], rotate: [0, 6, -6], opacity: [0, 1, 1] }}
            transition={{ duration: 10 + i * 1.2, repeat: Infinity, repeatType: 'loop', delay: i * 0.6, ease: 'easeInOut' }}
          >
            <span className="shape" style={{ fontSize: 28 + (i % 3) * 8 }}>{i % 2 === 0 ? '🎈' : '🎈'}</span>
          </motion.div>
        ))}

        {/* Confetti / celebration GIF */}
        <img src={confettiGif} alt="confetti" className="gif-overlay" aria-hidden="true" />
      </div>

      <div className="relative mx-auto max-w-5xl text-center">
        <motion.p
          className="mb-4 text-xs uppercase tracking-[0.45em] text-blush-100/70"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          A love note to our queen
        </motion.p>
        <motion.h2
          className="font-display text-6xl leading-tight text-white sm:text-7xl md:text-8xl"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          Thank You, Queen <span className="text-blush-200">👑</span>
        </motion.h2>
        <motion.p
          className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/70 sm:text-xl"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          For every quiet sacrifice, every encouraging word, and the love that raised me — you are our queen, today and always.
        </motion.p>
      </div>
    </section>
  );
}