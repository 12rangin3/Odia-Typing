import { useEffect, useState } from 'react';
import { FLOATING_ODIA_LETTERS } from '../data/keyboardLayout';

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export default function BackgroundLetters({ enabled = true }) {
  const [letters, setLetters] = useState([]);

  useEffect(() => {
    if (!enabled) return;

    const timer = setInterval(() => {
      setLetters((prev) => {
        const next = {
          char: FLOATING_ODIA_LETTERS[randomInt(0, FLOATING_ODIA_LETTERS.length - 1)],
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          left: randomInt(5, 90),
          top: randomInt(5, 90),
          size: randomInt(2, 5),
          duration: randomInt(2500, 4000),
        };
        return [...prev.slice(-17), next];
      });
    }, 500);

    return () => clearInterval(timer);
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="mf-bg-odia-letters" aria-hidden="true">
      {letters.map((item) => (
        <span
          key={item.id}
          className="mf-bg-odia-letter"
          style={{
            left: `${item.left}%`,
            top: `${item.top}%`,
            fontSize: `${item.size}rem`,
            animationDuration: `${item.duration}ms`,
          }}
        >
          {item.char}
        </span>
      ))}
    </div>
  );
}
