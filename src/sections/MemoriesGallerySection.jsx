import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { galleryImages } from '../assets/content';
import SectionTitle from '../components/SectionTitle';

export default function MemoriesGallerySection() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section id="memories" className="relative px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Memories"
          title="The moments I keep close"
          subtitle="These are the mother-and-child memories that still feel warm every time I think of them."
        />

        <div className="mt-16 columns-1 gap-6 space-y-6 md:columns-2 xl:columns-3">
          {galleryImages.map((image, index) => (
            <motion.button
              key={image.src}
              type="button"
              className="group relative w-full overflow-hidden rounded-[1.65rem] border border-white/10 bg-white/5 text-left shadow-glass"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: index * 0.05, duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => setSelectedImage(image)}
            >
              <span className="queen-badge">
                <span className="crown">👑</span>
                <span>Queen</span>
              </span>
              <img
                src={image.src}
                alt={image.alt}
                className={`h-auto w-full object-cover transition duration-700 group-hover:scale-110 photo-frame ${index % 2 === 0 ? 'round' : 'square'}`}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/12 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 p-5 opacity-0 transition duration-500 group-hover:opacity-100">
                <p className="text-sm uppercase tracking-[0.3em] text-blush-100/70">Open memory</p>
                <p className="mt-2 text-lg text-white">{image.alt}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 z-[85] flex items-center justify-center bg-black/80 px-4 py-10 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              className="relative max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-glass"
              initial={{ scale: 0.92, y: 18 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 18 }}
              transition={{ duration: 0.35 }}
              onClick={(event) => event.stopPropagation()}
            >
              <img src={selectedImage.src} alt={selectedImage.alt} className="max-h-[82vh] w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-blush-100/70">Memory captured</p>
                <p className="mt-2 text-2xl font-display text-white">{selectedImage.alt}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}