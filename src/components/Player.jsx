import React, { useRef, useEffect } from 'react';

function formatTime(seconds) {
  if (isNaN(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

export default function Player({
  currentSong,
  currentIndex,
  totalSongs,
  isPlaying,
  currentTime,
  duration,
  isShuffle,
  isRepeat,
  volume,
  onTogglePlay,
  onNext,
  onPrev,
  onSeek,
  onVolumeChange,
  onToggleShuffle,
  onToggleRepeat
}) {
  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="player-card">
      <div className="vinyl-wrapper">
        <div className={`vinyl-disc ${isPlaying ? 'playing' : ''}`}>
          <div className="vinyl-grooves"></div>
          <div className="vinyl-center">
            <span className="vinyl-icon">{currentSong?.dino || '🦖'}</span>
          </div>
        </div>
      </div>

      <div className="player-info">
        <span className="track-number">Pista {currentIndex + 1} de {totalSongs}</span>
        <h3 className="current-song-title">{currentSong?.title || 'Selecciona una canción'}</h3>
        <p className="current-artist">Dedicado con amor eterno a Mi Dinosauria ❤️</p>
      </div>

      {/* Barra de Progreso */}
      <div className="progress-container">
        <span className="time-text">{formatTime(currentTime)}</span>
        <div className="progress-bar-wrapper">
          <div
            className="progress-bar-fill"
            style={{ width: `${progressPercent}%` }}
          ></div>
          <input
            type="range"
            className="seek-slider"
            min="0"
            max="100"
            step="0.1"
            value={progressPercent || 0}
            onChange={(e) => onSeek(parseFloat(e.target.value))}
          />
        </div>
        <span className="time-text">{formatTime(duration)}</span>
      </div>

      {/* Controles Principales */}
      <div className="player-controls">
        <button
          className={`control-btn secondary ${isShuffle ? 'active' : ''}`}
          onClick={onToggleShuffle}
          title={isShuffle ? 'Modo aleatorio activado' : 'Activar aleatorio'}
        >
          🔀
        </button>
        <button
          className="control-btn secondary"
          onClick={onPrev}
          title="Canción anterior"
        >
          ⏮
        </button>
        <button
          className="control-btn main-play-btn"
          onClick={onTogglePlay}
          title={isPlaying ? 'Pausar' : 'Reproducir'}
        >
          <span>{isPlaying ? '❚❚' : '▶'}</span>
        </button>
        <button
          className="control-btn secondary"
          onClick={onNext}
          title="Siguiente canción"
        >
          ⏭
        </button>
        <button
          className={`control-btn secondary ${isRepeat ? 'active' : ''}`}
          onClick={onToggleRepeat}
          title={isRepeat ? 'Repetición activada' : 'Activar repetición'}
        >
          🔁
        </button>
      </div>

      {/* Control de Volumen */}
      <div className="volume-container">
        <button
          className="volume-icon-btn"
          onClick={() => onVolumeChange(volume === 0 ? 0.8 : 0)}
          title="Silenciar / Activar sonido"
        >
          {volume === 0 ? '🔇' : volume < 0.5 ? '🔉' : '🔊'}
        </button>
        <input
          type="range"
          className="volume-slider"
          min="0"
          max="1"
          step="0.05"
          value={volume}
          onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
        />
      </div>
    </div>
  );
}

