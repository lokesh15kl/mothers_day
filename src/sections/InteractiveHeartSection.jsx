import { motion } from 'framer-motion';
import { useState } from 'react';
import SectionTitle from '../components/SectionTitle';

export default function InteractiveHeartSection() {
  const [hearts, setHearts] = useState([]);
  const [pointer, setPointer] = useState({ x: 50, y: 50 });

  const createHeart = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const nextHeart = {
      id: `${Date.now()}-${Math.random()}`,
      x: ((event.clientX - bounds.left) / bounds.width) * 100,
      y: ((event.clientY - bounds.top) / bounds.height) * 100,
      size: 18 + Math.random() * 24,
      drift: (Math.random() - 0.5) * 80,
    };

    setHearts((value) => [...value, nextHeart]);
    window.setTimeout(() => {
      setHearts((value) => value.filter((heart) => heart.id !== nextHeart.id));
    }, 2200);
  };

  return (
    <section id="heart-section" className="relative px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Interactive love"
          title="Tap for a tiny hug back"
          subtitle="Every click sends a little heart your way, like the love I keep trying to return to you."
        />

        <motion.div
          className="glass-panel relative mt-16 min-h-[420px] overflow-hidden rounded-[2rem] border border-white/10 p-6"
          onClick={createHeart}
          onMouseMove={(event) => {
            const bounds = event.currentTarget.getBoundingClientRect();
            setPointer({ x: event.clientX - bounds.left, y: event.clientY - bounds.top });
          }}
          whileTap={{ scale: 0.996 }}
        >
          <div
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,140,180,0.28),transparent_60%)] blur-2xl"
            style={{ left: pointer.x, top: pointer.y, width: 240, height: 240 }}
          />

          <div className="relative flex min-h-[360px] flex-col items-center justify-center text-center">
            <p className="text-xs uppercase tracking-[0.45em] text-blush-100/70">Interactive canvas</p>
            <h2 className="mt-4 font-display text-4xl text-white sm:text-5xl">Every click sends a little love upward</h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-white/70">The hearts bloom, float, and fade like the tiny gestures I wish I could give back to you every day.</p>
          </div>

          {hearts.map((heart) => (
            <motion.span
              key={heart.id}
              className="pointer-events-none absolute text-blush-200"
              style={{ left: `${heart.x}%`, top: `${heart.y}%`, fontSize: heart.size }}
              initial={{ opacity: 0, scale: 0.2, x: 0, y: 0 }}
              animate={{ opacity: [0, 1, 0], scale: [0.2, 1.2, 1], y: [0, -160], x: [0, heart.drift] }}
              transition={{ duration: 2.2, ease: 'easeOut' }}
            >
              ❤️
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}