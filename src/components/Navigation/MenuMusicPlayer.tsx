import { useEffect, useRef, useState } from 'react';
import './MenuMusicPlayer.css';

const track = '/music/tearfall-in-the-quiet-room.mp3';
const storageKey = 'portfolio-background-music';

function readPlayback() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey) ?? '{}');
    return {
      time: Number.isFinite(saved?.time) && saved.time >= 0 ? Number(saved.time) : 0,
      playing: saved?.playing === true,
      loop: saved?.loop !== false,
    };
  } catch {
    return { time: 0, playing: false, loop: true };
  }
}

function savePlayback(audio: HTMLAudioElement, playing: boolean) {
  try {
    sessionStorage.setItem(storageKey, JSON.stringify({ time: audio.currentTime, playing, loop: audio.loop }));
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
  const [loop, setLoop] = useState(initialPlayback.loop);
  const [time, setTime] = useState(initialPlayback.time);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState('');
  const audioRef = useRef<HTMLAudioElement>(null);
  const wantsPlayback = useRef(initialPlayback.playing);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    function restorePlayback() {
      if (!audio) return;
      const saved = readPlayback();
      wantsPlayback.current = saved.playing;
      audio.loop = saved.loop;
      setLoop(saved.loop);
      audio.currentTime = Number.isFinite(audio.duration) ? Math.min(saved.time, audio.duration) : saved.time;
      setTime(audio.currentTime);
      if (saved.playing) void audio.play().catch(() => {});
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
    restorePlayback();
    window.addEventListener('pagehide', handlePageHide);
    window.addEventListener('pageshow', handlePageShow);
    return () => {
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
        loop={loop}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onLoadedMetadata={({ currentTarget }) => setDuration(Number.isFinite(currentTarget.duration) ? currentTarget.duration : 0)}
        onTimeUpdate={({ currentTarget }) => setTime(currentTarget.currentTime)}
        onEnded={({ currentTarget }) => {
          wantsPlayback.current = false;
          savePlayback(currentTarget, false);
          setPlaying(false);
        }}
      />
      <img className="menu-music__cover" src="/music/tearfall-cover.png" alt="" width={400} height={400}
        loading="lazy" decoding="async" data-playing={playing} />
      <div className="menu-music__track">
        <span className="menu-music__label">Background music</span>
        <p>Tearfall in the Quiet Room</p>
        <span className="menu-music__artist">Surprising Media</span>
      </div>
      <button className="menu-music__button menu-music__play" type="button"
        aria-label={playing ? 'Pause background music' : 'Play background music'} onClick={togglePlayback}>
        <span aria-hidden="true" data-playing={playing} />
      </button>
      <button className="menu-music__button" type="button" aria-label="Loop background music" aria-pressed={loop}
        onClick={() => {
          const audio = audioRef.current;
          if (!audio) return;
          audio.loop = !audio.loop;
          setLoop(audio.loop);
          savePlayback(audio, wantsPlayback.current);
        }}>
        <span aria-hidden="true">↻</span>
      </button>
      <div className="menu-music__timeline">
        <span aria-hidden="true">{formatTime(time)}</span>
        <input type="range" min={0} max={duration || 1} step={0.1} value={Math.min(time, duration)}
          disabled={!duration} aria-label="Seek background music"
          aria-valuetext={`${formatTime(time)} of ${formatTime(duration)}`}
          onChange={(event) => {
            const audio = audioRef.current;
            if (!audio) return;
            audio.currentTime = Number(event.currentTarget.value);
            setTime(audio.currentTime);
            savePlayback(audio, wantsPlayback.current);
          }} />
        <span aria-hidden="true">{formatTime(duration)}</span>
      </div>
      {error && <p className="menu-music__error" role="status">{error}</p>}
    </section>
  );
}
