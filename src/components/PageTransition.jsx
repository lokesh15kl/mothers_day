import { motion } from 'framer-motion';

export default function PageTransition({ children, className = '' }) {
  return (
    <motion.main
      data-page-root
      className={className}
      initial={{ opacity: 0, y: 28, filter: 'blur(12px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, y: -22, filter: 'blur(12px)' }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      {children}
    </motion.main>
  );
}