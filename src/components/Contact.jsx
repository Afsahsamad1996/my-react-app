import React, { useState } from 'react';
import { Mail, Copy, Check, Send, MessageSquare, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from './SocialIcons';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'Project Inquiry', message: '' });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const email = 'afsah.dev@example.com';

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
  };

  const subjects = ['Project Inquiry', 'Full-time Hire', 'Consulting', 'Just Saying Hi'];

  return (
    <section id="contact" style={{ padding: '6rem 2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Title */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.4rem 1rem',
            borderRadius: 'var(--radius-full)',
            background: 'rgba(16, 185, 129, 0.12)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            marginBottom: '1rem',
            fontSize: '0.85rem',
            fontWeight: 600,
            color: 'var(--accent-emerald)'
          }}>
            <Mail size={16} />
            Get In Touch
          </div>
          <h2 style={{ fontSize: '2.8rem', marginBottom: '1rem' }}>
            Let's Build Something <span className="gradient-text">Extraordinary</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto', fontSize: '1.05rem' }}>
            Have a project in mind or want to collaborate? Send me a message and let's turn your vision into reality.
          </p>
        </div>

        {/* Content Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: '3.5rem', alignItems: 'start' }}>
          
          {/* Left: Quick Connect & Socials */}
          <div>
            <div className="glass-panel" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)', marginBottom: '2rem' }}>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>Direct Contact</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                Feel free to email me directly or reach out via social channels. I usually respond within 24 hours.
              </p>

              {/* Email Copy Card */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.9rem 1.2rem',
                borderRadius: 'var(--radius-md)',
                background: 'rgba(5, 6, 10, 0.6)',
                border: '1px solid var(--border-glass)',
                marginBottom: '1.5rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                  <Mail size={20} color="var(--accent-cyan)" />
                  <span style={{ fontFamily: 'monospace', fontSize: '0.9rem', color: '#fff' }}>{email}</span>
                </div>
                <button
                  onClick={copyEmail}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--accent-cyan)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontSize: '0.85rem',
                    fontWeight: 600
                  }}
                >
                  {copiedEmail ? <Check size={16} color="var(--accent-emerald)" /> : <Copy size={16} />}
                  {copiedEmail ? 'Copied' : 'Copy'}
                </button>
              </div>

              {/* Social Links Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                {[
                  { name: 'GitHub', icon: GithubIcon, href: 'https://github.com' },
                  { name: 'LinkedIn', icon: LinkedinIcon, href: 'https://linkedin.com' },
                  { name: 'Twitter / X', icon: TwitterIcon, href: 'https://twitter.com' },
                  { name: 'Discord', icon: MessageSquare, href: 'https://discord.com' }
                ].map((s, idx) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={idx}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.6rem',
                        padding: '0.8rem 1rem',
                        borderRadius: 'var(--radius-md)',
                        background: 'rgba(255, 255, 255, 0.03)',
                        border: '1px solid var(--border-glass)',
                        color: '#fff',
                        textDecoration: 'none',
                        fontSize: '0.9rem',
                        fontWeight: 500,
                        transition: 'all 0.2s'
                      }}
                    >
                      <Icon size={18} color="var(--accent-violet)" />
                      {s.name}
                    </a>
                  );
                })}
              </div>

            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="glass-panel" style={{ padding: '2.5rem', borderRadius: 'var(--radius-lg)' }}>
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  background: 'rgba(16, 185, 129, 0.15)',
                  border: '1px solid var(--accent-emerald)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem auto'
                }}>
                  <Sparkles size={32} color="var(--accent-emerald)" />
                </div>
                <h3 style={{ fontSize: '1.8rem', marginBottom: '0.8rem' }}>Message Sent!</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '400px', margin: '0 auto 1.5rem auto' }}>
                  Thank you for reaching out, {formData.name}! I will get back to you shortly.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', subject: 'Project Inquiry', message: '' }); }}
                  style={{
                    padding: '0.6rem 1.4rem',
                    borderRadius: 'var(--radius-full)',
                    background: 'var(--gradient-primary)',
                    border: 'none',
                    color: '#fff',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '1.5rem' }}>Send a Message</h3>

                {/* Subject Selector Pills */}
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ fontSize: '0.85rem', color: 'var(--text-dim)', display: 'block', marginBottom: '0.6rem', fontWeight: 600 }}>
                    Subject
                  </label>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {subjects.map((sub) => (
                      <button
                        key={sub}
                        type="button"
                        onClick={() => setFormData({ ...formData, subject: sub })}
                        style={{
                          padding: '0.4rem 0.9rem',
                          borderRadius: 'var(--radius-full)',
                          fontSize: '0.8rem',
                          fontWeight: 500,
                          border: '1px solid',
                          borderColor: formData.subject === sub ? 'transparent' : 'var(--border-glass)',
                          background: formData.subject === sub ? 'var(--gradient-primary)' : 'rgba(255,255,255,0.03)',
                          color: '#fff',
                          cursor: 'pointer',
                          transition: 'all 0.2s'
                        }}
                      >
                        {sub}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name Input */}
                <div style={{ marginBottom: '1.2rem' }}>
                  <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem', fontWeight: 500 }}>
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sarah Connor"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.8rem 1rem',
                      borderRadius: 'var(--radius-md)',
                      background: 'rgba(5, 6, 10, 0.6)',
                      border: '1px solid var(--border-glass)',
                      color: '#fff',
                      fontSize: '0.95rem',
                      outline: 'none'
                    }}
                  />
                </div>

                {/* Email Input */}
                <div style={{ marginBottom: '1.2rem' }}>
                  <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem', fontWeight: 500 }}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.8rem 1rem',
                      borderRadius: 'var(--radius-md)',
                      background: 'rgba(5, 6, 10, 0.6)',
                      border: '1px solid var(--border-glass)',
                      color: '#fff',
                      fontSize: '0.95rem',
                      outline: 'none'
                    }}
                  />
                </div>

                {/* Message Input */}
                <div style={{ marginBottom: '1.8rem' }}>
                  <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem', fontWeight: 500 }}>
                    Your Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell me about your project goals, timelines, or questions..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.8rem 1rem',
                      borderRadius: 'var(--radius-md)',
                      background: 'rgba(5, 6, 10, 0.6)',
                      border: '1px solid var(--border-glass)',
                      color: '#fff',
                      fontSize: '0.95rem',
                      outline: 'none',
                      resize: 'vertical'
                    }}
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.6rem',
                    padding: '0.85rem',
                    borderRadius: 'var(--radius-full)',
                    background: 'var(--gradient-primary)',
                    border: 'none',
                    color: '#fff',
                    fontWeight: 700,
                    fontSize: '1rem',
                    cursor: 'pointer',
                    boxShadow: 'var(--shadow-glow)'
                  }}
                >
                  <Send size={18} />
                  Send Message
                </button>

              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
