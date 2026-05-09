import { FaPinterestP } from 'react-icons/fa';
import { FiInstagram, FiYoutube } from 'react-icons/fi';
import { socialLinks } from '../assets/content';

const socialIcons = {
  Instagram: FiInstagram,
  Pinterest: FaPinterestP,
  YouTube: FiYoutube,
};

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#07050a] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <div>
          <p className="text-sm text-white/55">Made with love from your child</p>
          <p className="mt-2 font-display text-2xl text-white">A cinematic tribute to the most important story in my life.</p>
        </div>

        <div className="flex items-center gap-3">
          {socialLinks.map((link) => {
            const Icon = socialIcons[link.label];

            return (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                aria-label={link.label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/75 transition hover:border-blush-300/30 hover:bg-white/10 hover:text-white"
              >
                <Icon />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}