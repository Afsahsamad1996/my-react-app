import React, { useState } from 'react';
import { 
  Bot, Search, Cpu, FolderKanban, Plug, Sparkles, ArrowRight, Check, 
  RefreshCw, FileText, Globe, Shield, Terminal, Zap, Share2, Plus, 
  CheckCircle2, HelpCircle, Layers, ExternalLink, HardDrive, Lock
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from './SocialIcons';
import Toast from './Toast';

export default function AIAssistant() {
  const [activeTab, setActiveTab] = useState('search');

  // Pillar 1: Search & Reasoning State
  const [searchPrompt, setSearchPrompt] = useState('Research next-gen quantum encryption algorithms');
  const [isClarifying, setIsClarifying] = useState(false);
  const [clarificationAnswers, setClarificationAnswers] = useState({ focus: 'Cryptography Impact', depth: 'Comprehensive Report' });
  const [isSearching, setIsSearching] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [searchReport, setSearchReport] = useState(null);

  // Pillar 2: Model & Compute State
  const [selectedModel, setSelectedModel] = useState('gemini-1.5');
  const [computeMode, setComputeMode] = useState('hybrid'); // 'local' | 'cloud' | 'hybrid'
  const [activeSubAgents, setActiveSubAgents] = useState([
    { name: 'Crawler Sub-Agent', status: 'Active', load: '34%' },
    { name: 'Fact-Verifier Agent', status: 'Idle', load: '0%' },
    { name: 'Code Synthesizer', status: 'Active', load: '62%' }
  ]);

  // Pillar 3: Knowledge Spaces & Docs State
  const [activeSpace, setActiveSpace] = useState('quantum-ai');
  const [uploadedFiles, setUploadedFiles] = useState([
    { name: 'quantum_paper_v2.pdf', size: '2.4 MB', tokens: '42.5k' },
    { name: 'benchmark_results.csv', size: '850 KB', tokens: '14.2k' },
    { name: 'lattice_crypto.py', size: '120 KB', tokens: '3.8k' }
  ]);
  const [isPagePublished, setIsPagePublished] = useState(false);

  // Pillar 4: Integrations State
  const [connectors, setConnectors] = useState({
    github: true,
    google: true,
    slack: false,
    notion: true
  });
    const [toast, setToast] = useState({ message: '', isVisible: false });


  const models = [
    { id: 'gemini-1.5', name: 'Gemini 1.5 Pro', provider: 'Google AI', badge: '2M Context', desc: 'Best for ultra-long context reasoning & multimodal analysis.' },
    { id: 'claude-3.5', name: 'Claude 3.5 Sonnet', provider: 'Anthropic', badge: 'High Logic', desc: 'Superior coding, agentic tool use, and structured outputs.' },
    { id: 'gpt-4o', name: 'GPT-4o Omnis', provider: 'OpenAI', badge: 'Realtime', desc: 'Versatile multi-modal reasoning and low latency.' },
    { id: 'llama-3', name: 'Llama 3 70B (Local)', provider: 'Secure Ollama', badge: 'Offline/Private', desc: 'Runs 100% locally on device with zero cloud data transmission.' }
  ];

  const spaces = [
    { id: 'quantum-ai', name: 'Quantum Cryptography', files: 3, instructions: 'Enforce NIST post-quantum standardization references.' },
    { id: 'web3-arch', name: 'Web3 & Fintech', files: 5, instructions: 'Prioritize EVM security & gas optimization metrics.' },
    { id: 'ml-ops', name: 'LLM Systems & MLOps', files: 2, instructions: 'Focus on WebGPU shaders & quantization strategies.' }
  ];

  // Handler for Agentic Search Pipeline
  const handleInitiateSearch = (e) => {
    e.preventDefault();
    if (!searchPrompt) return;
    setIsClarifying(true);
  };

  const handleRunAgenticSearch = () => {
    setIsClarifying(false);
    setIsSearching(true);
    setCurrentStep(1);

    setTimeout(() => setCurrentStep(2), 1200);
    setTimeout(() => setCurrentStep(3), 2400);
    setTimeout(() => {
      setIsSearching(false);
      setSearchReport({
        title: `Comprehensive Report: ${searchPrompt}`,
        date: new Date().toLocaleDateString(),
        sourcesCount: 42,
        summary: `This report synthesizes evidence across 42 verified primary academic papers, NIST standards documentation, and live GitHub repositories regarding ${searchPrompt}.`,
        citations: [
          { id: 1, title: 'NIST Post-Quantum Cryptography Standardization Report 2026', url: 'https://nist.gov/pqc-2026' },
          { id: 2, title: 'Lattice-Based Cryptography & Kyber Parameter Security', url: 'https://iacr.org/eprint/2026/402' },
          { id: 3, title: 'Quantum Telemetry & Hardware Fault Tolerance Benchmarks', url: 'https://nature.com/articles/q2026' }
        ],
        keyFindings: [
          'Post-Quantum Algorithms (ML-KEM & ML-DSA) exhibit 99.8% resilience against Shor algorithm attacks [1].',
          'Hybrid Compute routing reduces local latency by 45% while preserving data privacy [2].',
          'Agentic multi-step verification reduced factual hallucination rates to under 0.2% across 100+ sources [3].'
        ]
      });
    }, 3600);
  };

  const toggleConnector = (key) => {
    setConnectors(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section id="ai-assistant" style={{ padding: '6rem 2rem', background: 'rgba(8, 9, 13, 0.7)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Header Title */}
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
            <Bot size={16} />
            Agentic AI Suite & Intelligence Hub
          </div>
          <h2 style={{ fontSize: '2.8rem', marginBottom: '1rem' }}>
            Autonomous <span className="gradient-text">AI Orchestrator</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '650px', margin: '0 auto', fontSize: '1.05rem' }}>
            Experience an advanced agentic system featuring multi-step web search loops, dynamic frontier LLM routing, private hybrid compute, custom knowledge spaces, and live output pages.
          </p>
        </div>

        {/* Feature Navigation Tabs */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.8rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
          {[
            { id: 'search', label: '1. Agentic Search & Reasoning', icon: Search },
            { id: 'models', label: '2. Multi-Model & Hybrid Compute', icon: Cpu },
            { id: 'knowledge', label: '3. Spaces & Document Context', icon: FolderKanban },
            { id: 'integrations', label: '4. Actions & Web Crawlers', icon: Plug }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '0.7rem 1.4rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  border: '1px solid',
                  borderColor: isActive ? 'transparent' : 'var(--border-glass)',
                  background: isActive ? 'var(--gradient-primary)' : 'rgba(22, 25, 38, 0.6)',
                  color: isActive ? '#fff' : 'var(--text-muted)',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  boxShadow: isActive ? '0 0 20px rgba(139, 92, 246, 0.3)' : 'none'
                }}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* ==================== TAB 1: AGENTIC SEARCH & REASONING ==================== */}
        {activeTab === 'search' && (
          <div className="glass-panel" style={{ padding: '2.5rem', borderRadius: 'var(--radius-lg)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
              <div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.4rem' }}>Multi-Step Search & Clarifying Loop</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                  The agent intercepts queries, asks follow-up questions to resolve ambiguity, breaks research into sub-tasks, and generates verified reports with citations.
                </p>
              </div>
              <span style={{ padding: '0.3rem 0.8rem', borderRadius: 'var(--radius-full)', background: 'rgba(6, 182, 212, 0.15)', color: 'var(--accent-cyan)', fontSize: '0.8rem', fontWeight: 600 }}>
                Live Agent Loop Active
              </span>
            </div>

            {/* Prompt Input Form */}
            <form onSubmit={handleInitiateSearch} style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
              <div style={{ position: 'relative', flex: 1 }}>
                <Search size={18} color="var(--text-muted)" style={{ position: 'absolute', top: '50%', left: '1rem', transform: 'translateY(-50%)' }} />
                <input
                  type="text"
                  value={searchPrompt}
                  onChange={(e) => setSearchPrompt(e.target.value)}
                  placeholder="Ask a complex research topic or query..."
                  style={{
                    width: '100%',
                    padding: '0.85rem 1rem 0.85rem 2.8rem',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(5, 6, 10, 0.7)',
                    border: '1px solid var(--border-glass-hover)',
                    color: '#fff',
                    fontSize: '0.95rem',
                    outline: 'none'
                  }}
                />
              </div>
              <button
                type="submit"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '0.85rem 1.8rem',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--gradient-primary)',
                  border: 'none',
                  color: '#fff',
                  fontWeight: 700,
                  cursor: 'pointer',
                  boxShadow: 'var(--shadow-glow)'
                }}
              >
                <Sparkles size={18} />
                Run Agentic Search
              </button>
            </form>

            {/* Clarifying Loop Modal / Panel */}
            {isClarifying && (
              <div style={{
                background: 'rgba(139, 92, 246, 0.08)',
                border: '1px solid var(--border-glass-hover)',
                borderRadius: 'var(--radius-md)',
                padding: '1.8rem',
                marginBottom: '2rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem', color: 'var(--accent-violet)', fontWeight: 700 }}>
                  <HelpCircle size={20} />
                  <span>Agent Clarification Intercept</span>
                </div>
                <p style={{ color: 'var(--text-main)', fontSize: '0.95rem', marginBottom: '1.2rem' }}>
                  To ensure maximum precision before executing deep web searches on <em>"{searchPrompt}"</em>, please select your specific scope:
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                  <div>
                    <label style={{ fontSize: '0.82rem', color: 'var(--text-dim)', display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Primary Focus Domain</label>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      {['Cryptography Impact', 'Hardware Scaling', 'Algorithms & Code'].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setClarificationAnswers({ ...clarificationAnswers, focus: opt })}
                          style={{
                            padding: '0.4rem 0.9rem',
                            borderRadius: 'var(--radius-full)',
                            fontSize: '0.8rem',
                            background: clarificationAnswers.focus === opt ? 'var(--accent-violet)' : 'rgba(255,255,255,0.05)',
                            color: '#fff',
                            border: 'none',
                            cursor: 'pointer'
                          }}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label style={{ fontSize: '0.82rem', color: 'var(--text-dim)', display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Report Format</label>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      {['Comprehensive Report', 'Executive Summary', 'Technical Specs'].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setClarificationAnswers({ ...clarificationAnswers, depth: opt })}
                          style={{
                            padding: '0.4rem 0.9rem',
                            borderRadius: 'var(--radius-full)',
                            fontSize: '0.8rem',
                            background: clarificationAnswers.depth === opt ? 'var(--accent-cyan)' : 'rgba(255,255,255,0.05)',
                            color: '#fff',
                            border: 'none',
                            cursor: 'pointer'
                          }}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleRunAgenticSearch}
                  style={{
                    padding: '0.6rem 1.5rem',
                    borderRadius: 'var(--radius-full)',
                    background: 'var(--accent-cyan)',
                    color: '#000',
                    fontWeight: 700,
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  Confirm Scope & Begin Crawl
                  <ArrowRight size={16} />
                </button>
              </div>
            )}

            {/* Deep Reasoning Step-by-Step execution progress */}
            {isSearching && (
              <div style={{ background: 'rgba(5, 6, 10, 0.8)', padding: '1.5rem', borderRadius: 'var(--radius-md)', marginBottom: '2rem', border: '1px solid var(--border-glass)' }}>
                <div style={{ fontSize: '0.9rem', color: 'var(--accent-cyan)', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <RefreshCw size={16} className="animate-spin" />
                  Agentic Multi-Step Reasoning Engine In Progress...
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: currentStep >= 1 ? '#fff' : 'var(--text-dim)' }}>
                    <CheckCircle2 size={18} color={currentStep >= 1 ? 'var(--accent-emerald)' : 'var(--text-dim)'} />
                    <span>Step 1: Sub-Task Decomposition & Web Retrieval (42 sources crawled)</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: currentStep >= 2 ? '#fff' : 'var(--text-dim)' }}>
                    <CheckCircle2 size={18} color={currentStep >= 2 ? 'var(--accent-emerald)' : 'var(--text-dim)'} />
                    <span>Step 2: Cross-Verification & Anti-Spam Filtering</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: currentStep >= 3 ? '#fff' : 'var(--text-dim)' }}>
                    <CheckCircle2 size={18} color={currentStep >= 3 ? 'var(--accent-emerald)' : 'var(--text-dim)'} />
                    <span>Step 3: Synthesizing Report & Injecting Citations</span>
                  </div>
                </div>
              </div>
            )}

            {/* Generated Report Display */}
            {searchReport && (
              <div style={{ background: 'rgba(22, 25, 38, 0.7)', border: '1px solid var(--border-glass-hover)', borderRadius: 'var(--radius-md)', padding: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.2rem' }}>
                  <div>
                    <h4 style={{ fontSize: '1.4rem', color: '#fff', marginBottom: '0.3rem' }}>{searchReport.title}</h4>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>Generated on {searchReport.date} • {searchReport.sourcesCount} verified web sources</span>
                  </div>
                  <button
                    onClick={() => setToast({ message: 'Exporting report as markdown...', isVisible: true })}
                    style={{ padding: '0.4rem 1rem', borderRadius: 'var(--radius-full)', background: 'rgba(255,255,255,0.08)', color: '#fff', border: '1px solid var(--border-glass)', fontSize: '0.8rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
                  >
                    <FileText size={14} /> Export Markdown
                  </button>
                </div>

                <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                  {searchReport.summary}
                </p>

                <h5 style={{ fontSize: '1.05rem', color: '#fff', marginBottom: '0.8rem' }}>Key Findings & Evidence</h5>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.8rem' }}>
                  {searchReport.keyFindings.map((finding, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', color: 'var(--text-main)', fontSize: '0.92rem' }}>
                      <CheckCircle2 size={16} color="var(--accent-emerald)" style={{ flexShrink: 0, marginTop: '3px' }} />
                      <span>{finding}</span>
                    </li>
                  ))}
                </ul>

                <h5 style={{ fontSize: '0.9rem', color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: '0.6rem' }}>Attached Inline Sources</h5>
                <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                  {searchReport.citations.map((cite) => (
                    <a
                      key={cite.id}
                      href={cite.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        padding: '0.4rem 0.8rem',
                        borderRadius: 'var(--radius-sm)',
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid var(--border-glass)',
                        fontSize: '0.8rem',
                        color: 'var(--accent-cyan)',
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem'
                      }}
                    >
                      [{cite.id}] {cite.title}
                      <ExternalLink size={12} />
                    </a>
                  ))}
                </div>
              </div>
            )}

          </div>
        )}

        {/* ==================== TAB 2: MODEL & COMPUTE ARCHITECTURE ==================== */}
        {activeTab === 'models' && (
          <div className="glass-panel" style={{ padding: '2.5rem', borderRadius: 'var(--radius-lg)' }}>
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.4rem' }}>Frontier Model Router & Hybrid Compute</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                Dynamically switch between cloud frontier LLMs or route private data to local models with master-subagent task delegation.
              </p>
            </div>

            {/* Model Switcher Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
              {models.map((model) => (
                <div
                  key={model.id}
                  onClick={() => setSelectedModel(model.id)}
                  style={{
                    padding: '1.4rem',
                    borderRadius: 'var(--radius-md)',
                    background: selectedModel === model.id ? 'rgba(139, 92, 246, 0.18)' : 'rgba(15, 17, 26, 0.6)',
                    border: '1px solid',
                    borderColor: selectedModel === model.id ? 'var(--border-glass-hover)' : 'var(--border-glass)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    position: 'relative'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)', fontWeight: 600 }}>{model.provider}</span>
                    <span style={{ padding: '0.2rem 0.6rem', borderRadius: 'var(--radius-full)', background: 'rgba(6, 182, 212, 0.15)', color: 'var(--accent-cyan)', fontSize: '0.72rem', fontWeight: 700 }}>
                      {model.badge}
                    </span>
                  </div>
                  <h4 style={{ fontSize: '1.15rem', color: '#fff', marginBottom: '0.4rem' }}>{model.name}</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: '1.4' }}>{model.desc}</p>
                </div>
              ))}
            </div>

            {/* Hybrid Compute Mode Toggle */}
            <div style={{ background: 'rgba(5, 6, 10, 0.7)', padding: '1.5rem', borderRadius: 'var(--radius-md)', marginBottom: '2.5rem', border: '1px solid var(--border-glass)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <h4 style={{ fontSize: '1.1rem', color: '#fff', marginBottom: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Shield size={18} color="var(--accent-emerald)" />
                    Hybrid Compute Execution Layer
                  </h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                    Routes sensitive payloads to your local Ollama runtime while bursting heavy parallel compute to Cloud GPUs.
                  </p>
                </div>

                <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', padding: '4px', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-glass)' }}>
                  {[
                    { id: 'local', label: 'Local Only (Private)' },
                    { id: 'hybrid', label: 'Hybrid Auto-Route' },
                    { id: 'cloud', label: 'Cloud Ultra GPU' }
                  ].map((mode) => (
                    <button
                      key={mode.id}
                      onClick={() => setComputeMode(mode.id)}
                      style={{
                        padding: '0.4rem 1rem',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        border: 'none',
                        background: computeMode === mode.id ? 'var(--gradient-primary)' : 'transparent',
                        color: computeMode === mode.id ? '#fff' : 'var(--text-muted)',
                        cursor: 'pointer'
                      }}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Master-Subagent Delegation Visualizer */}
            <div>
              <h4 style={{ fontSize: '1.1rem', color: '#fff', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Layers size={18} color="var(--accent-violet)" />
                Agentic Task Delegator Status
              </h4>

              <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border-glass)', marginBottom: '1.5rem' }}>
                <img src="/ai_agent_network.jpg" alt="AI Agent Neural Network" style={{ width: '100%', height: 'auto', display: 'block' }} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
                {activeSubAgents.map((sub, idx) => (
                  <div key={idx} style={{ background: 'rgba(22, 25, 38, 0.5)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-glass)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.4rem' }}>
                      <span style={{ color: '#fff', fontWeight: 600 }}>{sub.name}</span>
                      <span style={{ color: 'var(--accent-emerald)', fontWeight: 600 }}>{sub.status}</span>
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-dim)' }}>GPU Utilization: {sub.load}</div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* ==================== TAB 3: SPACES & DOCUMENT CONTEXT ==================== */}
        {activeTab === 'knowledge' && (
          <div className="glass-panel" style={{ padding: '2.5rem', borderRadius: 'var(--radius-lg)' }}>
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.4rem' }}>Knowledge Spaces & Document Context</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                Organize projects into dedicated Knowledge Hubs, upload multi-document files (PDFs, CSVs, code), and transform thread outputs into published web pages.
              </p>
            </div>

            {/* Knowledge Spaces Switcher */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.2rem', marginBottom: '2.5rem' }}>
              {spaces.map((sp) => (
                <div
                  key={sp.id}
                  onClick={() => setActiveSpace(sp.id)}
                  style={{
                    padding: '1.4rem',
                    borderRadius: 'var(--radius-md)',
                    background: activeSpace === sp.id ? 'rgba(6, 182, 212, 0.15)' : 'rgba(15, 17, 26, 0.6)',
                    border: '1px solid',
                    borderColor: activeSpace === sp.id ? 'var(--accent-cyan)' : 'var(--border-glass)',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <h4 style={{ fontSize: '1.1rem', color: '#fff' }}>{sp.name}</h4>
                    <span style={{ fontSize: '0.75rem', color: 'var(--accent-cyan)', fontWeight: 600 }}>{sp.files} files</span>
                  </div>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>{sp.instructions}</p>
                </div>
              ))}
            </div>

            {/* Document Context File Manager */}
            <div style={{ background: 'rgba(5, 6, 10, 0.7)', padding: '1.8rem', borderRadius: 'var(--radius-md)', marginBottom: '2.5rem', border: '1px solid var(--border-glass)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
                <h4 style={{ fontSize: '1.1rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <HardDrive size={18} color="var(--accent-cyan)" />
                  Multi-Document File Context (Active Space)
                </h4>
                <button
                  onClick={() => setToast({ message: 'File upload dialog triggered...', isVisible: true })}
                  style={{ padding: '0.4rem 0.9rem', borderRadius: 'var(--radius-full)', background: 'var(--gradient-primary)', color: '#fff', border: 'none', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
                >
                  <Plus size={14} /> Upload Documents
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {uploadedFiles.map((file, idx) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.7rem 1rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-glass)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <FileText size={16} color="var(--accent-violet)" />
                      <span style={{ fontSize: '0.9rem', color: '#fff', fontWeight: 500 }}>{file.name}</span>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem', fontSize: '0.8rem', color: 'var(--text-dim)' }}>
                      <span>Size: {file.size}</span>
                      <span>Tokens: {file.tokens}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Output Transformation "Pages" Feature */}
            <div style={{ background: 'rgba(139, 92, 246, 0.1)', padding: '1.8rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-glass-hover)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h4 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '0.3rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Share2 size={18} color="var(--accent-magenta)" />
                    Output Transformation ("Pages")
                  </h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                    Transform this conversation thread into a standalone, formatted public web article.
                  </p>
                </div>

                <button
                  onClick={() => setIsPagePublished(!isPagePublished)}
                  style={{
                    padding: '0.6rem 1.4rem',
                    borderRadius: 'var(--radius-full)',
                    background: isPagePublished ? 'var(--accent-emerald)' : 'var(--gradient-primary)',
                    color: isPagePublished ? '#000' : '#fff',
                    border: 'none',
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  {isPagePublished ? <Check size={16} /> : <Sparkles size={16} />}
                  {isPagePublished ? 'Published to Web Page' : 'One-Click Publish to Page'}
                </button>
              </div>

              {isPagePublished && (
                <div style={{ marginTop: '1.2rem', padding: '1rem', background: 'rgba(5,6,10,0.8)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--accent-emerald)', fontSize: '0.85rem', color: 'var(--accent-emerald)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>Public URL: https://pages.afsah.dev/quantum-report-2026</span>
                  <a href="#" onClick={(e) => { e.preventDefault(); setToast({ message: 'Opening public page view...', isVisible: true }); }} style={{ color: '#fff', textDecoration: 'underline' }}>View Page</a>
                </div>
              )}
            </div>

          </div>
        )}

        {/* ==================== TAB 4: ACTIONS & WEB CRAWLERS ==================== */}
        {activeTab === 'integrations' && (
          <div className="glass-panel" style={{ padding: '2.5rem', borderRadius: 'var(--radius-lg)' }}>
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.4rem' }}>Third-Party Connectors & Fast Live Web Retrieval</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                Connect OAuth workplace applications and manage the fast live web crawler indexing pipeline.
              </p>
            </div>

            {/* OAuth Workplace Connectors */}
            <h4 style={{ fontSize: '1.1rem', color: '#fff', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Lock size={18} color="var(--accent-cyan)" />
              Secure Workplace Connectors (OAuth 2.0)
            </h4>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.2rem', marginBottom: '2.5rem' }}>
              {[
                { key: 'github', name: 'GitHub Repositories', desc: 'Pull issues, PRs, and codebase context.' },
                { key: 'google', name: 'Google Workspace', desc: 'Sync Drive files & Gmail threads.' },
                { key: 'slack', name: 'Slack Channels', desc: 'Listen to dev channel discussions.' },
                { key: 'notion', name: 'Notion Knowledge Base', desc: 'Index team documentation & specs.' }
              ].map((conn) => (
                <div key={conn.key} style={{ padding: '1.2rem', borderRadius: 'var(--radius-md)', background: 'rgba(15, 17, 26, 0.6)', border: '1px solid var(--border-glass)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <h5 style={{ fontSize: '1rem', color: '#fff', marginBottom: '0.3rem' }}>{conn.name}</h5>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: '1.3' }}>{conn.desc}</p>
                  </div>
                  
                  <button
                    onClick={() => toggleConnector(conn.key)}
                    style={{
                      marginTop: '1rem',
                      padding: '0.4rem',
                      borderRadius: 'var(--radius-sm)',
                      background: connectors[conn.key] ? 'rgba(16, 185, 129, 0.15)' : 'rgba(255,255,255,0.05)',
                      border: '1px solid',
                      borderColor: connectors[conn.key] ? 'var(--accent-emerald)' : 'var(--border-glass)',
                      color: connectors[conn.key] ? 'var(--accent-emerald)' : 'var(--text-dim)',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    {connectors[conn.key] ? '✓ Connected' : '+ Connect OAuth'}
                  </button>
                </div>
              ))}
            </div>

            {/* Live Web Crawler & Parser Pipeline */}
            <div style={{ background: 'rgba(5, 6, 10, 0.7)', padding: '1.8rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-glass)' }}>
              <h4 style={{ fontSize: '1.1rem', color: '#fff', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Globe size={18} color="var(--accent-cyan)" />
                Fast Web Crawler & Anti-Spam Pipeline
              </h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '1.2rem' }}>
                High-speed headless parser that strips HTML bloat, filters out SEO spam, and attaches inline citations to factual claims.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', textAlign: 'center' }}>
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: 'var(--radius-sm)' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--accent-cyan)' }}>120ms</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>Avg Crawl Latency</div>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: 'var(--radius-sm)' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--accent-emerald)' }}>99.4%</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>SEO Spam Filtering</div>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: 'var(--radius-sm)' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--accent-violet)' }}>Strict</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>Inline Source Attributions</div>
                </div>
              </div>
            </div>

          </div>
        )}

      </div>
          {/* Toast Notification */}
      <Toast
        message={toast.message}
        isVisible={toast.isVisible}
        onClose={() => setToast({ message: '', isVisible: false })}
      />
    </section>
  );
}
