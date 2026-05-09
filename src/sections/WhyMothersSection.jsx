import { motion } from 'framer-motion';
import { whyMothersMatter } from '../assets/content';
import SectionTitle from '../components/SectionTitle';

export default function WhyMothersSection() {
  return (
    <section id="why-mothers" className="relative px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Why mothers matter"
          title="Why I will always need you"
          subtitle="Everything I know about strength, tenderness, memory, and sacrifice started with watching you love me."
        />

        <div className="relative mt-16 grid gap-6 lg:grid-cols-2">
          <div className="absolute left-[26px] top-0 hidden h-full w-px bg-gradient-to-b from-blush-300/50 via-white/20 to-transparent lg:block" />
          {whyMothersMatter.map((step, index) => (
            <motion.article
              key={step.title}
              className="reveal-item glass-panel relative rounded-[1.65rem] p-6 pl-6 lg:pl-16"
              initial={{ opacity: 0, x: index % 2 === 0 ? -24 : 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: index * 0.08 }}
            >
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-blush-300/25 to-white/10 font-display text-2xl text-blush-100 shadow-glow">
                {step.icon}
              </div>
              <h3 className="font-display text-3xl text-white">{step.title}</h3>
              <p className="mt-4 max-w-xl text-sm leading-7 text-white/70">{step.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}