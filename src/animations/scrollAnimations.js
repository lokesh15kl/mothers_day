import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function revealSection(section, selector = '.reveal-item', options = {}) {
  if (!section) {
    return;
  }

  const items = section.querySelectorAll(selector);

  if (!items.length) {
    return;
  }

  gsap.fromTo(
    items,
    {
      y: 40,
      opacity: 0,
      filter: 'blur(14px)',
    },
    {
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      duration: 1.1,
      ease: 'power3.out',
      stagger: options.stagger ?? 0.12,
      scrollTrigger: {
        trigger: section,
        start: options.start ?? 'top 80%',
        end: options.end ?? 'bottom 60%',
        toggleActions: 'play none none reverse',
      },
    },
  );
}
