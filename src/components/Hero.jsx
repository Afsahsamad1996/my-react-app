import React from 'react';
import { ArrowRight, Terminal as TerminalIcon, Sparkles, Code2, Rocket, Award, ShieldCheck } from 'lucide-react';

export default function Hero({ setActiveSection }) {
  const stats = [
    { label: 'Years Experience', value: '5+', icon: Award },
    { label: 'Completed Projects', value: '40+', icon: Rocket },
    { label: 'Client Satisfaction', value: '100%', icon: ShieldCheck }
  ];

  const techStack = ['React 19', 'Vite', 'Three.js', 'TypeScript', 'Node.js', 'GraphQL', 'Tailwind', 'Python'];

  return (
    <section id="hero" style={{ padding: '8rem 2rem 5rem 2rem', minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
        
        {/* Left Hero Content */}
        <div>
          {/* Badge */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.6rem',
            padding: '0.4rem 1rem',
            borderRadius: 'var(--radius-full)',
            background: 'rgba(139, 92, 246, 0.12)',
            border: '1px solid rgba(139, 92, 246, 0.3)',
            marginBottom: '1.5rem'
          }}>
            <Sparkles size={16} color="var(--accent-violet)" />
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-main)' }}>
              Senior Full-Stack Engineer & UI Architect
            </span>
          </div>

          {/* Heading */}
          <h1 style={{ fontSize: '3.5rem', lineHeight: '1.15', marginBottom: '1.2rem', letterSpacing: '-1px' }}>
            Building <span className="gradient-text">Interactive</span> Web Apps & AI Products
          </h1>

          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '2rem', maxWidth: '540px' }}>
            I design and build high-performance web applications, modern interactive interfaces, and intelligent systems with cut-edge aesthetics and robust engineering.
          </p>

          {/* Buttons */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
            <a
              href="#projects"
              onClick={() => setActiveSection('projects')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.85rem 1.8rem',
                borderRadius: 'var(--radius-full)',
                background: 'var(--gradient-primary)',
                color: '#fff',
                fontWeight: 700,
                fontSize: '1rem',
                textDecoration: 'none',
                boxShadow: 'var(--shadow-glow)',
                transition: 'transform 0.2s ease'
              }}
            >
              Explore Projects
              <ArrowRight size={18} />
            </a>

            <a
              href="#contact"
              onClick={() => setActiveSection('contact')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.85rem 1.8rem',
                borderRadius: 'var(--radius-full)',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--border-glass-hover)',
                color: '#fff',
                fontWeight: 600,
                fontSize: '1rem',
                textDecoration: 'none',
                transition: 'all 0.2s ease'
              }}
            >
              Contact Me
            </a>
          </div>

          {/* Tech Stack Pills */}
          <div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)', marginBottom: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>
              Core Tech Stack
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {techStack.map((tech) => (
                <span
                  key={tech}
                  style={{
                    padding: '0.3rem 0.8rem',
                    borderRadius: 'var(--radius-sm)',
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid var(--border-glass)',
                    fontSize: '0.8rem',
                    color: 'var(--text-muted)'
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Code Card & Metrics */}
        <div>
          {/* Interactive Code Preview Window */}
          <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: 'var(--radius-lg)', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.2rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.8rem' }}>
              <div style={{ display: 'flex', gap: '6px' }}>
                <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f56' }}></span>
                <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffbd2e' }}></span>
                <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#27c93f' }}></span>
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <TerminalIcon size={14} />
                engineer.config.ts
              </div>
            </div>

            <pre style={{ fontFamily: 'monospace', fontSize: '0.88rem', color: '#e5e7eb', overflowX: 'auto', lineHeight: '1.7' }}>
              <code>
                <span style={{ color: 'var(--accent-magenta)' }}>const</span> developer = &#123;<br />
                &nbsp;&nbsp;name: <span style={{ color: 'var(--accent-cyan)' }}>'AFSAH'</span>,<br />
                &nbsp;&nbsp;role: <span style={{ color: 'var(--accent-cyan)' }}>'Full-Stack & AI Engineer'</span>,<br />
                &nbsp;&nbsp;location: <span style={{ color: 'var(--accent-cyan)' }}>'Global / Remote'</span>,<br />
                &nbsp;&nbsp;passions: [<br />
                &nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: 'var(--accent-violet)' }}>'React 19'</span>, <span style={{ color: 'var(--accent-violet)' }}>'WebGL & Shader Art'</span>,<br />
                &nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: 'var(--accent-violet)' }}>'Generative AI Tools'</span>, <span style={{ color: 'var(--accent-violet)' }}>'Web Performance'</span><br />
                &nbsp;&nbsp;],<br />
                &nbsp;&nbsp;status: <span style={{ color: 'var(--accent-emerald)' }}>'Available for new projects'</span><br />
                &#125;;
              </code>
            </pre>
          </div>

          {/* Stats Bar */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={i} className="glass-panel" style={{ padding: '1rem', textAlign: 'center' }}>
                  <Icon size={20} color="var(--accent-cyan)" style={{ marginBottom: '0.4rem' }} />
                  <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#fff', lineHeight: 1 }}>{stat.value}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>{stat.label}</div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
