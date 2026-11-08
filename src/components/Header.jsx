import React from 'react';

export default function Header() {
  return (
    <header className="hero-card">
      <div className="dino-decor left floating-dino">🦖</div>
      <div className="photo-frame">
        <img
          id="mainPhoto"
          src="/foto_pareja.jpg"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = '/Gemini_Generated_Image_6bfiq46bfiq46bfi.jpeg';
          }}
          alt="Nosotros - Mi Dinosauria"
        />
      </div>
      <div className="dino-decor right floating-dino">🦕</div>

      <h1>Nuestro Amor sin Fronteras</h1>
      <p className="subtitle">
        Cada latido tuyo cruza la distancia para encontrarse conmigo, mi dinosauria.
      </p>
      <div className="love-badge">
        🦖 Mes Dinosauria &bull; Para Siempre Juntos 🦕
      </div>
    </header>
  );
}
