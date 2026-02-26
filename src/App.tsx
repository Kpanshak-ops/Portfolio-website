import { useEffect, useState } from 'react';
import { Menu, X, Github, Linkedin, Mail, ExternalLink, ChevronDown, Send } from 'lucide-react';
import { supabase } from './lib/supabase';
import Header from './components/Header';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 overflow-hidden">
      <Header mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
      <Hero />
      <Projects />
      <Skills />
      <Contact />

      <footer className="section-container border-t border-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-center py-8">
            <p className="text-slate-400 text-sm">© 2026 Panshak Pyarrap. All rights reserved.</p>
            <div className="flex gap-4 mt-4 sm:mt-0">
              <a href="https://github.com/Kpanshak-ops" target="_blank" rel="noopener noreferrer"
                 className="text-slate-400 hover:text-cyan-400 transition-colors">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/in/panshak-pyarrap-816195177/" target="_blank" rel="noopener noreferrer"
                 className="text-slate-400 hover:text-cyan-400 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="mailto:Kpanshakpyarrap@gmail.com"
                 className="text-slate-400 hover:text-cyan-400 transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
