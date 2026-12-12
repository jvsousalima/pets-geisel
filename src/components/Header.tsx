import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  getClinicOpenStatus,
  type ServiceTabId,
} from '../data/petsData';

interface HeaderProps {
  onSelectServiceTab: (tabId: ServiceTabId) => void;
}

export function Header({ onSelectServiceTab }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const status = getClinicOpenStatus();

  const handleServiceNav = (tabId: ServiceTabId) => {
    onSelectServiceTab(tabId);
    setMobileMenuOpen(false);
    const el = document.getElementById('servicos');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#0F5C54]/10 bg-[#FAF9F6]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Typographic Logo */}
        <a
          href="#inicio"
          className="group flex items-center gap-3 rounded-lg focus-visible:outline-offset-4"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F5C54] text-white shadow-sm transition-transform group-hover:scale-105">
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
          <span className="flex flex-col leading-none">
            <span className="font-display text-xl font-extrabold tracking-tight text-[#0F5C54]">
              PETS
            </span>
            <span className="mt-0.5 text-[11px] font-medium tracking-wide text-[#526063]">
              Clínica Veterinária &amp; Pet Shop
            </span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Navegação principal" className="hidden items-center gap-6 lg:flex">
          <a
            href="#inicio"
            className="text-sm font-medium text-[#1C2526] transition-colors hover:text-[#0F5C54]"
          >
            Início
          </a>
          <button
            type="button"
            onClick={() => handleServiceNav('clinica')}
            className="cursor-pointer text-sm font-medium text-[#1C2526] transition-colors hover:text-[#0F5C54]"
          >
            Clínica
          </button>
          <button
            type="button"
            onClick={() => handleServiceNav('banho-tosa')}
            className="cursor-pointer text-sm font-medium text-[#1C2526] transition-colors hover:text-[#0F5C54]"
          >
            Banho &amp; Tosa
          </button>
          <button
            type="button"
            onClick={() => handleServiceNav('pet-shop')}
            className="cursor-pointer text-sm font-medium text-[#1C2526] transition-colors hover:text-[#0F5C54]"
          >
            Pet Shop
          </button>
          <a
            href="#avaliacoes"
            className="text-sm font-medium text-[#1C2526] transition-colors hover:text-[#0F5C54]"
          >
            Avaliações
          </a>
          <a
            href="#localizacao"
            className="text-sm font-medium text-[#1C2526] transition-colors hover:text-[#0F5C54]"
          >
            Localização
          </a>
        </nav>

        {/* Status Indicator + CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <div
            className="flex items-center gap-2 rounded-full border border-[#0F5C54]/15 bg-white px-3 py-1.5 text-xs font-medium text-[#1C2526] shadow-2xs"
            title={status.detail}
          >
            <span
              aria-hidden="true"
              className={`h-2 w-2 rounded-full ${
                status.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-[#E07A3F]'
              }`}
            />
            <span>{status.label}</span>
          </div>

          <a
            href={buildWhatsAppUrl(
              'Olá, Pets Geisel! Gostaria de agendar um atendimento para o meu pet.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#E07A3F] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#C6652E] active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Agendar no WhatsApp</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#0F5C54]/15 bg-white text-[#1C2526] lg:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#0F5C54]/10 bg-[#FAF9F6] px-4 pb-5 pt-3 lg:hidden"
        >
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#0F5C54]/15 bg-white px-3 py-1 text-xs font-medium text-[#1C2526]">
            <span
              aria-hidden="true"
              className={`h-2 w-2 rounded-full ${
                status.isOpen ? 'bg-emerald-500' : 'bg-[#E07A3F]'
              }`}
            />
            <span>
              {status.label} · {status.detail}
            </span>
          </div>

          <nav aria-label="Navegação mobile" className="flex flex-col gap-1">
            <a
              href="#inicio"
              onClick={closeMobileMenu}
              className="rounded-xl px-3 py-2.5 text-base font-medium text-[#1C2526] hover:bg-white"
            >
              Início
            </a>
            <button
              type="button"
              onClick={() => handleServiceNav('clinica')}
              className="rounded-xl px-3 py-2.5 text-left text-base font-medium text-[#1C2526] hover:bg-white"
            >
              Clínica Veterinária
            </button>
            <button
              type="button"
              onClick={() => handleServiceNav('banho-tosa')}
              className="rounded-xl px-3 py-2.5 text-left text-base font-medium text-[#1C2526] hover:bg-white"
            >
              Banho &amp; Tosa
            </button>
            <button
              type="button"
              onClick={() => handleServiceNav('pet-shop')}
              className="rounded-xl px-3 py-2.5 text-left text-base font-medium text-[#1C2526] hover:bg-white"
            >
              Pet Shop &amp; Farmácia
            </button>
            <a
              href="#avaliacoes"
              onClick={closeMobileMenu}
              className="rounded-xl px-3 py-2.5 text-base font-medium text-[#1C2526] hover:bg-white"
            >
              Avaliações
            </a>
            <a
              href="#localizacao"
              onClick={closeMobileMenu}
              className="rounded-xl px-3 py-2.5 text-base font-medium text-[#1C2526] hover:bg-white"
            >
              Localização &amp; Horários
            </a>
          </nav>

          <a
            href={buildWhatsAppUrl(
              'Olá, Pets Geisel! Gostaria de agendar um atendimento para o meu pet.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#E07A3F] px-5 py-3 text-base font-semibold text-white shadow-sm"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            <span>Agendar no WhatsApp</span>
          </a>
        </div>
      )}
    </header>
  );
}
