import { useState } from 'react';
import { Send, Loader2, CheckCircle, Phone, Mail, User, Building2, MessageSquare, Globe } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    website: '',
    problem: '',
    timeline: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const { error } = await supabase.from('contacts').insert([formData]);
      if (error) throw error;

      fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/discord-notification`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify(formData),
      }).catch(console.error);

      setStatus('success');
      setFormData({ name: '', email: '', phone: '', company: '', website: '', problem: '', timeline: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div id="contact" className="py-20 lg:py-32 bg-gradient-to-b from-[#0f1629] to-[#0a0e1a]">
        <div className="max-w-xl mx-auto px-4 text-center">
          <div className="card-gradient rounded-2xl p-8 lg:p-12">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/20 flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-green-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Tak for din henvendelse!</h3>
            <p className="text-gray-400">
              Vi vender tilbage til dig inden for 24 timer med et tidspunkt til et uforpligtende opkald.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section id="contact" className="py-20 lg:py-32 bg-gradient-to-b from-[#0f1629] to-[#0a0e1a] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wider">Book et opkald</span>
          <h2 className="text-3xl lg:text-5xl font-bold text-white mt-4 mb-6">
            Lad os se om vi kan hjælpe dig.
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Udfyld formularen nedenfor, og vi kontakter dig indenfor 24 timer. Ingen gebyr, ingen forpligtelser, ingen irriterende salgstricks. Garanteret.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="card-gradient rounded-2xl p-6 lg:p-10">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Dit navn *
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                    placeholder="John Doe"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Email *
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                    placeholder="john@virksomhed.dk"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Telefon *
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                    placeholder="+45 12 34 56 78"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Virksomheds navn *
                </label>
                <div className="relative">
                  <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                    placeholder="Din virksomhed"
                  />
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Hjemmeside *
                </label>
                <div className="relative">
                  <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    type="text"
                    required
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                    placeholder="Din hjemmeside"
                  />
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Hvad er virksomhedens største problem nu? *
                </label>
                <div className="relative">
                  <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-gray-500" />
                  <textarea
                    rows={3}
                    required
                    value={formData.problem}
                    onChange={(e) => setFormData({ ...formData, problem: e.target.value })}
                    className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all resize-none"
                    placeholder="Beskriv det primære problem..."
                  />
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  Hvornår vil du løse problemet? *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    type="button"
                    required={!formData.timeline}
                    onClick={() => setFormData({ ...formData, timeline: 'i dag' })}
                    className={`py-3 px-4 rounded-lg border transition-all ${
                      formData.timeline === 'i dag'
                        ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-400'
                        : 'bg-white/5 border-white/10 text-gray-300 hover:border-cyan-500/30'
                    }`}
                  >
                    I dag
                  </button>
                  <button
                    type="button"
                    required={!formData.timeline}
                    onClick={() => setFormData({ ...formData, timeline: 'i morgen' })}
                    className={`py-3 px-4 rounded-lg border transition-all ${
                      formData.timeline === 'i morgen'
                        ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-400'
                        : 'bg-white/5 border-white/10 text-gray-300 hover:border-cyan-500/30'
                    }`}
                  >
                    I morgen
                  </button>
                  <button
                    type="button"
                    required={!formData.timeline}
                    onClick={() => setFormData({ ...formData, timeline: 'indenfor et par uger' })}
                    className={`py-3 px-4 rounded-lg border transition-all ${
                      formData.timeline === 'indenfor et par uger'
                        ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-400'
                        : 'bg-white/5 border-white/10 text-gray-300 hover:border-cyan-500/30'
                    }`}
                  >
                    Indenfor et par uger
                  </button>
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Ekstra note
                </label>
                <div className="relative">
                  <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-gray-500" />
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all resize-none"
                    placeholder="Har du flere detaljer du gerne vil nævne inden samtalen, er du velkommen til at skrive dem ind her."
                  />
                </div>
              </div>
            </div>

            {status === 'error' && (
              <p className="mt-4 text-red-400 text-sm">
                Der opstod en fejl. Prøv venligst igen.
              </p>
            )}

            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full mt-6 btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === 'loading' ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Sender...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Book mit opkald
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
