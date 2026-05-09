import { motion } from 'framer-motion';
import { tributeVideo } from '../assets/content';

export default function VideoTributeSection() {
  return (
    <section id="video-tribute" className="relative px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.45em] text-blush-200/70">Video tribute</p>
          <h2 className="font-display text-4xl leading-tight text-white sm:text-5xl md:text-6xl">Mom, this one is for you</h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-white/70">
            Let the motion, light, and sound carry the feeling that I struggle to say out loud.
          </p>
        </div>

        <motion.div
          className="neon-ring glass-panel overflow-hidden rounded-[2rem] p-3"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10">
            <video
              className="aspect-video w-full h-full object-contain object-center"
              autoPlay
              loop
              muted
              playsInline
              poster={tributeVideo.poster}
            >
              <source src={tributeVideo.src} type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}