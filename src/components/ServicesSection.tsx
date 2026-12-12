import { useRef, type KeyboardEvent } from 'react';
import {
  CheckCircle2,
  MessageCircle,
  Scissors,
  ShoppingBag,
  Stethoscope,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  SERVICE_PILLARS,
  type ServiceTabId,
} from '../data/petsData';

interface ServicesSectionProps {
  activeTab: ServiceTabId;
  onSelectTab: (tabId: ServiceTabId) => void;
}

const TAB_ICONS: Record<ServiceTabId, typeof Stethoscope> = {
  clinica: Stethoscope,
  'banho-tosa': Scissors,
  'pet-shop': ShoppingBag,
};

export function ServicesSection({ activeTab, onSelectTab }: ServicesSectionProps) {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = SERVICE_PILLARS.length;
    let nextIndex: number | null = null;

    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % count;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + count) % count;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      const nextTab = SERVICE_PILLARS[nextIndex];
      onSelectTab(nextTab.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section id="servicos" className="bg-[#FAF9F6] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#0F5C54]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0F5C54]">
            Cuidado Completo em Um Só Lugar
          </span>
          <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[#1C2526] sm:text-4xl">
            Nossos 3 pilares para a saúde e alegria do seu pet
          </h2>
          <p className="mt-3 text-base text-[#526063]">
            Escolha o setor abaixo para conhecer os detalhes e falar direto com a nossa equipe.
          </p>
        </div>

        {/* Accessible Single-Row Scrollable Tablist */}
        <div className="mt-10 flex justify-center">
          <div
            role="tablist"
            aria-label="Setores de atendimento da Pets Geisel"
            className="inline-flex max-w-full gap-2 overflow-x-auto rounded-2xl border border-[#0F5C54]/12 bg-white p-1.5 shadow-2xs"
          >
            {SERVICE_PILLARS.map((pillar, index) => {
              const Icon = TAB_ICONS[pillar.id];
              const isSelected = pillar.id === activeTab;
              return (
                <button
                  key={pillar.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${pillar.id}`}
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => onSelectTab(pillar.id)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className={`relative flex min-h-12 flex-none cursor-pointer items-center gap-2.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                    isSelected
                      ? 'bg-[#0F5C54] text-white'
                      : 'text-[#526063] hover:bg-[#FAF9F6] hover:text-[#1C2526]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{pillar.label}</span>
                  {/* Non-color indicator for accessibility (WCAG 1.4.1) */}
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 bottom-0.5 border-b-[3px] border-[#E07A3F]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Panels */}
        <div className="mt-8">
          {SERVICE_PILLARS.map((pillar) => {
            const isSelected = pillar.id === activeTab;
            return (
              <div
                key={pillar.id}
                role="tabpanel"
                id={`panel-${pillar.id}`}
                aria-labelledby={`tab-${pillar.id}`}
                hidden={!isSelected}
              >
                <div className="grid items-center gap-8 rounded-3xl border border-[#0F5C54]/10 bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
                  <div className="lg:col-span-6">
                    <span className="inline-flex items-center rounded-full bg-[#E07A3F]/12 px-3 py-1 text-xs font-bold text-[#C6652E]">
                      {pillar.badge}
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-bold leading-snug text-[#1C2526] sm:text-3xl">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-[#526063]">
                      {pillar.description}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {pillar.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm text-[#1C2526] sm:text-base">
                          <CheckCircle2
                            className="mt-0.5 h-5 w-5 shrink-0 text-[#0F5C54]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <a
                        href={buildWhatsAppUrl(pillar.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#E07A3F] px-6 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#C6652E] hover:shadow-md sm:text-base"
                      >
                        <MessageCircle className="h-5 w-5" aria-hidden="true" />
                        <span>{pillar.ctaLabel}</span>
                      </a>
                      <a
                        href="#triagem"
                        className="inline-flex min-h-12 items-center rounded-full border border-[#0F5C54]/20 px-5 py-3 text-sm font-semibold text-[#0F5C54] transition-colors hover:bg-[#0F5C54]/5"
                      >
                        Ou preencher triagem rápida
                      </a>
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <div className="overflow-hidden rounded-2xl bg-[#FAF9F6]">
                      <img
                        src={pillar.imageUrl}
                        alt={pillar.imageAlt}
                        width={1000}
                        height={750}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
