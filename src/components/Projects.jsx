import React, { useState } from 'react';
import { ExternalLink, Eye, Sparkles, Filter } from 'lucide-react';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const projectsData = [
    {
      id: 'ai-analytics',
      title: 'Neuralytik AI Data Platform',
      category: 'AI & Data',
      image: '/project_ai_dashboard.jpg',
      shortDescription: 'Real-time AI telemetry, model loss monitoring, and predictive analytics dashboard.',
      fullDescription: 'Neuralytik is a next-generation AI telemetry and data orchestration hub. It aggregates real-time model inference latencies, anomaly detection streams, and predictive metric charts with microsecond precision.',
      tech: ['React 19', 'Vite', 'Recharts', 'Python FastAPI', 'WebSockets', 'TailwindCSS'],
      features: [
        'Real-time streaming telemetry with WebSockets',
        'Interactive accuracy vs loss curve inspection',
        'Automated anomaly alerts & root cause diagnosis',
        'Custom dashboard widget layout builder'
      ]
    },
    {
      id: '3d-spatial',
      title: 'Axon Creative 3D Spatial Canvas',
      category: '3D & WebGL',
      image: '/project_3d_spatial.jpg',
      shortDescription: 'In-browser WebGL spatial scene editor with glass shaders and node graph compositor.',
      fullDescription: 'Axon Creative enables designers to build real-time 3D web scenes using node-based shader graphs, dynamic lighting setups, and raymarching shaders natively in the browser.',
      tech: ['Three.js', 'React Three Fiber', 'GLSL Shaders', 'WebGPU', 'Zustand'],
      features: [
        'Custom GLSL raymarching shader node graph',
        'Real-time glass material refraction & chromatic aberration',
        'GLTF asset export with lighting bakes',
        'Multi-user spatial viewport sync'
      ]
    },
    {
      id: 'web3-wallet',
      title: 'Krypto Web3 Financial Suite',
      category: 'Web3 & Fintech',
      image: '/project_crypto_app.jpg',
      shortDescription: 'Cross-chain portfolio manager with instant asset swaps and institutional security analytics.',
      fullDescription: 'Krypto is an ultra-fast Web3 asset management application that tracks multi-chain portfolios, simulates transaction gas costs, and handles smart contract permissions with visual security scores.',
      tech: ['React 19', 'Ethers.js', 'Wagmi', 'TailwindCSS', 'IndexedDB', 'Chart.js'],
      features: [
        'Zero-latency portfolio performance updates',
        'Smart contract risk scanning & approval manager',
        'Cross-chain token swap aggregator',
        'End-to-end encrypted biometric vault key store'
      ]
    }
  ];

  const categories = ['All', 'AI & Data', '3D & WebGL', 'Web3 & Fintech'];

  const filteredProjects = filter === 'All' 
    ? projectsData 
    : projectsData.filter(p => p.category === filter);

  return (
    <section id="projects" style={{ padding: '6rem 2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Section Title */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.4rem 1rem',
            borderRadius: 'var(--radius-full)',
            background: 'rgba(6, 182, 212, 0.12)',
            border: '1px solid rgba(6, 182, 212, 0.3)',
            marginBottom: '1rem',
            fontSize: '0.85rem',
            fontWeight: 600,
            color: 'var(--accent-cyan)'
          }}>
            <Sparkles size={16} />
            Selected Portfolio Work
          </div>
          <h2 style={{ fontSize: '2.8rem', marginBottom: '1rem' }}>
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto', fontSize: '1.05rem' }}>
            Explore a curated selection of full-stack web apps, 3D interactive canvases, and AI-powered data interfaces.
          </p>
        </div>

        {/* Filter Bar */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.6rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              style={{
                padding: '0.55rem 1.3rem',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.9rem',
                fontWeight: 600,
                border: '1px solid',
                borderColor: filter === cat ? 'transparent' : 'var(--border-glass)',
                background: filter === cat ? 'var(--gradient-primary)' : 'rgba(22, 25, 38, 0.6)',
                color: filter === cat ? '#fff' : 'var(--text-muted)',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                boxShadow: filter === cat ? '0 0 15px rgba(139, 92, 246, 0.3)' : 'none'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2.5rem' }}>
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="glass-panel"
              style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
            >
              {/* Thumbnail with overlay */}
              <div style={{ position: 'relative', overflow: 'hidden', height: '220px' }}>
                <img
                  src={project.image}
                  alt={project.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease'
                  }}
                />
                <div style={{
                  position: 'absolute',
                  top: '1rem',
                  left: '1rem',
                  background: 'rgba(8, 9, 13, 0.75)',
                  backdropFilter: 'blur(10px)',
                  padding: '0.3rem 0.8rem',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid var(--border-glass)',
                  fontSize: '0.75rem',
                  color: 'var(--accent-cyan)',
                  fontWeight: 600
                }}>
                  {project.category}
                </div>
              </div>

              {/* Card Body */}
              <div style={{ padding: '1.8rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <h3 style={{ fontSize: '1.4rem', marginBottom: '0.6rem' }}>{project.title}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: '1.2rem', lineHeight: '1.5' }}>
                    {project.shortDescription}
                  </p>

                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                    {project.tech.slice(0, 4).map((t, i) => (
                      <span key={i} style={{
                        padding: '0.2rem 0.6rem',
                        borderRadius: 'var(--radius-sm)',
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid var(--border-glass)',
                        fontSize: '0.78rem',
                        color: 'var(--text-muted)'
                      }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card CTA */}
                <button
                  onClick={() => setSelectedProject(project)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    padding: '0.7rem',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(139, 92, 246, 0.1)',
                    border: '1px solid rgba(139, 92, 246, 0.3)',
                    color: '#fff',
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <Eye size={16} />
                  View Case Study
                </button>

              </div>
            </div>
          ))}
        </div>

        {/* Modal Drawer */}
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}

      </div>
    </section>
  );
}
