import { Phone, FileSearch, Rocket, BarChart3 } from 'lucide-react';

const steps = [
  {
    icon: Phone,
    step: '01',
    title: 'Gratis samtale',
    description: 'Vi undersøger først om vi kan hjælpe dig og om vi er et godt match. Hvis vi er sikre på at vi kan levere et godt resultat, indgår vi i samarbejde.',
  },
  {
    icon: FileSearch,
    step: '02',
    title: 'Dybdegående Analyse',
    description: 'Vi laver en komplet analyse af din branche, konkurrenter og søgeord for at skabe den perfekte strategi til din virksomhed.',
  },
  {
    icon: Rocket,
    step: '03',
    title: 'Implementering',
    description: 'Vores team går i gang med forbedringerne direkte, hvor vi sørger for at alt teknisk SEO, linkbuilding og andre relevante ting bliver taget hånd om. Alt bliver håndteret af os.',
  },
  {
    icon: BarChart3,
    step: '04',
    title: 'Resultater & Optimering',
    description: 'Du modtager ugentlige rapporter med konkrete resultater. Vi håndterer alt det daglige arbejde og sørger for løbende forbedringer.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 lg:py-32 bg-gradient-to-b from-[#0a0e1a] to-[#0f1629] relative overflow-hidden" aria-labelledby="how-it-works-heading">
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-20">
          <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wider">Processen</span>
          <h2 id="how-it-works-heading" className="text-3xl lg:text-5xl font-bold text-white mt-4 mb-6">
            Sådan virker det
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            En simpel og gennemsigtig proces der tager dig fra usynlig til top 3 på Google.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          <div className="hidden lg:block absolute top-24 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-cyan-500/50 via-blue-500/50 to-cyan-500/50" />

          {steps.map((step, index) => (
            <div key={step.step} className="relative">
              <div className="card-gradient rounded-2xl p-6 lg:p-8 h-full relative z-10">
                <div className="relative mb-6">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center glow-effect">
                    <step.icon className="w-8 h-8 text-white" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-[#0a0e1a] border-2 border-cyan-500 flex items-center justify-center text-xs font-bold text-cyan-400">
                    {step.step}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-3">
                  {step.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>

              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-24 -right-4 w-8 h-8 bg-[#0a0e1a] rounded-full border-2 border-cyan-500/30 z-20" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
