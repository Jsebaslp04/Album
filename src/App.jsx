import React, { useState, useRef, useEffect } from 'react';
import { songsData } from './songsData';
import Header from './components/Header';
import Poem from './components/Poem';
import Player from './components/Player';
import Playlist from './components/Playlist';
import LyricsViewer from './components/LyricsViewer';
import FloatingHearts from './components/FloatingHearts';
import './App.css';

export default function App() {
  const [songs] = useState(songsData);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.9);
  const [isShuffle, setIsShuffle] = useState(false);
  const [isRepeat, setIsRepeat] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [mobileTab, setMobileTab] = useState('lyrics'); // 'lyrics' | 'playlist' | 'all'

  const audioRef = useRef(null);
  const toastTimeoutRef = useRef(null);

  const currentSong = songs[currentIndex];

  const showToast = (msg) => {
    setToastMessage(msg);
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    toastTimeoutRef.current = setTimeout(() => {
      setToastMessage('');
    }, 2800);
  };

  // Cargar audio cuando cambia la canción
  useEffect(() => {
    if (audioRef.current && currentSong) {
      audioRef.current.src = currentSong.url;
      audioRef.current.load();
      if (isPlaying) {
        audioRef.current.play().catch((err) => {
          console.log('Autoplay bloqueado por navegador:', err);
          setIsPlaying(false);
        });
      }
    }
  }, [currentIndex]);

  // Manejo de reproducción/pausa
  const handleTogglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => console.log('Error al reproducir audio:', err));
    }
  };

  const handleNext = () => {
    if (isShuffle) {
      let rand = Math.floor(Math.random() * songs.length);
      if (rand === currentIndex && songs.length > 1) {
        rand = (rand + 1) % songs.length;
      }
      setCurrentIndex(rand);
    } else {
      setCurrentIndex((prev) => (prev + 1) % songs.length);
    }
    setIsPlaying(true);
  };

  const handlePrev = () => {
    if (audioRef.current && audioRef.current.currentTime > 3) {
      audioRef.current.currentTime = 0;
      return;
    }
    setCurrentIndex((prev) => (prev - 1 + songs.length) % songs.length);
    setIsPlaying(true);
  };

  const handleSeek = (percent) => {
    if (audioRef.current && duration > 0) {
      const targetTime = (percent / 100) * duration;
      audioRef.current.currentTime = targetTime;
      setCurrentTime(targetTime);
    }
  };

  const handleVolumeChange = (newVol) => {
    setVolume(newVol);
    if (audioRef.current) {
      audioRef.current.volume = newVol;
    }
  };

  const handleSelectSong = (index) => {
    setCurrentIndex(index);
    setIsPlaying(true);
    // En celulares, mostrar la letra de la canción elegida
    if (window.innerWidth <= 900) {
      setMobileTab('lyrics');
      setTimeout(() => {
        const lyricsEl = document.getElementById('lyrics-section');
        if (lyricsEl) {
          lyricsEl.scrollIntoView({ behavior: 'smooth' });
        }
      }, 50);
    }
  };

  // Atajos de teclado
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.code === 'Space') {
        e.preventDefault();
        handleTogglePlay();
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying, isShuffle, currentIndex]);

  return (
    <div className="app-container">
      {/* Fondo de corazones flotantes */}
      <FloatingHearts />

      {/* Notificación Toast */}
      {toastMessage && <div className="toast-notification show">{toastMessage}</div>}

      {/* Audio oculto */}
      <audio
        ref={audioRef}
        onTimeUpdate={() => {
          if (audioRef.current) setCurrentTime(audioRef.current.currentTime);
        }}
        onLoadedMetadata={() => {
          if (audioRef.current) setDuration(audioRef.current.duration);
        }}
        onEnded={() => {
          if (isRepeat) {
            audioRef.current.currentTime = 0;
            audioRef.current.play();
          } else {
            handleNext();
          }
        }}
      />

      <div className="main-content-wrapper">
        <Header />
        <Poem />

        {/* ========================================================
            SELECTOR DE PESTAÑAS PARA CELULARES
            En pantallas pequeñas permite alternar entre:
            [ 📜 Ver Letra ]  [ 🎵 Canciones ]  [ ✨ Ver Todo ]
            ======================================================== */}
        <div className="mobile-view-tabs" role="tablist" aria-label="Modo de visualización móvil">
          <button
            type="button"
            role="tab"
            aria-selected={mobileTab === 'lyrics'}
            className={`mobile-tab-btn ${mobileTab === 'lyrics' ? 'active' : ''}`}
            onClick={() => setMobileTab('lyrics')}
          >
            <span className="tab-icon">📜</span>
            <span>Ver Letra</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mobileTab === 'playlist'}
            className={`mobile-tab-btn ${mobileTab === 'playlist' ? 'active' : ''}`}
            onClick={() => setMobileTab('playlist')}
          >
            <span className="tab-icon">🎵</span>
            <span>Canciones ({songs.length})</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mobileTab === 'all'}
            className={`mobile-tab-btn ${mobileTab === 'all' ? 'active' : ''}`}
            onClick={() => setMobileTab('all')}
          >
            <span className="tab-icon">✨</span>
            <span>Ver Todo</span>
          </button>
        </div>

        {/* ========================================================
            LAYOUT LADO A LADO (SPLIT-SCREEN)
            Izquierda: Reproductor y Lista de Canciones
            Derecha: Letra en vivo de la canción seleccionada
            ======================================================== */}
        <div className="music-experience-grid">
          {/* Columna Izquierda: Reproductor + Lista */}
          <div className="player-column">
            <Player
              currentSong={currentSong}
              currentIndex={currentIndex}
              totalSongs={songs.length}
              isPlaying={isPlaying}
              currentTime={currentTime}
              duration={duration}
              isShuffle={isShuffle}
              isRepeat={isRepeat}
              volume={volume}
              onTogglePlay={handleTogglePlay}
              onNext={handleNext}
              onPrev={handlePrev}
              onSeek={handleSeek}
              onVolumeChange={handleVolumeChange}
              onToggleShuffle={() => {
                setIsShuffle((s) => !s);
                showToast(!isShuffle ? 'Modo aleatorio activado 🔀' : 'Modo aleatorio desactivado');
              }}
              onToggleRepeat={() => {
                setIsRepeat((r) => !r);
                showToast(!isRepeat ? 'Repetición activada 🔁' : 'Repetición desactivada');
              }}
            />

            <div className={`playlist-tab-wrapper ${mobileTab === 'playlist' || mobileTab === 'all' ? 'show-tab' : 'hide-tab'}`}>
              <Playlist
                songs={songs}
                currentIndex={currentIndex}
                isPlaying={isPlaying}
                onSelectSong={handleSelectSong}
              />
            </div>
          </div>

          {/* Columna Derecha: Letra al lado cuando le pinche */}
          <div
            className={`lyrics-column ${mobileTab === 'lyrics' || mobileTab === 'all' ? 'show-tab' : 'hide-tab'}`}
            id="lyrics-section"
          >
            <LyricsViewer song={currentSong} onShowToast={showToast} />
          </div>
        </div>

        <footer className="romantic-footer">
          <p>Creado con todo el amor del universo para <strong>Mi Dinosauria</strong> ❤️</p>
          <p className="footer-sub">🦖 Mes Dinosauria &bull; Cada kilómetro nos hace más fuertes 🦕</p>
        </footer>
      </div>
    </div>
  );
}

