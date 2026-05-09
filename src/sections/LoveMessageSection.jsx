import { motion } from 'framer-motion';
import { loveCards } from '../assets/content';
import SectionTitle from '../components/SectionTitle';

export default function LoveMessageSection() {
  return (
    <section id="love-message" className="relative px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Love notes"
          title="Words I would say to you"
          subtitle="If I could sit beside you and start over, these are the things I would whisper first."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {loveCards.map((card, index) => (
            <motion.article
              key={card.title}
              className="reveal-item glass-panel group rounded-[1.75rem] p-6 transition duration-300 hover:-translate-y-1"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.08, duration: 0.6 }}
              whileHover={{ rotateX: 4, rotateY: -4, y: -4 }}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-blush-300/30 to-white/10 text-lg shadow-glow">
                {String(index + 1).padStart(2, '0')}
              </div>
              <h3 className="mt-5 font-display text-3xl text-white">{card.title}</h3>
              <p className="mt-4 text-sm leading-7 text-white/70">{card.quote}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}