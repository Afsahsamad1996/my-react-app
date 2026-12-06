import { useEffect } from 'react';

export default function Toast({ message, isVisible, onClose }) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(onClose, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <div style={{
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      background: 'var(--bg-surface-elevated)',
      border: '1px solid var(--border-glass-hover)',
      borderRadius: 'var(--radius-md)',
      padding: '12px 20px',
      color: 'var(--text-main)',
      fontSize: '0.9rem',
      fontWeight: 500,
      zIndex: 9999,
      animation: 'slideIn 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      boxShadow: 'var(--shadow-card)',
    }}>
      <span style={{ color: 'var(--accent-emerald)' }}>✓</span>
      {message}
    </div>
  );
}