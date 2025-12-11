import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';
import LegalModal from './LegalModal';
import { legalContent } from '../data/legalContent';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState({ title: '', content: '' });

  const openModal = (type: 'privacy' | 'terms' | 'cookies') => {
    const titles = {
      privacy: 'Privatlivspolitik',
      terms: 'Handelsbetingelser',
      cookies: 'Cookiepolitik'
    };
    setModalContent({ title: titles[type], content: legalContent[type] });
    setModalOpen(true);
  };

  return (
    <footer className="bg-[#070a12] border-t border-white/5" aria-label="Sidefod">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center mb-4 group" aria-label="WBG Marketing - Gå til forsiden">
              <img
                src="https://imgur.com/OzDzpYE.png"
                alt="WBG Marketing - Marketing bureau Danmark"
                className="h-10 w-auto group-hover:opacity-80 transition-opacity duration-300"
              />
            </Link>
            <p className="text-gray-400 mb-6 max-w-md">
              Vi hjælper lokale virksomheder i Danmark med at opnå resultater via Google-søgninger og tiltrække flere kunder via markedsføring på Meta og Google.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-400">
                <Mail className="w-5 h-5 text-cyan-400" />
                <span>kontakt@wbgmarketing.dk</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Phone className="w-5 h-5 text-cyan-400" />
                <span>+45 50 30 69 14</span>
              </div>
            </div>
          </div>

          <nav aria-label="Hurtige links">
            <h4 className="text-white font-semibold mb-4">Hurtige links</h4>
            <ul className="space-y-3">
              <li>
                <a href="/#services" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="/#how-it-works" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Sådan virker det
                </a>
              </li>
              <li>
                <a href="/#faq" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <Link to="/blog" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Kontakt
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Services">
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-3">
              <li>
                <a href="#contact" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  SEO & Google Ranking
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Google Ads
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Performance Marketing
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-cyan-400 transition-colors">
                  Lokal SEO
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-500 text-sm text-center md:text-left">
              <p>&copy; {currentYear} WBG Marketing. Alle rettigheder forbeholdes.</p>
              <p className="mt-1">CVR: 45686566</p>
            </div>
            <div className="flex gap-6 text-sm">
              <button
                onClick={() => openModal('privacy')}
                className="text-gray-500 hover:text-gray-300 transition-colors"
              >
                Privatlivspolitik
              </button>
              <button
                onClick={() => openModal('terms')}
                className="text-gray-500 hover:text-gray-300 transition-colors"
              >
                Handelsbetingelser
              </button>
              <button
                onClick={() => openModal('cookies')}
                className="text-gray-500 hover:text-gray-300 transition-colors"
              >
                Cookies
              </button>
            </div>
          </div>
        </div>
      </div>

      <LegalModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={modalContent.title}
        content={modalContent.content}
      />
    </footer>
  );
}
