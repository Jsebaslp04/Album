import React, { useState } from 'react';

export default function Playlist({
  songs,
  currentIndex,
  isPlaying,
  onSelectSong
}) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSongs = songs.filter((s) => {
    const term = searchTerm.toLowerCase().trim();
    if (!term) return true;
    return (
      s.title.toLowerCase().includes(term) ||
      (s.lyrics_en && s.lyrics_en.toLowerCase().includes(term)) ||
      (s.lyrics_es && s.lyrics_es.toLowerCase().includes(term))
    );
  });

  return (
    <div className="playlist-card">
      <div className="playlist-header">
        <div>
          <h3>Nuestras 13 Canciones 🦕</h3>
          <span className="playlist-subtitle">Haz clic para escuchar y ver su letra al lado</span>
        </div>
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Buscar por título o letra..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="playlist-scroll-box">
        <ul className="playlist-list">
          {filteredSongs.map((song) => {
            const index = songs.findIndex((s) => s.id === song.id);
            const isActive = index === currentIndex;
            const paddedIndex = (index + 1).toString().padStart(2, '0');

            // Extraer una primera línea limpia para la vista previa
            const previewLine =
              song.lyrics_es
                ?.split('\n')
                .map((l) => l.trim())
                .find((l) => l.length > 0 && !l.startsWith('[')) ||
              song.lyrics_en
                ?.split('\n')
                .map((l) => l.trim())
                .find((l) => l.length > 0 && !l.startsWith('[')) ||
              'Canción de amor';

            return (
              <li
                key={song.id}
                className={`playlist-item ${isActive ? 'active' : ''}`}
                onClick={() => onSelectSong(index)}
              >
                <div className="playlist-item-left">
                  <span className="item-index">{paddedIndex}</span>
                  <span className="item-dino">{song.dino || (index % 2 === 0 ? '🦖' : '🦕')}</span>
                  <div className="item-text">
                    <div className="item-title">{song.title}</div>
                    <div className="item-preview">{previewLine}</div>
                  </div>
                </div>

                {isActive && isPlaying ? (
                  <div className="equalizer">
                    <div className="equalizer-bar"></div>
                    <div className="equalizer-bar"></div>
                    <div className="equalizer-bar"></div>
                  </div>
                ) : (
                  <span className="play-hint-icon">{isActive ? '⏸' : '▶'}</span>
                )}
              </li>
            );
          })}

          {filteredSongs.length === 0 && (
            <li className="no-songs-found">
              No se encontraron canciones que coincidan con "{searchTerm}".
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
