import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import LoveMessageSection from '../sections/LoveMessageSection';
import WhyMothersSection from '../sections/WhyMothersSection';

export default function LovePage() {
  const navigate = useNavigate();

  return (
    <PageTransition className="relative z-10 px-4 pt-28 pb-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div className="mb-10 max-w-3xl" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="text-xs uppercase tracking-[0.45em] text-blush-100/70">From child to mother</p>
          <h1 className="mt-4 font-display text-5xl leading-tight text-white sm:text-6xl md:text-7xl">Every line here is written like a child holding your hand.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">This chapter keeps the focus on you, Mom. It&apos;s the part of the story where I say the things I should have said sooner.</p>
          <button onClick={() => navigate('/memories')} className="mt-8 rounded-full bg-gradient-to-r from-blush-400 via-blush-500 to-white px-6 py-3 text-sm font-semibold text-[#130b19] shadow-glow">
            Open our memories
          </button>
        </motion.div>

        <LoveMessageSection />
        <WhyMothersSection />
      </div>
    </PageTransition>
  );
}