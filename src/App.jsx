import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AIAssistant from './components/AIAssistant';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Playground from './components/Playground';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIChatbotWidget from './components/AIChatbotWidget';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      {/* Animated Glowing Ambient Mesh Background */}
      <div className="ambient-bg" />
      <div className="ambient-grid" />

      {/* Sticky Header Navbar */}
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* Page Sections */}
      <main>
        <Hero setActiveSection={setActiveSection} />
        <AIAssistant />
        <Projects />
        <Skills />
        <Playground />
        <Contact />
      </main>

      {/* Footer */}
      <Footer setActiveSection={setActiveSection} />

      {/* Floating AI Navigator Chatbot */}
      <AIChatbotWidget />
    </div>
  );
}
