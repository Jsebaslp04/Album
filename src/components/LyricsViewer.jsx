import React, { useState, useEffect, useRef } from 'react';

// Formateador de texto a bloques estructurados (soporta etiquetas en inglés y español)
function parseStanzas(text) {
  if (!text) return [];

  const cleanText = text.replace(/\r\n/g, '\n').trim();
  const rawStanzas = cleanText.split(/\n\s*\n/);

  return rawStanzas
    .map((stanza) => {
      const lines = stanza
        .split('\n')
        .map((l) => l.trim())
        .filter((l) => l.length > 0);

      if (lines.length === 0) return null;

      let tag = null;
      let tagType = 'verse';
      const contentLines = [];

      lines.forEach((line) => {
        const match = line.match(/^\[(.*?)\]$/);
        if (match) {
          tag = match[1];
          const lower = tag.toLowerCase();
          if (lower.includes('chorus') || lower.includes('coro')) {
            tagType = 'chorus';
          } else if (lower.includes('pre-chorus') || lower.includes('pre-coro')) {
            tagType = 'pre-chorus';
          } else if (lower.includes('bridge') || lower.includes('puente')) {
            tagType = 'bridge';
          } else if (lower.includes('solo') || lower.includes('guitar')) {
            tagType = 'solo';
          } else if (lower.includes('outro') || lower.includes('final')) {
            tagType = 'outro';
          } else {
            tagType = 'verse';
          }
        } else {
          contentLines.push(line);
        }
      });

      return {
        tag,
        tagType,
        lines: contentLines
      };
    })
    .filter(Boolean);
}

export default function LyricsViewer({ song, onShowToast }) {
  const [lang, setLang] = useState('en'); // Predeterminada en inglés
  const [fontSize, setFontSize] = useState(16);
  const containerRef = useRef(null);

  // Auto-scroll al inicio de la letra al cambiar de canción
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = 0;
    }
  }, [song?.id]);

  if (!song) {
    return (
      <div className="lyrics-card empty-state">
        <span className="empty-icon">🎵</span>
        <h3>Selecciona una canción</h3>
        <p>Haz clic en cualquier canción de la lista para ver su letra aquí al lado.</p>
      </div>
    );
  }

  const rawLyrics = lang === 'es' ? (song.lyrics_es || song.lyrics_en) : (song.lyrics_en || song.lyrics_es);
  const stanzas = parseStanzas(rawLyrics);

  const handleCopy = () => {
    const langLabel = lang === 'es' ? 'Traducción al Español' : 'Original en Inglés';
    const header = `🎵 ${song.title} 🦕\nÁlbum: Mes Dinosauria - Amor a la Distancia\n(${langLabel})\nPara Mi Dinosauria con todo mi amor ❤️\n\n`;
    navigator.clipboard.writeText(header + rawLyrics).then(() => {
      onShowToast('¡Letra copiada al portapapeles! 💌');
    }).catch(() => {
      onShowToast('Copia la letra manualmente.');
    });
  };

  const getBadgeIcon = (type) => {
    switch (type) {
      case 'chorus': return '❤️';
      case 'pre-chorus': return '✨';
      case 'bridge': return '🌟';
      case 'solo': return '🎸';
      case 'outro': return '💫';
      default: return '🎵';
    }
  };

  return (
    <div className="lyrics-card">
      <div className="lyrics-header">
        <div className="lyrics-title-wrapper">
          <span className="lyrics-dino">{song.dino || '🦖'}</span>
          <div>
            <div className="lyrics-track-badge">Pista {song.id} de 13 &bull; Letra</div>
            <h3 className="lyrics-title">{song.title}</h3>
          </div>
        </div>

        <div className="lyrics-controls">
          {/* Selector de Idioma: Inglés (Predeterminado) / Español */}
          <div className="lang-switcher">
            <button
              className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
              onClick={() => {
                setLang('en');
                onShowToast('Viendo letra original en Inglés 🇺🇸');
              }}
              title="Ver letra en Inglés original"
            >
              🇺🇸 Inglés
            </button>
            <button
              className={`lang-btn ${lang === 'es' ? 'active' : ''}`}
              onClick={() => {
                setLang('es');
                onShowToast('Viendo traducción al Español 🇪🇸');
              }}
              title="Ver traducción al Español"
            >
              🇪🇸 Español
            </button>
          </div>

          <div className="lyrics-actions">
            <div className="font-controls">
              <button
                className="mini-btn"
                onClick={() => setFontSize((s) => Math.max(13, s - 2))}
                title="Reducir tamaño de letra"
              >
                A-
              </button>
              <button
                className="mini-btn"
                onClick={() => setFontSize((s) => Math.min(24, s + 2))}
                title="Aumentar tamaño de letra"
              >
                A+
              </button>
            </div>
            <button
              className="copy-btn"
              onClick={handleCopy}
              title="Copiar letra completa al portapapeles"
            >
              📋 Copiar
            </button>
          </div>
        </div>
      </div>

      {/* Contenedor con Scroll de las Estrofas */}
      <div
        ref={containerRef}
        className="lyrics-body"
        style={{ fontSize: `${fontSize}px` }}
      >
        {stanzas.map((stanza, idx) => (
          <div key={idx} className={`lyric-stanza ${stanza.tagType}`}>
            {stanza.tag && (
              <span className={`lyric-badge badge-${stanza.tagType}`}>
                {getBadgeIcon(stanza.tagType)} {stanza.tag}
              </span>
            )}
            <p className="lyric-lines">
              {stanza.lines.map((line, lIdx) => (
                <React.Fragment key={lIdx}>
                  {line}
                  {lIdx < stanza.lines.length - 1 && <br />}
                </React.Fragment>
              ))}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
