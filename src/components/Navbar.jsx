import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { FiHeart, FiMusic, FiPause } from 'react-icons/fi';

const links = [
  { label: 'Home', to: '/' },
  { label: 'Love', to: '/love' },
  { label: 'Memories', to: '/memories' },
  { label: 'Tribute', to: '/tribute' },
  { label: 'Thank You', to: '/thank-you' },
];

export default function Navbar({ isPlaying, onToggleMusic }) {
  return (
    <motion.header
      className="glass-nav fixed left-0 top-0 z-[60] w-full"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <NavLink
          to="/"
          className="group flex items-center gap-2 text-left transition duration-300 hover:opacity-90"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-blush-200 shadow-glow transition duration-300 group-hover:scale-105">
            <FiHeart />
          </span>
          <span>
            <span className="block font-display text-lg leading-none text-white sm:text-xl">Mother&apos;s Day</span>
            <span className="text-xs uppercase tracking-[0.35em] text-white/45">Cinematic Tribute</span>
          </span>
        </NavLink>

        <nav className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2 py-2 backdrop-blur-xl lg:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                [
                  'rounded-full px-4 py-2 text-sm transition',
                  isActive ? 'bg-white/12 text-white shadow-glow' : 'text-white/70 hover:bg-white/10 hover:text-white',
                ].join(' ')
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <motion.button
          type="button"
          onClick={onToggleMusic}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-gradient-to-r from-blush-500/20 via-white/10 to-white/5 px-4 py-2 text-sm font-medium text-white shadow-glow backdrop-blur-xl transition hover:border-blush-300/30"
        >
          {isPlaying ? <FiPause /> : <FiMusic />}
          <span className="hidden sm:inline">{isPlaying ? 'Pause Song' : 'Play Song'}</span>
        </motion.button>
      </div>
    </motion.header>
  );
}
