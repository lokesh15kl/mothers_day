import { useEffect } from 'react';

export default function ClickHearts() {
  useEffect(() => {
    const container = document.createElement('div');
    container.id = 'click-hearts-root';
    Object.assign(container.style, {
      position: 'fixed',
      left: '0',
      top: '0',
      right: '0',
      bottom: '0',
      pointerEvents: 'none',
      zIndex: 9999,
    });
    document.body.appendChild(container);

    const colors = ['#FF7AA2', '#FFD1DC', '#FFD6A5', '#FF9AA2', '#FFC4E1'];

    function handleClick(e) {
      const heart = document.createElement('span');
      heart.className = 'click-heart';
      heart.textContent = '❤';
      const size = 18 + Math.round(Math.random() * 30);
      heart.style.left = `${e.clientX}px`;
      heart.style.top = `${e.clientY}px`;
      heart.style.fontSize = `${size}px`;
      heart.style.color = colors[Math.floor(Math.random() * colors.length)];
      container.appendChild(heart);

      // Remove after animation
      setTimeout(() => {
        heart.remove();
      }, 1600);
    }

    document.addEventListener('click', handleClick);

    return () => {
      document.removeEventListener('click', handleClick);
      container.remove();
    };
  }, []);

  return null;
}
