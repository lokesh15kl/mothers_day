import { motion } from 'framer-motion';
import { useMousePosition } from '../hooks/useMousePosition';

export default function CursorFollower() {
  const { x, y } = useMousePosition();

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[70] hidden h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(244,114,182,0.22),transparent_65%)] blur-2xl lg:block"
      animate={{ x: x - 88, y: y - 88 }}
      transition={{ type: 'spring', stiffness: 90, damping: 18, mass: 0.15 }}
    />
  );
}
