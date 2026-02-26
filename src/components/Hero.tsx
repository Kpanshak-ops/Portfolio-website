import { ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>

      <div className="section-container relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
            Panshak Pyarrap
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-cyan-400 mb-6">
            Cybersecurity-Focused IT Engineer
          </h2>

          <p className="text-lg text-slate-300 mb-8 leading-relaxed max-w-2xl mx-auto">
            Building, analyzing, and securing digital systems with a security-first mindset.
            Experienced in SIEM implementation, cloud infrastructure, and full-stack development.
            Passionate about threat detection and strengthening platforms against vulnerabilities.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a
              href="#projects"
              className="px-8 py-3 bg-cyan-500 text-slate-950 font-semibold rounded-lg hover:bg-cyan-400 transition-colors glow-effect"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-8 py-3 border border-cyan-500/50 text-cyan-400 font-semibold rounded-lg hover:bg-cyan-500/10 transition-colors"
            >
              Get In Touch
            </a>
          </div>

          <div className="flex justify-center gap-8 text-slate-400">
            <div className="text-center">
              <p className="text-2xl font-bold text-cyan-400">3+</p>
              <p className="text-sm">Projects Delivered</p>
            </div>
            <div className="text-center border-l border-r border-slate-700 px-8">
              <p className="text-2xl font-bold text-cyan-400">5+</p>
              <p className="text-sm">Tech Stack Areas</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-cyan-400">100%</p>
              <p className="text-sm">Security Focus</p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <a href="#projects" className="text-cyan-400">
          <ChevronDown size={32} />
        </a>
      </div>
    </section>
  );
}
