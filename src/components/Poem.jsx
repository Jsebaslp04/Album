import React, { useState } from 'react';

export default function Poem() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="poem-section">
      <div className="section-badge">🦖 Nuestro Mes Juntos 🦕</div>
      <h2>Feliz mes</h2>

      {/* Imagen temática de dinosaurios en el centro */}
      <div className="middle-illustration-wrapper">
        <img
          src="/Gemini_Generated_Image_6bfiq46bfiq46bfi.jpeg"
          alt="Ilustración Dinosauria"
          className="middle-illustration-img"
        />
      </div>

      <div className="poem-card">
        <span className="quote-mark">“</span>
        <p>Aunque los kilómetros insistan en ponernos límites,</p>
        <p>mi mente te busca en cada rincón del día,</p>
        <p>te sueño despierto, te respiro en los recuerdos,</p>
        <p>
          y sé con certeza que <strong>el amor es más fuerte que la distancia</strong>.
        </p>

        {isExpanded && (
          <div className="poem-expanded-text">
            <div className="poem-divider">❤️ 🦖 💕 🦕 ❤️</div>
            <p>
              Este almbúm fue creado para recordarte todo lo que te amo. Ha sido fruto de lo que he sentido desde que te fuiste aquel 01 de diciembre. Es para recordarte cómo, a pesar de los kilómetros
            </p>
            <p>te pienso en cada despertar, te sueño en cada noche y creo firmemente en lo nuestro.</p>
            <p className="eternal-love">Jamás te dejaré de amar, mi dinosauria.</p>
          </div>
        )}

        <button
          className="toggle-poem-btn"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? 'Ver menos 💌' : 'Leer mensaje completo de amor 💕'}
        </button>
      </div>
    </section>
  );
}
