# AfSAH.DEV — Full-Stack & AI Engineer Portfolio

A modern, interactive developer portfolio featuring a simulated multi-agent AI research assistant, 3D project showcases, and a cyber-dark glassmorphism design system.

## 🚀 Live Demo
[Coming Soon](https://your-vercel-url.vercel.app)

## ✨ Features
- **AI Research Suite** — Simulated multi-agent search with sub-task decomposition, cross-verification, and report synthesis
- **Interactive Portfolio** — Filterable projects across AI, 3D/WebGL, and Web3 domains
- **Skills Matrix** — Animated technology stack visualization
- **Code Playground** — Interactive sandbox section
- **Cyber Dark Theme** — Glass morphism with gradient accents (cyan → violet → magenta)

## 🛠 Tech Stack
| Layer | Technology |
|-------|-----------|
| Framework | React 19 |
| Build Tool | Vite 8 |
| Icons | Lucide React |
| Styling | Custom CSS (CSS Custom Properties) |
| Deployment | Vercel |

## 📦 Getting Started
```bash
git clone https://github.com/Afsahsamad1996/my-react-app.git
cd my-react-app
npm install
npm run dev
/* ===== Responsive Breakpoints ===== */
@media (max-width: 1024px) {
  .section-title { font-size: 2rem !important; }
}
@media (max-width: 768px) {
  .section-title { font-size: 1.6rem !important; }
  body { padding: 0 16px; }
}
@media (max-width: 480px) {
  .section-title { font-size: 1.3rem !important; }
}

/* ===== Utility Classes ===== */
.gradient-text {
  background: var(--gradient-primary);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.glass-panel {
  background: var(--bg-glass-card);
  border: 1px solid var(--border-glass);
  border-radius: var(--radius-lg);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

.btn-primary {
  background: var(--gradient-primary);
  border: none;
  border-radius: var(--radius-full);
  padding: 12px 28px;
  color: white;
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: all 0.3s ease;
  box-shadow: var(--shadow-glow);
  text-decoration: none;
}
.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 0 40px rgba(139, 92, 246, 0.4);
}

.btn-secondary {
  background: transparent;
  border: 1px solid var(--border-glass-hover);
  border-radius: var(--radius-full);
  padding: 12px 28px;
  color: var(--text-main);
  font-weight: 500;
  font-size: 0.95rem;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: all 0.3s ease;
  text-decoration: none;
}
.btn-secondary:hover {
  background: var(--bg-glass-card);
  border-color: var(--accent-violet);
}

.tech-pill {
  background: var(--bg-surface-elevated);
  border: 1px solid var(--border-glass);
  border-radius: var(--radius-full);
  padding: 6px 14px;
  font-size: 0.85rem;
  color: var(--text-muted);
  white-space: nowrap;
}

.section-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--bg-glass-card);
  border: 1px solid var(--border-glass);
  border-radius: var(--radius-full);
  padding: 8px 16px;
  font-size: 0.85rem;
  color: var(--accent-cyan);
  font-weight: 500;
}

/* ===== Animations ===== */
@keyframes slideIn {
  from { transform: translateX(100%); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}