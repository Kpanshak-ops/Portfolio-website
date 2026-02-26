import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { Send, Mail, MapPin, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const { error: dbError } = await supabase
      .from('messages')
      .insert([formData]);

    if (dbError) {
      setError('Failed to send message. Please try again.');
      setLoading(false);
    } else {
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section-container">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Get In Touch</h2>
          <p className="text-slate-400 text-lg">Have a project or opportunity? Let's connect.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <div className="space-y-8">
              <div className="flex gap-4">
                <Mail className="text-cyan-400 flex-shrink-0" size={24} />
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Email</h3>
                  <a href="mailto:Kpanshakpyarrap@gmail.com" className="text-slate-400 hover:text-cyan-400 transition-colors">
                    Kpanshakpyarrap@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <MapPin className="text-cyan-400 flex-shrink-0" size={24} />
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Location</h3>
                  <p className="text-slate-400">Abuja, Nigeria</p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Connect With Me</h3>
                <div className="space-y-3">
                  <a href="https://github.com/Kpanshak-ops" target="_blank" rel="noopener noreferrer"
                     className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors">
                    <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
                    GitHub
                  </a>
                  <a href="https://www.linkedin.com/in/panshak-pyarrap-816195177/" target="_blank" rel="noopener noreferrer"
                     className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors">
                    <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
                placeholder="Your name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                placeholder="Tell me about your project..."
              ></textarea>
            </div>

            {error && <p className="text-red-400 text-sm">{error}</p>}

            {submitted ? (
              <div className="flex items-center gap-2 text-green-400 font-medium">
                <CheckCircle size={20} />
                Message sent successfully!
              </div>
            ) : (
              <button
                type="submit"
                disabled={loading}
                className="w-full px-6 py-3 bg-cyan-500 text-slate-950 font-semibold rounded-lg hover:bg-cyan-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 glow-effect"
              >
                <Send size={20} />
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
