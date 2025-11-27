import React from 'react';
import WaveGenerator from './components/WaveGenerator';
import { Waves } from 'lucide-react';

function App() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{
        padding: '1.5rem 2rem',
        background: 'rgba(255, 255, 255, 0.8)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--color-border)',
        position: 'sticky',
        top: 0,
        zIndex: 10,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            background: 'var(--color-primary)',
            padding: '0.5rem',
            borderRadius: 'var(--radius-md)',
            color: 'white',
            display: 'flex'
          }}>
            <Waves size={24} />
          </div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--color-text)' }}>
            WVLNGTH
          </h1>
        </div>
        <div style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', fontWeight: 500 }}>
          Interactive Wave Generator
        </div>
      </header>

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '1rem', maxWidth: '600px', padding: '0 1rem' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem', background: 'linear-gradient(135deg, var(--color-text) 0%, var(--color-primary) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Visualize the Physics of Sound
          </h2>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.1rem', lineHeight: 1.6 }}>
            Explore the relationship between frequency, amplitude, and wavelength.
            Adjust the parameters below to see and hear the waves in real-time.
          </p>
        </div>

        <WaveGenerator />
      </main>

      <footer style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
        &copy; {new Date().getFullYear()} WVLNGTH. Built with React & Web Audio API.
      </footer>
    </div>
  );
}

export default App;
