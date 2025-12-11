import { Check, X } from 'lucide-react';

const othersFeatures = [
  'Bindende aftaler som er umulige at komme ud af',
  'Du får måske en update 1 gang om måneden',
  'Har en standard løsning til alle kunder',
  'Kan bruge eksterne folk til diverse opgaver',
];

const usFeatures = [
  'Hvis det ikke virker, refunderer vi dig',
  'Vi arbejder ikke med alle - vi tager kun opgaver hvor vi ved vi kan give godt resultat',
  'Komplet løsning til Facebook, Instagram og Google Ads',
  'Ingen lange kontrakter eller forpligtelser - alt kan opsiges uden varsel',
  'Jævnlige opdateringer 1 gang om ugen',
];

export default function Comparison() {
  return (
    <section className="py-20 lg:py-32 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-cyan-500/10 rounded-full blur-[150px]" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wider">Hvorfor os?</span>
          <h2 className="text-3xl lg:text-5xl font-bold text-white mt-4 mb-6">
            Forskellen på os og andre
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Sådan kan du adskille os fra så mange andre marketingfirmaer.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          <div className="bg-gray-800/40 rounded-xl p-6 lg:p-8 border border-gray-700/50 shadow-lg opacity-75">
            <div className="mb-6">
              <span className="text-gray-500 font-semibold text-sm uppercase tracking-wider">Andre marketingfirmaer</span>
            </div>
            <ul className="space-y-4">
              {othersFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <X className="w-4 h-4 text-red-400" />
                  </div>
                  <span className="text-gray-400 text-sm">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card-gradient rounded-xl p-6 lg:p-8 border border-cyan-500/20 relative">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 rounded-xl" />
            <div className="relative">
              <div className="mb-6">
                <img
                  src="https://imgur.com/OzDzpYE.png"
                  alt="WBG Marketing"
                  className="h-8 w-auto"
                />
              </div>
              <ul className="space-y-4">
                {usFeatures.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-4 h-4 text-green-400" />
                    </div>
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
