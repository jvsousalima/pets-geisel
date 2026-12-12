import { ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  buildWhatsAppUrl,
  BUSINESS_INFO,
  type ServiceTabId,
} from '../data/petsData';

interface FooterProps {
  onSelectServiceTab: (tabId: ServiceTabId) => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export function Footer({ onSelectServiceTab }: FooterProps) {
  const handleServiceLink = (tabId: ServiceTabId) => {
    onSelectServiceTab(tabId);
    const el = document.getElementById('servicos');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <footer className="border-t border-[#0F5C54]/15 bg-[#0F5C54] pb-24 pt-14 text-white md:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand Column */}
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0F5C54]">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-5 w-5 fill-current"
                  >
                    <circle cx="7" cy="8" r="2.1" />
                    <circle cx="12" cy="6" r="2.1" />
                    <circle cx="17" cy="8" r="2.1" />
                    <path d="M12 11.2c-3.3 0-5.8 2.4-5.8 5 0 2 1.5 3.3 3.3 3.3 1.1 0 1.8-.4 2.5-.4s1.4.4 2.5.4c1.8 0 3.3-1.3 3.3-3.3 0-2.6-2.5-5-5.8-5z" />
                  </svg>
                </span>
                <div>
                  <p className="font-display text-xl font-extrabold leading-none">PETS</p>
                  <p className="mt-1 text-xs text-white/80">
                    Clínica Veterinária &amp; Pet Shop
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm font-semibold text-[#E07A3F]">
                “{BUSINESS_INFO.slogan}”
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                Cuidado clínico, banho e tosa humanizado e pet shop completo no Ernesto Geisel,
                João Pessoa - PB.
              </p>
            </div>

            {/* Institutional Links */}
            <div>
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white/90">
                Navegação
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                <li>
                  <a href="#inicio" className="hover:text-white hover:underline">
                    Início
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleServiceLink('clinica')}
                    className="cursor-pointer hover:text-white hover:underline"
                  >
                    Clínica Veterinária
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleServiceLink('banho-tosa')}
                    className="cursor-pointer hover:text-white hover:underline"
                  >
                    Banho &amp; Tosa
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleServiceLink('pet-shop')}
                    className="cursor-pointer hover:text-white hover:underline"
                  >
                    Pet Shop &amp; Farmácia
                  </button>
                </li>
                <li>
                  <a href="#avaliacoes" className="hover:text-white hover:underline">
                    Avaliações ({BUSINESS_INFO.rating} ★)
                  </a>
                </li>
                <li>
                  <a href="#triagem" className="hover:text-white hover:underline">
                    Triagem Rápida
                  </a>
                </li>
              </ul>
            </div>

            {/* Social & Careers */}
            <div>
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white/90">
                Redes &amp; Carreiras
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                <li>
                  <a
                    href={BUSINESS_INFO.linktreeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-white hover:underline"
                  >
                    <span>Instagram Oficial</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={BUSINESS_INFO.linktreeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-white hover:underline"
                  >
                    <span>TikTok Oficial</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={BUSINESS_INFO.linktreeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-white hover:underline"
                  >
                    <span>Avaliações no Google</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={BUSINESS_INFO.linktreeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#F6B48B] hover:text-white hover:underline"
                  >
                    <span>Trabalhe Conosco</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact & Hours */}
            <div>
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white/90">
                Contato &amp; Unidade
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-white/85">
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E07A3F]" aria-hidden="true" />
                  <a
                    href={buildWhatsAppUrl('Olá, Pets Geisel!')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold hover:underline"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E07A3F]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.address}</span>
                </li>
                <li className="rounded-xl bg-white/10 p-3 text-xs leading-relaxed text-white/90">
                  <strong className="block text-white">Horário de Atendimento:</strong>
                  Seg a Sáb: {BUSINESS_INFO.hours.weekdaysAndSaturday}
                  <br />
                  Domingo: {BUSINESS_INFO.hours.sunday}
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-white/70 sm:flex-row">
            <p>
              © {CURRENT_YEAR} {BUSINESS_INFO.brandName} ({BUSINESS_INFO.shortName}).
              Todos os direitos reservados.
            </p>
            <p>Ernesto Geisel, João Pessoa - PB</p>
          </div>
        </div>
      </footer>

      {/* Floating Mobile WhatsApp Button */}
      <a
        href={buildWhatsAppUrl(
          'Olá, Pets Geisel! Gostaria de falar com a equipe pelo WhatsApp.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com a Pets Geisel no WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex h-14 items-center gap-2 rounded-full bg-[#E07A3F] px-4 text-sm font-bold text-white shadow-xl transition-transform hover:scale-105 active:scale-95 md:hidden"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </>
  );
}
