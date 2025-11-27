import React from 'react';
import { Volume2, VolumeX, Play, Pause, Activity } from 'lucide-react';

interface ControlProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  unit?: string;
}

const Slider: React.FC<ControlProps> = ({ label, value, min, max, step = 1, onChange, unit }) => (
  <div style={{ marginBottom: '1.5rem' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', color: 'var(--color-text-secondary)', fontSize: '0.9rem', fontWeight: 500 }}>
      <label>{label}</label>
      <span>{value}{unit}</span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(parseFloat(e.target.value))}
      style={{
        width: '100%',
        height: '6px',
        background: 'var(--color-secondary)',
        borderRadius: 'var(--radius-full)',
        appearance: 'none',
        outline: 'none',
      }}
    />
  </div>
);

interface ControlsProps {
  frequency: number;
  setFrequency: (val: number) => void;
  amplitude: number;
  setAmplitude: (val: number) => void;
  speed: number;
  setSpeed: (val: number) => void;
  waveType: 'sine' | 'square' | 'sawtooth' | 'triangle';
  setWaveType: (val: 'sine' | 'square' | 'sawtooth' | 'triangle') => void;
  isPlaying: boolean;
  togglePlay: () => void;
  volume: number;
  setVolume: (val: number) => void;
  showParticles: boolean;
  setShowParticles: (val: boolean) => void;
}

export const Controls: React.FC<ControlsProps> = ({
  frequency, setFrequency,
  amplitude, setAmplitude,
  speed, setSpeed,
  waveType, setWaveType,
  isPlaying, togglePlay,
  volume, setVolume,
  showParticles, setShowParticles
}) => {
  return (
    <div style={{
      background: 'var(--color-surface)',
      padding: '1.5rem',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-lg)',
      width: '100%',
      maxWidth: '350px',
      display: 'flex',
      flexDirection: 'column',
      gap: '0.75rem',
      height: 'fit-content'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Activity size={20} color="var(--color-primary)" />
          Controls
        </h2>
        <button
          onClick={togglePlay}
          style={{
            background: isPlaying ? 'var(--color-text)' : 'var(--color-primary)',
            color: 'white',
            padding: '0.5rem 1rem',
            borderRadius: 'var(--radius-full)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            fontWeight: 600,
            fontSize: '0.9rem',
            transition: 'all 0.2s ease',
            boxShadow: 'var(--shadow-md)'
          }}
        >
          {isPlaying ? <><Pause size={16} /> Stop</> : <><Play size={16} /> Start</>}
        </button>
      </div>

      <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '0.5rem', background: 'var(--color-secondary)', padding: '0.25rem', borderRadius: 'var(--radius-md)' }}>
        {(['sine', 'square', 'sawtooth', 'triangle'] as const).map((type) => (
          <button
            key={type}
            onClick={() => setWaveType(type)}
            style={{
              flex: 1,
              padding: '0.4rem',
              borderRadius: 'var(--radius-sm)',
              background: waveType === type ? 'white' : 'transparent',
              color: waveType === type ? 'var(--color-primary)' : 'var(--color-text-secondary)',
              fontWeight: 600,
              fontSize: '0.75rem',
              textTransform: 'capitalize',
              boxShadow: waveType === type ? 'var(--shadow-sm)' : 'none',
              transition: 'all 0.2s ease'
            }}
          >
            {type}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.5rem 0' }}>
        <label style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--color-text-secondary)' }}>Show Particles</label>
        <button
          onClick={() => setShowParticles(!showParticles)}
          style={{
            width: '40px',
            height: '24px',
            background: showParticles ? 'var(--color-primary)' : 'var(--color-secondary)',
            borderRadius: '999px',
            position: 'relative',
            transition: 'background 0.2s'
          }}
        >
          <div style={{
            width: '18px',
            height: '18px',
            background: 'white',
            borderRadius: '50%',
            position: 'absolute',
            top: '3px',
            left: showParticles ? '19px' : '3px',
            transition: 'left 0.2s',
            boxShadow: '0 1px 2px rgba(0,0,0,0.1)'
          }} />
        </button>
      </div>

      <Slider label="Frequency" value={frequency} min={20} max={1000} step={1} onChange={setFrequency} unit=" Hz" />
      <Slider label="Amplitude" value={amplitude} min={0} max={100} onChange={setAmplitude} unit="%" />
      <Slider label="Speed" value={speed} min={0} max={20} step={0.1} onChange={setSpeed} unit="x" />

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.5rem' }}>
        <button onClick={() => setVolume(volume === 0 ? 0.5 : 0)} style={{ color: 'var(--color-text-secondary)' }}>
          {volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          style={{
            flex: 1,
            height: '4px',
            background: 'var(--color-secondary)',
            borderRadius: 'var(--radius-full)',
            appearance: 'none',
            outline: 'none',
          }}
        />
      </div>
    </div>
  );
};
