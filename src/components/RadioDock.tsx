import { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Maximize2,
  Music2,
  Pause,
  Play,
  SkipForward,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export function RadioDock() {
  const [visible, setVisible] = useState(true);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [tab, setTab] = useState<'stations' | 'songs'>('stations');
  const [stationIdx, setStationIdx] = useState(0);
  const [trackIdx, setTrackIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const station = siteConfig.radioStations[stationIdx];

  useEffect(() => {
    if (!playing || muted) {
      if (gainRef.current && audioCtxRef.current) {
        gainRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.08);
      }
      return;
    }

    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }

      if (!oscRef.current || !gainRef.current) {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        filter.type = 'lowpass';
        filter.frequency.value = 540;
        gain.gain.value = 0;
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        oscRef.current = osc;
        gainRef.current = gain;
      }

      oscRef.current.frequency.setTargetAtTime(station.freq, ctx.currentTime, 0.12);
      gainRef.current.gain.setTargetAtTime(0.025, ctx.currentTime, 0.12);
    } catch {
      // Audio playback blocked or unavailable; keep visual state responsive.
    }
  }, [playing, muted, station.freq]);

  useEffect(() => {
    return () => {
      try {
        oscRef.current?.stop();
        void audioCtxRef.current?.close();
      } catch {
        // Ignore cleanup errors.
      }
    };
  }, []);

  const handleNext = () => {
    const nextIdx = (stationIdx + 1) % siteConfig.radioStations.length;
    setStationIdx(nextIdx);
    setTrackIdx(0);
  };

  if (!visible) {
    return (
      <div className="radio-dock-wrap">
        <button
          type="button"
          className="icon-pill"
          onClick={() => setVisible(true)}
          aria-label="Restore ambient radio dock"
          title="Open Radio Dock"
        >
          <Music2 size={15} />
        </button>
      </div>
    );
  }

  return (
    <div className="radio-dock-wrap" aria-label="Ambient radio player">
      {popoverOpen && (
        <div className="radio-popover">
          <div className="radio-popover__tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'stations'}
              className={`radio-popover__tab ${tab === 'stations' ? 'radio-popover__tab--active' : ''}`}
              onClick={() => setTab('stations')}
            >
              Stations
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'songs'}
              className={`radio-popover__tab ${tab === 'songs' ? 'radio-popover__tab--active' : ''}`}
              onClick={() => setTab('songs')}
            >
              Songs
            </button>
          </div>

          {tab === 'stations' ? (
            <div className="radio-grid">
              {siteConfig.radioStations.map((st, idx) => {
                const isSelected = idx === stationIdx;
                return (
                  <button
                    key={st.id}
                    type="button"
                    className={`radio-station ${isSelected ? 'radio-station--active' : ''}`}
                    onClick={() => {
                      setStationIdx(idx);
                      setTrackIdx(0);
                    }}
                  >
                    <span className="radio-station__dot" style={{ background: st.color }} />
                    <span className="radio-station__label">{st.name}</span>
                    {isSelected && <Check size={13} />}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="radio-grid">
              {station.tracks.map((track, idx) => {
                const isSelected = idx === trackIdx;
                return (
                  <button
                    key={track}
                    type="button"
                    className={`radio-station ${isSelected ? 'radio-station--active' : ''}`}
                    onClick={() => {
                      setTrackIdx(idx);
                      setPlaying(true);
                    }}
                  >
                    <span className="radio-station__dot" style={{ background: station.color }} />
                    <span className="radio-station__label">{track}</span>
                    {isSelected && <Check size={13} />}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      <div className="radio-bar">
        <button
          type="button"
          className="radio-bar__station-btn"
          onClick={() => setPopoverOpen((open) => !open)}
          aria-expanded={popoverOpen}
        >
          <span className="radio-station__dot" style={{ background: station.color }} />
          <span>{station.shortName}</span>
          {popoverOpen ? <ChevronDown size={13} /> : <ChevronUp size={13} />}
        </button>

        <button
          type="button"
          className={`radio-bar__ctrl ${playing ? 'radio-bar__ctrl--on' : ''}`}
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pause ambient audio' : 'Play ambient audio'}
        >
          {playing ? <Pause size={13} /> : <Play size={13} />}
        </button>

        <button
          type="button"
          className="radio-bar__ctrl"
          onClick={handleNext}
          aria-label="Next station"
        >
          <SkipForward size={13} />
        </button>

        <button
          type="button"
          className="radio-bar__ctrl"
          onClick={() => setMuted((m) => !m)}
          aria-label={muted ? 'Unmute audio' : 'Mute audio'}
        >
          {muted ? <VolumeX size={13} /> : <Volume2 size={13} />}
        </button>

        <button
          type="button"
          className="radio-bar__ctrl"
          onClick={() => setPopoverOpen((open) => !open)}
          aria-label="Toggle station browser"
        >
          <Maximize2 size={12} />
        </button>

        <button
          type="button"
          className="radio-bar__ctrl"
          onClick={() => {
            setPlaying(false);
            setPopoverOpen(false);
            setVisible(false);
          }}
          aria-label="Hide radio bar"
        >
          <X size={13} />
        </button>
      </div>
    </div>
  );
}
