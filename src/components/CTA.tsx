import { ArrowRight, Rocket } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-20 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-600/10 via-blue-600/10 to-cyan-600/10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/20 rounded-full blur-[200px]" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 mb-8 glow-effect pulse-glow">
          <Rocket className="w-10 h-10 text-white" />
        </div>

        <h2 className="text-3xl lg:text-5xl xl:text-6xl font-bold text-white mb-6">
          <span className="gradient-text">Klar til flere kunder?</span>
        </h2>

        <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
          Book en gratis 15 min opkald og vi fortæller dig præcist, hvad vi kan gøre for dig.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#contact" className="btn-primary inline-flex items-center justify-center gap-2 text-lg">
            Start nu - det er gratis
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>

        <p className="mt-6 text-gray-500 text-sm">
          Ingen forpligtelser. Ingen skjulte gebyrer. Bare resultater.
        </p>
      </div>
    </section>
  );
}
