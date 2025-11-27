import React, { useEffect, useRef, useState } from 'react';
import { Controls } from './Controls';

const WaveGenerator: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const audioContextRef = useRef<AudioContext | null>(null);
    const oscillatorRef = useRef<OscillatorNode | null>(null);
    const gainNodeRef = useRef<GainNode | null>(null);
    const phaseRef = useRef(0);
    const animationFrameRef = useRef<number>();

    const [frequency, setFrequency] = useState(440);
    const [amplitude, setAmplitude] = useState(50);
    const [speed, setSpeed] = useState(5);
    const [waveType, setWaveType] = useState<'sine' | 'square' | 'sawtooth' | 'triangle'>('sine');
    const [isPlaying, setIsPlaying] = useState(false);
    const [volume, setVolume] = useState(0.5);
    const [showParticles, setShowParticles] = useState(false);

    // Particle system state
    const particlesRef = useRef<{ x: number, y: number, size: number, speed: number, offset: number }[]>([]);

    // Initialize Audio Context
    useEffect(() => {
        if (!audioContextRef.current) {
            audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
            gainNodeRef.current = audioContextRef.current.createGain();
            gainNodeRef.current.connect(audioContextRef.current.destination);
            gainNodeRef.current.gain.value = 0; // Start muted
        }
    }, []);

    // Handle Audio Playback
    useEffect(() => {
        if (isPlaying) {
            // Resume context if suspended (browser policy)
            if (audioContextRef.current?.state === 'suspended') {
                audioContextRef.current.resume();
            }

            if (!oscillatorRef.current) {
                const ctx = audioContextRef.current!;
                const osc = ctx.createOscillator();
                osc.type = waveType;
                osc.frequency.setValueAtTime(frequency, ctx.currentTime);
                osc.connect(gainNodeRef.current!);
                osc.start();
                oscillatorRef.current = osc;
            }

            // Ramp up volume
            gainNodeRef.current?.gain.setTargetAtTime(volume, audioContextRef.current!.currentTime, 0.1);
        } else {
            // Ramp down volume
            gainNodeRef.current?.gain.setTargetAtTime(0, audioContextRef.current!.currentTime, 0.1);

            // Stop oscillator after ramp down
            if (oscillatorRef.current) {
                oscillatorRef.current.stop(audioContextRef.current!.currentTime + 0.2);
                oscillatorRef.current = null;
            }
        }
    }, [isPlaying]);

    // Update Audio Parameters
    useEffect(() => {
        if (oscillatorRef.current) {
            oscillatorRef.current.frequency.setTargetAtTime(frequency, audioContextRef.current!.currentTime, 0.1);
            oscillatorRef.current.type = waveType;
        }
        if (gainNodeRef.current && isPlaying) {
            gainNodeRef.current.gain.setTargetAtTime(volume, audioContextRef.current!.currentTime, 0.1);
        }
    }, [frequency, waveType, volume, isPlaying]);

    // Animation Loop
    useEffect(() => {
        const draw = () => {
            const canvas = canvasRef.current;
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            if (!ctx) return;

            // Handle High DPI displays
            const dpr = window.devicePixelRatio || 1;
            const rect = canvas.getBoundingClientRect();

            // Set actual size in memory (scaled to account for extra pixel density)
            if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
                canvas.width = rect.width * dpr;
                canvas.height = rect.height * dpr;
                // Normalize coordinate system to use css pixels.
                // Actually, let's just use the full resolution and scale our drawing logic.
            }

            const width = canvas.width;
            const height = canvas.height;
            const centerY = height / 2;

            // Clear canvas
            ctx.clearRect(0, 0, width, height);

            // Draw Grid/Axis (Subtle)
            ctx.beginPath();
            ctx.strokeStyle = 'rgba(186, 230, 253, 0.3)'; // Light blue grid
            ctx.lineWidth = 1 * dpr;
            ctx.moveTo(0, centerY);
            ctx.lineTo(width, centerY);
            ctx.stroke();

            // Draw Wave
            ctx.beginPath();
            ctx.strokeStyle = '#0EA5E9'; // Primary color
            ctx.lineWidth = 4 * dpr;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';

            // Visual scaling
            // Map frequency 20-1000 to a reasonable visual range.
            const visualFrequency = frequency * 0.0001 * width; // Scale relative to width

            const currentPhase = phaseRef.current;

            for (let x = 0; x < width; x += 2) { // Step by 2 for performance
                // Normalized x from 0 to 1
                const t = (x / width) * visualFrequency * Math.PI * 2 - currentPhase;

                let y = 0;
                const amp = (amplitude / 100) * (height / 2 - 40 * dpr); // Leave some padding

                switch (waveType) {
                    case 'sine':
                        y = Math.sin(t);
                        break;
                    case 'square':
                        y = Math.sign(Math.sin(t));
                        break;
                    case 'sawtooth':
                        // Sawtooth: 2 * (t/(2*pi) - floor(t/(2*pi) + 0.5))
                        // We need to handle the phase correctly.
                        const normalizedT = t / (2 * Math.PI);
                        y = 2 * (normalizedT - Math.floor(normalizedT + 0.5));
                        break;
                    case 'triangle':
                        // Triangle: 2/pi * asin(sin(t))
                        y = (2 / Math.PI) * Math.asin(Math.sin(t));
                        break;
                }

                const yPos = centerY + y * amp;

                if (x === 0) {
                    ctx.moveTo(x, yPos);
                } else {
                    ctx.lineTo(x, yPos);
                }
            }

            ctx.stroke();

            // Update phase
            phaseRef.current += (speed * 0.02);

            // Draw Particles
            if (showParticles) {
                // Initialize particles if empty
                if (particlesRef.current.length === 0) {
                    for (let i = 0; i < 50; i++) {
                        particlesRef.current.push({
                            x: Math.random() * width,
                            y: Math.random() * height,
                            size: Math.random() * 3 + 1,
                            speed: Math.random() * 2 + 0.5,
                            offset: Math.random() * Math.PI * 2
                        });
                    }
                }

                ctx.fillStyle = 'rgba(14, 165, 233, 0.6)'; // Primary color with opacity

                particlesRef.current.forEach(p => {
                    // Move particles
                    p.x += p.speed * (speed * 0.1 + 0.5);
                    if (p.x > width) p.x = 0;

                    // Calculate wave Y at particle X
                    // Re-calculate t for this x
                    const t = (p.x / width) * visualFrequency * Math.PI * 2 - phaseRef.current;
                    let waveY = 0;
                    const amp = (amplitude / 100) * (height / 2 - 40 * dpr);

                    switch (waveType) {
                        case 'sine': waveY = Math.sin(t); break;
                        case 'square': waveY = Math.sign(Math.sin(t)); break;
                        case 'sawtooth':
                            const nT = t / (2 * Math.PI);
                            waveY = 2 * (nT - Math.floor(nT + 0.5));
                            break;
                        case 'triangle': waveY = (2 / Math.PI) * Math.asin(Math.sin(t)); break;
                    }

                    // Particles float around the wave
                    const targetY = centerY + waveY * amp + Math.sin(Date.now() * 0.002 + p.offset) * 30;

                    // Smoothly approach target Y
                    p.y += (targetY - p.y) * 0.1;

                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.size * dpr, 0, Math.PI * 2);
                    ctx.fill();
                });
            } else {
                particlesRef.current = [];
            }

            animationFrameRef.current = requestAnimationFrame(draw);
        };

        draw();

        return () => {
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        };
    }, [frequency, amplitude, speed, waveType, showParticles]);

    return (
        <div style={{
            width: '100%',
            display: 'flex',
            flexWrap: 'wrap', // Allow wrapping for smaller screens
            alignItems: 'flex-start', // Align top
            justifyContent: 'center',
            gap: '2rem',
            padding: '2rem',
            maxWidth: '1200px',
            margin: '0 auto'
        }}>
            <div style={{
                flex: '1 1 600px', // Grow and shrink, base width 600px
                minWidth: '300px',
                height: '500px', // Taller canvas
                background: 'white',
                borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-lg)',
                overflow: 'hidden',
                position: 'relative',
                border: '1px solid var(--color-border)'
            }}>
                <canvas
                    ref={canvasRef}
                    style={{ width: '100%', height: '100%' }}
                />
                <div style={{
                    position: 'absolute',
                    top: '1.5rem',
                    left: '1.5rem',
                    background: 'rgba(255,255,255,0.9)',
                    backdropFilter: 'blur(8px)',
                    padding: '0.5rem 1rem',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    color: 'var(--color-text-secondary)',
                    boxShadow: 'var(--shadow-sm)',
                    border: '1px solid var(--color-secondary)'
                }}>
                    Real-time Visualization
                </div>
            </div>

            <Controls
                frequency={frequency} setFrequency={setFrequency}
                amplitude={amplitude} setAmplitude={setAmplitude}
                speed={speed} setSpeed={setSpeed}
                waveType={waveType} setWaveType={setWaveType}
                isPlaying={isPlaying} togglePlay={() => setIsPlaying(!isPlaying)}
                volume={volume} setVolume={setVolume}
                showParticles={showParticles} setShowParticles={setShowParticles}
            />
        </div>
    );
};

export default WaveGenerator;
