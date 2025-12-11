import { ArrowRight, CheckCircle2, Search, Globe, ExternalLink } from 'lucide-react';

export default function Hero() {
  const benefits = [
    'Ingen binding - afslut når som helst',
    'Dokumenterede resultater',
    'Fuld gennemsigtighed',
  ];

  const searchResults = [
    {
      position: 1,
      title: 'Din Virksomhed - Professionel Service i Dit Område',
      url: 'dinvirksomhed.dk',
      description: 'Oplev den bedste service i byen. 5-stjernet vurdering. Kontakt os i dag for et gratis tilbud.',
      isYou: true,
    },
    {
      position: 2,
      title: 'Konkurrent A - Lokal Serviceudbyder',
      url: 'konkurrent-a.dk',
      description: 'Vi tilbyder også services i dit område. Ring og hør mere.',
      isYou: false,
    },
    {
      position: 3,
      title: 'Konkurrent B - Etableret Siden 2010',
      url: 'konkurrent-b.dk',
      description: 'Erfaren udbyder med mange års erfaring i branchen.',
      isYou: false,
    },
  ];

  return (
    <section className="relative min-h-screen flex items-center pt-20 lg:pt-0 bg-grid-pattern overflow-hidden" aria-label="WBG Marketing - Top 3 på Google inden 90 dage">
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 via-transparent to-transparent" />

      <div className="absolute top-1/4 -left-32 w-64 h-64 bg-cyan-500/20 rounded-full blur-[100px] floating" />
      <div className="absolute bottom-1/4 -right-32 w-64 h-64 bg-blue-500/20 rounded-full blur-[100px] floating" style={{ animationDelay: '-3s' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0f1629] mb-6 border-glow">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </span>
              <span className="text-sm text-white font-medium">3 pladser ledige</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6">
              <span className="text-white">Top 3 på Google</span>
              <br />
              <span className="gradient-text">inden 90 dage</span>
              <br />
              <span className="text-white">- Garanteret</span>
            </h1>

            <p className="text-lg lg:text-xl text-gray-400 mb-8 max-w-xl mx-auto lg:mx-0">
              Vi hjælper lokale virksomheder i Danmark med at rangere i top 3 på Google og tiltrække flere kunder. Hvis vi ikke leverer inden 90 dage, får du 100% af dine penge refunderet.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <a href="#contact" className="btn-primary inline-flex items-center justify-center gap-2">
                Book et gratis opkald
                <ArrowRight className="w-5 h-5" />
              </a>
              <a href="#how-it-works" className="px-8 py-4 border border-gray-600 text-white font-semibold rounded-lg hover:bg-white/5 transition-all duration-300 text-center">
                Se hvordan det virker
              </a>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-2 text-gray-400">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                  <span className="text-sm">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-2xl blur-xl" />
            <div className="relative card-gradient rounded-2xl overflow-hidden">
              <div className="bg-white rounded-t-xl p-3">
                <div className="flex items-center gap-2 bg-gray-100 rounded-full px-4 py-2">
                  <Search className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600 text-sm">bedste [din branche] i [din by]</span>
                </div>
              </div>

              <div className="bg-white px-4 pb-4">
                <div className="text-xs text-gray-500 mb-4 pt-2">
                  Cirka 1.240.000 resultater (0,42 sekunder)
                </div>

                <div className="space-y-5">
                  {searchResults.map((result) => (
                    <div
                      key={result.position}
                      className="relative"
                    >
                      {result.isYou && (
                        <div className="absolute -left-3 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-500 to-blue-500 rounded-full" />
                      )}
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center">
                          <Globe className="w-3 h-3 text-gray-500" />
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="text-sm text-gray-700">{result.url}</span>
                          <ExternalLink className="w-3 h-3 text-gray-400" />
                        </div>
                        {result.isYou && (
                          <span className="ml-auto px-2 py-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-[10px] font-bold rounded-full">
                            DIG
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg text-blue-800 hover:underline cursor-pointer mb-1">
                        {result.title}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {result.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#0f1629] p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Gennemsnitlig stigning efter 90 dage</span>
                  <span className="text-cyan-400 font-bold">+340% flere kunder</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
