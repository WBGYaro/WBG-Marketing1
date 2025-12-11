import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: 'Kan I vise mig eksempler på andre virksomheder som min, som I har hjulpet?',
    answer: 'Ja, du er velkommen til at tage et kig på vores casestudier.',
  },
  {
    question: 'Hvad hvis det ikke virker for min type virksomhed?',
    answer: 'Vi sørger for, at vi kan levere resultater for netop din type virksomhed, fordi vi ikke har nogen interesse i at refundere kunder eller skabe et dårligt ry for os selv. Så du er i trygge hænder, så snart vi tilbyder dig den betalte prøve med ads eller SEO arbejde.',
  },
  {
    question: 'Hvad præcis kommer I til at gøre for min virksomhed?',
    answer: 'Det afhænger af service, men overordnet sørger vi for at din virksomhed bliver vist på Google og Google Maps, så dine kunder kan finde dig. Vi kan også hjælpe med betalte løsninger, hvor vi hjælper dig med at køre Facebook ads og få kunder på den måde.',
  },
  {
    question: 'Hvor lang tid tager det, før jeg begynder at se resultater?',
    answer: 'Resultater kommer typisk indenfor de første 4-6 uger, og det bliver endnu mere markant efter 60+ dage.',
  },
  {
    question: 'Hvem passer jeres services til?',
    answer: 'Vi arbejder primært med lokale virksomheder i Danmark - f.eks. håndværkere, tandlæger, advokater, restauranter og andre servicebrancher der ønsker flere kunder fra Google.',
  },
  {
    question: 'Hvad kommer det til at koste mig på forhånd?',
    answer: 'SEO koster typisk 2.999 kr. inkl. moms. Ingen binding, ingen retainere, ingen 12-måneders kontrakt. Ads er anderledes - du styrer selv budgettet. Tag kontakt til os for at høre nærmere.',
  },
  {
    question: 'Hvordan ved jeg, at jeg får mine penge tilbage, hvis det ikke fungerer?',
    answer: 'Vi er en registreret dansk virksomhed med CVR. Du arbejder med professionelle, der bestemt ikke er interesserede i at blive blokeret af betalingsudbydere. Så når du har brug for en refundering, skriver du bare til os, og så sender vi pengene tilbage til dig.',
  },
  {
    question: 'Hvor meget af min tid kræver det her?',
    answer: 'Næsten ingenting. Du skal bare gøre det, du er bedst til - driv din forretning og håndter flere kunder.',
  },
  {
    question: 'Skal jeg lære noget af det tekniske?',
    answer: 'Nej, du behøver absolut ikke at gøre noget af det tekniske. Det er præcis derfor, vi har trænede specialister, så du ikke behøver løfte en finger.',
  },
  {
    question: 'Hvor længe er jeg bundet til denne aftale?',
    answer: 'Der er absolut ingen binding på vores tilbud. SEO kan opsiges altid, og den betalte prøve fornyes ikke, hvilket betyder, at du kun betaler én gang upfront for 30 dages service og resultater. En uge før prøveperioden slutter, får du tilbudt at forlænge og komme på vores retainer-aftale. Retaineren kan også opsiges månedligt - bare skriv til os, så annullerer vi abonnementet.',
  },
  {
    question: 'Hvad sker der, hvis jeg vil opsige?',
    answer: 'Kontakt os direkte, og vi sørger for at håndtere det samme dag.',
  },
  {
    question: 'Kan jeg tænke over det og vende tilbage?',
    answer: 'Det er bedst, hvis du udfylder formularen, så vi ved, at du er interesseret. I bedste fald sender vi dig nogle af vores bedste materialer, der viser, hvordan det er at arbejde med os.',
  },
  {
    question: 'Skal jeg tale med min ægtefælle/forretningspartner først?',
    answer: 'Kom nu - bare udfyld formularen.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 lg:py-32 bg-gradient-to-b from-[#0f1629] to-[#0a0e1a] relative overflow-hidden" aria-labelledby="faq-heading">
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[150px] -translate-y-1/2" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wider">FAQ</span>
          <h2 id="faq-heading" className="text-3xl lg:text-5xl font-bold text-white mt-4 mb-6">
            Ofte stillede spørgsmål
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Få svar på de mest almindelige spørgsmål om vores services og proces.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`card-gradient rounded-xl overflow-hidden transition-all duration-300 ${
                openIndex === index ? 'glow-effect-subtle' : ''
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-5 lg:p-6 text-left"
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                    openIndex === index
                      ? 'bg-cyan-500/20'
                      : 'bg-white/5'
                  }`}>
                    <HelpCircle className={`w-5 h-5 transition-colors ${
                      openIndex === index ? 'text-cyan-400' : 'text-gray-500'
                    }`} />
                  </div>
                  <span className={`font-semibold transition-colors ${
                    openIndex === index ? 'text-white' : 'text-gray-300'
                  }`}>
                    {faq.question}
                  </span>
                </div>
                <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 flex-shrink-0 ${
                  openIndex === index ? 'rotate-180' : ''
                }`} />
              </button>

              <div
                id={`faq-answer-${index}`}
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
                role="region"
                aria-hidden={openIndex !== index}
              >
                <div className="px-5 lg:px-6 pb-5 lg:pb-6 pl-[4.5rem] lg:pl-[5rem]">
                  <p className="text-gray-400 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
