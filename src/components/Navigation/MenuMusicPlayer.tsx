import { useEffect, useRef, useState, type CSSProperties } from 'react';
import './MenuMusicPlayer.css';

const track = '/music/tearfall-in-the-quiet-room.mp3';
const storageKey = 'portfolio-background-music-v2';

function readPlayback() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey) ?? '{}');
    return {
      time: Number.isFinite(saved?.time) && saved.time >= 0 ? Number(saved.time) : 0,
      playing: saved?.playing !== false,
    };
  } catch {
    return { time: 0, playing: true };
  }
}

function savePlayback(audio: HTMLAudioElement, playing: boolean) {
  try {
    sessionStorage.setItem(storageKey, JSON.stringify({ time: audio.currentTime, playing }));
  } catch {
    // Playback can still work without session storage.
  }
}

function formatTime(time: number) {
  const minutes = Math.floor(time / 60);
  const seconds = String(Math.floor(time % 60)).padStart(2, '0');
  return `${minutes}:${seconds}`;
}

export function MenuMusicPlayer({ menuOpen }: { menuOpen: boolean }) {
  const [initialPlayback] = useState(readPlayback);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(initialPlayback.time);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState('');
  const audioRef = useRef<HTMLAudioElement>(null);
  const wantsPlayback = useRef(initialPlayback.playing);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const removeGestureListeners = () => {
      window.removeEventListener('click', retryOnGesture);
      window.removeEventListener('keydown', retryOnGesture);
    };

    const restorePlayback = () => {
      const saved = readPlayback();
      wantsPlayback.current = saved.playing;
      audio.currentTime = Number.isFinite(audio.duration) ? Math.min(saved.time, audio.duration) : saved.time;
      setTime(audio.currentTime);
      if (saved.playing) {
        window.addEventListener('click', retryOnGesture);
        window.addEventListener('keydown', retryOnGesture);
        void audio.play().catch(() => {});
      }
    };

    function retryOnGesture(event: Event) {
      if (!event.isTrusted || navigator.userActivation?.isActive === false) return;
      removeGestureListeners();
      if (audio?.paused && wantsPlayback.current) void audio.play().catch(() => {});
    }

    function handlePageShow(event: PageTransitionEvent) {
      if (event.persisted) restorePlayback();
    }

    function handlePageHide() {
      if (!audio) return;
      savePlayback(audio, wantsPlayback.current);
      audio.pause();
    }

    audio.volume = 0.35;
    audio.addEventListener('playing', removeGestureListeners);
    restorePlayback();
    window.addEventListener('pagehide', handlePageHide);
    window.addEventListener('pageshow', handlePageShow);
    return () => {
      removeGestureListeners();
      audio.removeEventListener('playing', removeGestureListeners);
      window.removeEventListener('pagehide', handlePageHide);
      window.removeEventListener('pageshow', handlePageShow);
    };
  }, []);

  async function togglePlayback() {
    const audio = audioRef.current;
    if (!audio) return;
    setError('');

    wantsPlayback.current = audio.paused;
    savePlayback(audio, wantsPlayback.current);
    if (!wantsPlayback.current) {
      audio.pause();
      return;
    }

    try {
      await audio.play();
    } catch (playbackError) {
      if (playbackError instanceof DOMException && playbackError.name === 'AbortError') return;
      wantsPlayback.current = false;
      savePlayback(audio, false);
      setError('Music could not play. Try again.');
    }
  }

  return (
    <section className="menu-music" aria-label="Background music">
      <audio
        ref={audioRef}
        src={track}
        preload={menuOpen ? 'metadata' : 'none'}
        loop
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onLoadedMetadata={({ currentTarget }) => setDuration(Number.isFinite(currentTarget.duration) ? currentTarget.duration : 0)}
        onTimeUpdate={({ currentTarget }) => setTime(currentTarget.currentTime)}
      />
      <img className="menu-music__cover" src="/music/tearfall-cover.png" alt="" width={400} height={400}
        loading="lazy" decoding="async" data-playing={playing} />
      <p className="menu-music__track">Tearfall in the Quiet Room</p>
      <button className="menu-music__play" type="button"
        aria-label={playing ? 'Pause background music' : 'Play background music'} onClick={togglePlayback}>
        <span aria-hidden="true" data-playing={playing} />
      </button>
      <div className="menu-music__timeline">
        <input type="range" min={0} max={duration || 1} step={0.1} value={Math.min(time, duration)}
          disabled={!duration} aria-label="Seek background music"
          aria-valuetext={formatTime(time)}
          style={{ '--music-progress': `${duration ? Math.min(time / duration, 1) * 100 : 0}%` } as CSSProperties}
          onChange={(event) => {
            const audio = audioRef.current;
            if (!audio) return;
            audio.currentTime = Number(event.currentTarget.value);
            setTime(audio.currentTime);
            savePlayback(audio, wantsPlayback.current);
          }} />
        <span aria-hidden="true">{formatTime(time)}</span>
      </div>
      {error && <p className="menu-music__error" role="status">{error}</p>}
    </section>
  );
}
