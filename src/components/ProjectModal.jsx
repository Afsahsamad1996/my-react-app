import React from 'react';
import { X, ExternalLink, CheckCircle2, Layers } from 'lucide-react';
import { GithubIcon } from './SocialIcons';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 200,
      background: 'rgba(5, 6, 10, 0.85)',
      backdropFilter: 'blur(16px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem'
    }}>
      <div className="glass-panel" style={{
        maxWidth: '850px',
        width: '100%',
        maxHeight: '90vh',
        overflowY: 'auto',
        borderRadius: 'var(--radius-lg)',
        padding: '2rem',
        position: 'relative',
        border: '1px solid var(--border-glass-hover)',
        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.8)'
      }}>
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.5rem',
            right: '1.5rem',
            background: 'rgba(255, 255, 255, 0.1)',
            border: 'none',
            color: '#fff',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'background 0.2s'
          }}
        >
          <X size={20} />
        </button>

        {/* Project Image */}
        <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', marginBottom: '1.5rem', border: '1px solid var(--border-glass)' }}>
          <img src={project.image} alt={project.title} style={{ width: '100%', height: 'auto', display: 'block' }} />
        </div>

        {/* Header Info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '0.8rem' }}>
          <span style={{
            padding: '0.3rem 0.8rem',
            borderRadius: 'var(--radius-full)',
            background: 'rgba(6, 182, 212, 0.15)',
            border: '1px solid var(--accent-cyan)',
            color: 'var(--accent-cyan)',
            fontSize: '0.8rem',
            fontWeight: 600
          }}>
            {project.category}
          </span>
        </div>

        <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>{project.title}</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', marginBottom: '1.8rem', lineHeight: '1.6' }}>
          {project.fullDescription}
        </p>

        {/* Highlights */}
        <div style={{ marginBottom: '2rem' }}>
          <h4 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Layers size={18} color="var(--accent-violet)" />
            Key Architecture Features
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem' }}>
            {project.features.map((feat, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', color: 'var(--text-main)', fontSize: '0.92rem' }}>
                <CheckCircle2 size={16} color="var(--accent-emerald)" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)', marginBottom: '0.8rem', fontWeight: 600, textTransform: 'uppercase' }}>
            Technologies Used
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {project.tech.map((t, idx) => (
              <span key={idx} style={{
                padding: '0.4rem 0.9rem',
                borderRadius: 'var(--radius-sm)',
                background: 'rgba(139, 92, 246, 0.12)',
                border: '1px solid rgba(139, 92, 246, 0.3)',
                fontSize: '0.85rem',
                color: '#fff'
              }}>
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Action Links */}
        <div style={{ display: 'flex', gap: '1rem' }}>
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); alert(`Redirecting to live demo for ${project.title}`); }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.75rem 1.6rem',
              borderRadius: 'var(--radius-full)',
              background: 'var(--gradient-primary)',
              color: '#fff',
              fontWeight: 600,
              textDecoration: 'none'
            }}
          >
            Live Demo
            <ExternalLink size={16} />
          </a>

          <a
            href="#"
            onClick={(e) => { e.preventDefault(); alert(`Opening GitHub repo for ${project.title}`); }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.75rem 1.6rem',
              borderRadius: 'var(--radius-full)',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid var(--border-glass-hover)',
              color: '#fff',
              fontWeight: 600,
              textDecoration: 'none'
            }}
          >
            Source Code
            <GithubIcon size={16} />
          </a>
        </div>

      </div>
    </div>
  );
}
