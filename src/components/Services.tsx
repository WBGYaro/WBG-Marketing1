import { Search, Target, Facebook, ArrowRight, Banknote, Settings } from 'lucide-react';

const services = [
  {
    icon: Search,
    title: 'SEO & Google Ranking',
    description: 'Vi optimerer din hjemmeside og Google Business Profile så du rangerer i top 3 på både Google-søgning og Google Maps - der hvor dine kunder finder dig.',
    features: ['Lokal SEO', 'Google Maps optimering', 'On-page optimering', 'Google Business Profile'],
    pricing: 'one-time',
  },
  {
    icon: Target,
    title: 'Google Ads',
    description: 'Målrettet annoncering der bringer ægte kunder direkte til din virksomhed - med fokus på at tjene dig flere penge, ikke bare klik.',
    features: ['Søgeannoncering', 'Display kampagner', 'Remarketing', 'Konverteringssporing'],
    pricing: 'flexible',
  },
  {
    icon: Facebook,
    title: 'Facebook & Meta Ads',
    description: 'Nå dine ideelle kunder på Facebook og Instagram med annoncer der skaber opmærksomhed, engagement og konverteringer.',
    features: ['Facebook annoncering', 'Instagram annoncering', 'Retargeting', 'Lookalike audiences'],
    pricing: 'flexible',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-32 relative overflow-hidden" aria-labelledby="services-heading">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[150px] -translate-y-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-20">
          <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wider">Vores Services</span>
          <h2 id="services-heading" className="text-3xl lg:text-5xl font-bold text-white mt-4 mb-6">
            De 3 ting vi kan hjælpe dig med
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Vælg den løsning der passer bedst, eller book en gratis vejledning - uden forpligtelser, uden irriterende salgstricks. Vi vil ikke spilde din tid.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group card-gradient rounded-2xl p-6 lg:p-8 transition-all duration-500 hover:-translate-y-2 flex flex-col"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center mb-6 group-hover:glow-effect-subtle transition-all duration-300">
                <service.icon className="w-7 h-7 text-cyan-400" />
              </div>

              <h3 className="text-xl lg:text-2xl font-bold text-white mb-4">
                {service.title}
              </h3>

              <p className="text-gray-400 mb-6">
                {service.description}
              </p>

              <ul className="space-y-2 mb-6">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-gray-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-auto">
                {service.pricing === 'one-time' ? (
                  <div className="flex items-center gap-2 mb-4 px-3 py-2 rounded-lg bg-green-500/10 border border-green-500/20">
                    <Banknote className="w-4 h-4 text-green-400" />
                    <span className="text-sm text-green-400 font-medium">Engangsbetaling</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 mb-4 px-3 py-2 rounded-lg bg-blue-500/10 border border-blue-500/20">
                    <Settings className="w-4 h-4 text-blue-400" />
                    <span className="text-sm text-blue-400 font-medium">Du styrer budgettet</span>
                  </div>
                )}

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-cyan-400 font-medium group-hover:gap-3 transition-all"
                >
                  Kontakt
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
