import React, { useEffect, useState } from 'react';

const icons = ['❤️', '💖', '💕', '🦖', '🦕', '💘', '✨', '🌸', '🌹', '🥰'];

function generateHeart(initialSpread = false) {
  const id = Math.random().toString(36).substring(2, 9) + Date.now();
  const duration = Math.random() * 3 + 4.5; // Entre 4.5s y 7.5s
  const delay = initialSpread ? -(Math.random() * duration) : 0; // Si es inicial, ya está en pleno vuelo
  const size = Math.random() * 16 + 15; // 15px a 31px
  const left = Math.random() * 96; // 0vw a 96vw
  const drift = (Math.random() - 0.5) * 40; // Desplazamiento lateral sutil

  return {
    id,
    icon: icons[Math.floor(Math.random() * icons.length)],
    left,
    duration,
    delay,
    size,
    drift
  };
}

export default function FloatingHearts() {
  const [items, setItems] = useState(() => {
    // Generar un lote inicial de 25 corazones ya flotando en pantalla
    return Array.from({ length: 25 }, () => generateHeart(true));
  });

  useEffect(() => {
    // Generar un nuevo corazón continuamente cada 280ms
    const interval = setInterval(() => {
      setItems((prev) => {
        const next = [...prev, generateHeart(false)];
        // Mantener un flujo constante de unos 35-40 elementos activos
        if (next.length > 40) {
          return next.slice(next.length - 40);
        }
        return next;
      });
    }, 280);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hearts-container" aria-hidden="true">
      {items.map((item) => (
        <span
          key={item.id}
          className="floating-heart"
          style={{
            left: `${item.left}vw`,
            fontSize: `${item.size}px`,
            animationDuration: `${item.duration}s`,
            animationDelay: `${item.delay}s`,
            '--drift': `${item.drift}px`
          }}
        >
          {item.icon}
        </span>
      ))}
    </div>
  );
}
