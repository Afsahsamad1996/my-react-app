import React, { useState } from 'react';
import { Cpu, Layout, Server, Palette, Bot, Sparkles, CheckCircle } from 'lucide-react';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('frontend');

  const categories = [
    { id: 'frontend', name: 'Frontend Architecture', icon: Layout },
    { id: 'backend', name: 'Backend & Cloud', icon: Server },
    { id: 'design', name: 'UI/UX & 3D Graphics', icon: Palette },
    { id: 'ai', name: 'AI & Engineering Tools', icon: Bot }
  ];

  const skillData = {
    frontend: [
      { name: 'React 19 & Next.js', level: 96, desc: 'Server Components, Concurrent Mode, App Router' },
      { name: 'TypeScript & JavaScript (ESNext)', level: 94, desc: 'Strict typing, AST transformations, Async patterns' },
      { name: 'State Management (Zustand/Redux/Jotai)', level: 92, desc: 'Atomic state, middleware sync, performance tuning' },
      { name: 'CSS Architecture & Glassmorphic Design', level: 95, desc: 'CSS Modules, Tailwind, Keyframe Shaders, Container Queries' },
      { name: 'Web Performance & Core Web Vitals', level: 90, desc: 'INP/LCP optimization, Code-splitting, Web Workers' }
    ],
    backend: [
      { name: 'Node.js & Express / NestJS', level: 90, desc: 'Microservices, RESTful APIs, Event-driven architecture' },
      { name: 'Python (FastAPI & PyTorch integration)', level: 85, desc: 'Async IO, Data pipelines, AI model serving' },
      { name: 'Database Engineering (PostgreSQL/Redis)', level: 88, desc: 'Schema design, indexing, caching, Firestore / Supabase' },
      { name: 'GraphQL & WebSockets', level: 86, desc: 'Subscriptions, schema stitching, real-time telemetry' }
    ],
    design: [
      { name: 'Three.js & WebGL Shaders', level: 84, desc: 'GLSL shaders, particle systems, 3D viewport canvas' },
      { name: 'Figma & Visual System Systems', level: 92, desc: 'Design tokens, auto-layout 5.0, interactive prototypes' },
      { name: 'Micro-animations & Framer Motion', level: 94, desc: 'Physics animations, view transitions, SVG paths' }
    ],
    ai: [
      { name: 'LLM Integration & Prompt Pipelines', level: 90, desc: 'OpenAI/Gemini API, RAG workflows, LangChain / Vercel AI SDK' },
      { name: 'Docker & CI/CD Workflows', level: 85, desc: 'GitHub Actions, containerized deployments, cloud hosting' },
      { name: 'Testing (Jest, Vitest, Playwright)', level: 88, desc: 'Unit, integration, and E2E browser automation' }
    ]
  };

  return (
    <section id="skills" style={{ padding: '6rem 2rem', background: 'rgba(15, 17, 26, 0.4)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Title */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.4rem 1rem',
            borderRadius: 'var(--radius-full)',
            background: 'rgba(139, 92, 246, 0.12)',
            border: '1px solid rgba(139, 92, 246, 0.3)',
            marginBottom: '1rem',
            fontSize: '0.85rem',
            fontWeight: 600,
            color: 'var(--accent-violet)'
          }}>
            <Cpu size={16} />
            Technical Expertise
          </div>
          <h2 style={{ fontSize: '2.8rem', marginBottom: '1rem' }}>
            Skills & <span className="gradient-text">Capabilities</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto', fontSize: '1.05rem' }}>
            A comprehensive overview of technologies and architectural standards I utilize to build modern software.
          </p>
        </div>

        {/* Category Tabs */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '3rem' }}>
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className="glass-panel"
                style={{
                  padding: '1.2rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.8rem',
                  cursor: 'pointer',
                  border: isActive ? '1px solid var(--border-glass-hover)' : '1px solid var(--border-glass)',
                  background: isActive ? 'rgba(139, 92, 246, 0.18)' : 'var(--bg-glass-card)',
                  boxShadow: isActive ? '0 0 20px rgba(139, 92, 246, 0.3)' : 'none'
                }}
              >
                <div style={{
                  padding: '0.6rem',
                  borderRadius: '10px',
                  background: isActive ? 'var(--gradient-primary)' : 'rgba(255,255,255,0.05)',
                  color: '#fff'
                }}>
                  <Icon size={20} />
                </div>
                <span style={{ fontSize: '0.95rem', fontWeight: 600, color: isActive ? '#fff' : 'var(--text-muted)', textAlign: 'left' }}>
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Skill Progress List */}
        <div className="glass-panel" style={{ padding: '2.5rem', borderRadius: 'var(--radius-lg)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.8rem' }}>
            {skillData[activeCategory].map((skill, idx) => (
              <div key={idx}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <CheckCircle size={16} color="var(--accent-cyan)" />
                    <span style={{ fontWeight: 600, fontSize: '1.05rem', color: '#fff' }}>{skill.name}</span>
                  </div>
                  <span style={{ fontFamily: 'monospace', fontWeight: 700, color: 'var(--accent-cyan)', fontSize: '0.95rem' }}>
                    {skill.level}%
                  </span>
                </div>
                
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.6rem', marginLeft: '1.6rem' }}>
                  {skill.desc}
                </p>

                {/* Progress Bar Container */}
                <div style={{
                  width: '100%',
                  height: '8px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  borderRadius: 'var(--radius-full)',
                  overflow: 'hidden',
                  position: 'relative'
                }}>
                  <div style={{
                    width: `${skill.level}%`,
                    height: '100%',
                    background: 'var(--gradient-primary)',
                    borderRadius: 'var(--radius-full)',
                    boxShadow: '0 0 10px rgba(6, 182, 212, 0.6)',
                    transition: 'width 0.8s cubic-bezier(0.4, 0, 0.2, 1)'
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
