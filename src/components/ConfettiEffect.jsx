import { useEffect, useRef } from 'react';

const COLORS = [
  '#6D4AFF', '#A855F7', '#FFC107', '#4CAF50',
  '#FF5252', '#FF6B35', '#3B82F6', '#EC4899'
];

export default function ConfettiEffect({ active }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!active || !containerRef.current) return;

    const container = containerRef.current;
    container.innerHTML = '';

    const pieces = Array.from({ length: 60 }, (_, i) => {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';

      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      const left = Math.random() * 100;
      const delay = Math.random() * 0.5;
      const duration = 1.5 + Math.random() * 1.5;
      const size = 6 + Math.random() * 8;
      const isCircle = Math.random() > 0.5;

      piece.style.cssText = `
        left: ${left}%;
        background: ${color};
        animation-duration: ${duration}s;
        animation-delay: ${delay}s;
        width: ${size}px;
        height: ${size}px;
        border-radius: ${isCircle ? '50%' : '2px'};
      `;

      return piece;
    });

    pieces.forEach(p => container.appendChild(p));

    const timer = setTimeout(() => {
      if (container) container.innerHTML = '';
    }, 3000);

    return () => clearTimeout(timer);
  }, [active]);

  return <div className="confetti-container" ref={containerRef} aria-hidden="true" />;
}
