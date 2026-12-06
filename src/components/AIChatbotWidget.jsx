import React, { useState, useRef, useEffect } from 'react';
import { Bot, MessageSquare, X, Send, Sparkles, ArrowRight, CornerDownLeft, HelpCircle, CheckCircle2 } from 'lucide-react';

export default function AIChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "👋 Hi! I'm AFSAH's AI Navigator. Ask me anything about AFSAH's portfolio, AI Agentic features, or tell me your goal and I will guide you to the exact tools you need!",
      suggestions: [
        "Which AI model should I use for coding?",
        "How does the Agentic Search work?",
        "I need 100% private offline processing",
        "Show me AFSAH's projects"
      ]
    }
  ]);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  // Knowledge Base Recommendation Engine
  const generateResponse = (query) => {
    const q = query.toLowerCase();

    if (q.includes('code') || q.includes('coding') || q.includes('developer')) {
      return {
        text: "For complex software engineering, refactoring, and structured JSON outputs, **Claude 3.5 Sonnet** is recommended! You can also connect your **GitHub OAuth Connector** in Tab 4 to let the agent inspect PRs directly.",
        recommendation: { label: "Open Model Switcher", action: () => scrollToSection('ai-assistant') }
      };
    }

    if (q.includes('search') || q.includes('research') || q.includes('citation') || q.includes('crawl')) {
      return {
        text: "The **Agentic Search & Reasoning Pipeline** (Tab 1) intercepts your query, asks follow-up questions to resolve ambiguity, crawls dozens of web sources concurrently, and generates a structured report with inline citations `[1]`, `[2]`.",
        recommendation: { label: "Try Agentic Search", action: () => scrollToSection('ai-assistant') }
      };
    }

    if (q.includes('private') || q.includes('local') || q.includes('offline') || q.includes('security') || q.includes('sensitive')) {
      return {
        text: "You should use **Hybrid Compute Execution** with **Llama 3 70B (Local)** in Tab 2! It routes sensitive payloads to your local Ollama GPU node with 0ms cloud data transmission.",
        recommendation: { label: "View Hybrid Privacy Mode", action: () => scrollToSection('ai-assistant') }
      };
    }

    if (q.includes('document') || q.includes('pdf') || q.includes('space') || q.includes('page') || q.includes('hub')) {
      return {
        text: "Use **Knowledge Spaces & Document Context** (Tab 3)! You can upload PDFs, CSVs, or code files, group chat threads into project Spaces, and convert threads into public web pages with one click.",
        recommendation: { label: "Open Knowledge Spaces", action: () => scrollToSection('ai-assistant') }
      };
    }

    if (q.includes('project') || q.includes('portfolio') || q.includes('work')) {
      return {
        text: "AFSAH has built flagship projects including **Neuralytik AI Data Platform**, **Axon Creative 3D Canvas**, and **Krypto Web3 Suite**. Check them out in the Projects section!",
        recommendation: { label: "Explore Projects", action: () => scrollToSection('projects') }
      };
    }

    if (q.includes('contact') || q.includes('hire') || q.includes('email') || q.includes('reach')) {
      return {
        text: "AFSAH is currently available for full-stack engineering and AI architecture roles! You can copy the direct email or send a message in the Contact section.",
        recommendation: { label: "Go to Contact Form", action: () => scrollToSection('contact') }
      };
    }

    return {
      text: "AFSAH's platform combines high-performance frontend engineering (React 19, Vite, Three.js) with 4 autonomous AI pillars: Agentic Search, Multi-Model Routing, Knowledge Spaces, and OAuth Connectors. Tell me what you'd like to achieve!",
      recommendation: { label: "View AI Suite Overview", action: () => scrollToSection('ai-assistant') }
    };
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSend = (textToSend) => {
    const userText = textToSend || input;
    if (!userText.trim()) return;

    const userMessage = { sender: 'user', text: userText };
    setMessages(prev => [...prev, userMessage]);
    if (!textToSend) setInput('');

    setTimeout(() => {
      const response = generateResponse(userText);
      setMessages(prev => [
        ...prev,
        {
          sender: 'bot',
          text: response.text,
          recommendation: response.recommendation
        }
      ]);
    }, 600);
  };

  return (
    <>
      {/* Floating Widget Launcher Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          zIndex: 999,
          padding: '0.8rem 1.4rem',
          borderRadius: 'var(--radius-full)',
          background: 'var(--gradient-primary)',
          color: '#fff',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '0.6rem',
          fontWeight: 700,
          fontSize: '0.95rem',
          boxShadow: '0 10px 30px rgba(139, 92, 246, 0.5)',
          transition: 'transform 0.25s ease'
        }}
      >
        <Bot size={22} />
        <span>AFSAH AI Guide</span>
        <span style={{
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          background: 'var(--accent-emerald)',
          boxShadow: '0 0 8px var(--accent-emerald)'
        }} />
      </button>

      {/* Floating Chat Modal */}
      {isOpen && (
        <div className="glass-panel" style={{
          position: 'fixed',
          bottom: '6rem',
          right: '2rem',
          width: '380px',
          maxHeight: '560px',
          height: '80vh',
          zIndex: 1000,
          borderRadius: 'var(--radius-lg)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          border: '1px solid var(--border-glass-hover)',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.8)',
          background: 'rgba(15, 17, 26, 0.95)',
          backdropFilter: 'blur(20px)'
        }}>
          {/* Chat Header */}
          <div style={{
            padding: '1.2rem',
            background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(6, 182, 212, 0.2) 100%)',
            borderBottom: '1px solid var(--border-glass)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <div style={{
                width: '34px',
                height: '34px',
                borderRadius: '10px',
                background: 'var(--gradient-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff'
              }}>
                <Sparkles size={18} />
              </div>
              <div>
                <div style={{ fontWeight: 800, color: '#fff', fontSize: '1rem', lineHeight: '1.2' }}>AFSAH AI Navigator</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--accent-cyan)' }}>Always online • Expert Guide</div>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              style={{
                background: 'rgba(255,255,255,0.1)',
                border: 'none',
                color: '#fff',
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <X size={16} />
            </button>
          </div>

          {/* Messages Body */}
          <div style={{
            flex: 1,
            padding: '1.2rem',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}>
            {messages.map((msg, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start'
                }}
              >
                <div style={{
                  maxWidth: '85%',
                  padding: '0.8rem 1rem',
                  borderRadius: msg.sender === 'user' ? '16px 16px 2px 16px' : '16px 16px 16px 2px',
                  background: msg.sender === 'user' ? 'var(--gradient-primary)' : 'rgba(255, 255, 255, 0.05)',
                  border: msg.sender === 'user' ? 'none' : '1px solid var(--border-glass)',
                  color: '#fff',
                  fontSize: '0.88rem',
                  lineHeight: '1.5'
                }}>
                  {msg.text}
                </div>

                {/* Optional Recommendation Action Button */}
                {msg.recommendation && (
                  <button
                    onClick={msg.recommendation.action}
                    style={{
                      marginTop: '0.5rem',
                      padding: '0.4rem 0.9rem',
                      borderRadius: 'var(--radius-full)',
                      background: 'rgba(6, 182, 212, 0.15)',
                      border: '1px solid var(--accent-cyan)',
                      color: 'var(--accent-cyan)',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem'
                    }}
                  >
                    <span>{msg.recommendation.label}</span>
                    <ArrowRight size={12} />
                  </button>
                )}

                {/* Suggestion Chips */}
                {msg.suggestions && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginTop: '0.8rem', width: '100%' }}>
                    {msg.suggestions.map((sug, i) => (
                      <button
                        key={i}
                        onClick={() => handleSend(sug)}
                        style={{
                          textAlign: 'left',
                          padding: '0.5rem 0.8rem',
                          borderRadius: 'var(--radius-md)',
                          background: 'rgba(255, 255, 255, 0.03)',
                          border: '1px solid var(--border-glass)',
                          color: 'var(--text-muted)',
                          fontSize: '0.8rem',
                          cursor: 'pointer',
                          transition: 'all 0.2s'
                        }}
                      >
                        💡 {sug}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Footer */}
          <form
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            style={{
              padding: '0.8rem',
              background: 'rgba(5, 6, 10, 0.8)',
              borderTop: '1px solid var(--border-glass)',
              display: 'flex',
              gap: '0.5rem'
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question or request guidance..."
              style={{
                flex: 1,
                padding: '0.6rem 0.9rem',
                borderRadius: 'var(--radius-md)',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid var(--border-glass)',
                color: '#fff',
                fontSize: '0.85rem',
                outline: 'none'
              }}
            />
            <button
              type="submit"
              style={{
                width: '36px',
                height: '36px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--gradient-primary)',
                border: 'none',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <Send size={16} />
            </button>
          </form>

        </div>
      )}
    </>
  );
}
