import React, { useState } from 'react';
import { Sliders, Copy, Check, Sparkles, Layers, RefreshCw } from 'lucide-react';

export default function Playground() {
  const [blur, setBlur] = useState(16);
  const [opacity, setOpacity] = useState(65);
  const [accent, setAccent] = useState('cyan');
  const [copied, setCopied] = useState(false);

  const accents = [
    { id: 'cyan', name: 'Neon Cyan', hex: '#06b6d4' },
    { id: 'violet', name: 'Electric Violet', hex: '#8b5cf6' },
    { id: 'magenta', name: 'Vibrant Magenta', hex: '#ec4899' },
    { id: 'emerald', name: 'Emerald Glow', hex: '#10b981' }
  ];

  const activeColor = accents.find(a => a.id === accent)?.hex || '#06b6d4';

  const generatedCss = `background: rgba(22, 25, 38, ${opacity / 100});
backdrop-filter: blur(${blur}px);
-webkit-backdrop-filter: blur(${blur}px);
border: 1px solid rgba(255, 255, 255, 0.1);
box-shadow: 0 10px 30px -10px ${activeColor}40;
border-radius: 16px;`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedCss);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="playground" style={{ padding: '6rem 2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Title */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.4rem 1rem',
            borderRadius: 'var(--radius-full)',
            background: 'rgba(236, 72, 153, 0.12)',
            border: '1px solid rgba(236, 72, 153, 0.3)',
            marginBottom: '1rem',
            fontSize: '0.85rem',
            fontWeight: 600,
            color: 'var(--accent-magenta)'
          }}>
            <Sliders size={16} />
            Interactive Design Lab
          </div>
          <h2 style={{ fontSize: '2.8rem', marginBottom: '1rem' }}>
            Glassmorphism <span className="gradient-text">Studio</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto', fontSize: '1.05rem' }}>
            Experiment with glassmorphism, blur radius, and dynamic lighting styles in real-time.
          </p>
        </div>

        {/* Studio Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center' }}>
          
          {/* Controls Panel */}
          <div className="glass-panel" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
            <h3 style={{ fontSize: '1.3rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Layers size={18} color="var(--accent-cyan)" />
              Style Controls
            </h3>

            {/* Backdrop Blur Slider */}
            <div style={{ marginBottom: '1.8rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 500 }}>Backdrop Blur</label>
                <span style={{ fontFamily: 'monospace', color: '#fff', fontSize: '0.9rem' }}>{blur}px</span>
              </div>
              <input
                type="range"
                min="0"
                max="40"
                value={blur}
                onChange={(e) => setBlur(Number(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--accent-cyan)', cursor: 'pointer' }}
              />
            </div>

            {/* Opacity Slider */}
            <div style={{ marginBottom: '1.8rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 500 }}>Background Opacity</label>
                <span style={{ fontFamily: 'monospace', color: '#fff', fontSize: '0.9rem' }}>{opacity}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="95"
                value={opacity}
                onChange={(e) => setOpacity(Number(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--accent-violet)', cursor: 'pointer' }}
              />
            </div>

            {/* Accent Color Picker */}
            <div style={{ marginBottom: '2rem' }}>
              <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 500, display: 'block', marginBottom: '0.8rem' }}>
                Glow Accent Palette
              </label>
              <div style={{ display: 'flex', gap: '0.8rem' }}>
                {accents.map((acc) => (
                  <button
                    key={acc.id}
                    onClick={() => setAccent(acc.id)}
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      background: acc.hex,
                      border: accent === acc.id ? '3px solid #fff' : '2px solid transparent',
                      cursor: 'pointer',
                      boxShadow: `0 0 12px ${acc.hex}80`,
                      transition: 'all 0.2s'
                    }}
                    title={acc.name}
                  />
                ))}
              </div>
            </div>

            {/* Copy CSS Code Box */}
            <div style={{ position: 'relative' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)', marginBottom: '0.5rem', fontWeight: 600 }}>Generated CSS Code</div>
              <pre style={{
                background: 'rgba(5, 6, 10, 0.8)',
                padding: '1rem',
                borderRadius: 'var(--radius-md)',
                fontFamily: 'monospace',
                fontSize: '0.8rem',
                color: 'var(--accent-cyan)',
                overflowX: 'auto',
                border: '1px solid var(--border-glass)'
              }}>
                {generatedCss}
              </pre>

              <button
                onClick={copyToClipboard}
                style={{
                  position: 'absolute',
                  top: '2rem',
                  right: '0.8rem',
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid var(--border-glass)',
                  borderRadius: 'var(--radius-sm)',
                  color: '#fff',
                  padding: '0.4rem 0.8rem',
                  fontSize: '0.75rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem'
                }}
              >
                {copied ? <Check size={14} color="var(--accent-emerald)" /> : <Copy size={14} />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>

          </div>

          {/* Live Preview Card */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{
              width: '100%',
              maxWidth: '420px',
              padding: '2.5rem',
              borderRadius: '16px',
              background: `rgba(22, 25, 38, ${opacity / 100})`,
              backdropFilter: `blur(${blur}px)`,
              WebkitBackdropFilter: `blur(${blur}px)`,
              border: '1px solid rgba(255, 255, 255, 0.12)',
              boxShadow: `0 20px 40px -10px ${activeColor}50`,
              transition: 'all 0.3s ease',
              textAlign: 'center'
            }}>
              <div style={{
                width: '60px',
                height: '60px',
                borderRadius: '16px',
                background: `linear-gradient(135deg, ${activeColor}, #8b5cf6)`,
                margin: '0 auto 1.5rem auto',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: `0 0 20px ${activeColor}80`
              }}>
                <Sparkles size={28} color="#fff" />
              </div>

              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.8rem', color: '#fff' }}>Glassmorphism Preview</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                This live component renders dynamically using your custom CSS configuration.
              </p>

              <button style={{
                padding: '0.7rem 1.5rem',
                borderRadius: 'var(--radius-full)',
                background: `linear-gradient(135deg, ${activeColor}, #8b5cf6)`,
                border: 'none',
                color: '#fff',
                fontWeight: 600,
                fontSize: '0.9rem',
                cursor: 'pointer'
              }}>
                Interactive Button
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
