import React from 'react';
import { Sparkles, Heart, ArrowUp } from 'lucide-react';

export default function Footer({ setActiveSection }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveSection('hero');
  };

  return (
    <footer style={{
      borderTop: '1px solid var(--border-glass)',
      background: 'rgba(5, 6, 10, 0.9)',
      padding: '3rem 2rem 2rem 2rem'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '2rem'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
          
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'var(--gradient-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff'
            }}>
              <Sparkles size={18} />
            </div>
            <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.1rem', color: '#fff' }}>
              AFSAH<span style={{ color: 'var(--accent-cyan)' }}>.DEV</span>
            </span>
          </div>

          {/* Quick Nav */}
          <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.9rem' }}>
            {['hero', 'projects', 'skills', 'playground', 'contact'].map((sec) => (
              <a
                key={sec}
                href={`#${sec}`}
                onClick={() => setActiveSection(sec)}
                style={{ color: 'var(--text-muted)', textDecoration: 'none', textTransform: 'capitalize' }}
              >
                {sec}
              </a>
            ))}
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.5rem 1rem',
              borderRadius: 'var(--radius-full)',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--border-glass)',
              color: '#fff',
              fontSize: '0.85rem',
              cursor: 'pointer'
            }}
          >
            <ArrowUp size={16} />
            Top
          </button>

        </div>

        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.05)',
          paddingTop: '1.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.82rem',
          color: 'var(--text-dim)'
        }}>
          <div>
            © {new Date().getFullYear()} AFSAH. Designed & built with React 19 & Vite.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            Crafted with <Heart size={14} color="var(--accent-magenta)" fill="var(--accent-magenta)" /> for modern web experiences.
          </div>
        </div>

      </div>
    </footer>
  );
}
