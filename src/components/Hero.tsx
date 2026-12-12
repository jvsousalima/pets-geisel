import {
  ArrowUpRight,
  Clock,
  Scissors,
  ShoppingBag,
  Star,
  Stethoscope,
} from 'lucide-react';
import { buildWhatsAppUrl, BUSINESS_INFO } from '../data/petsData';

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#FAF9F6] pb-12 pt-8 sm:pb-16 sm:pt-12 lg:pb-20 lg:pt-14"
    >
      {/* Subtle warm decorative background shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#0F5C54]/6 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-[#E07A3F]/8 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Column: Copy & 3 Direct Channels */}
        <div className="lg:col-span-7">
          {/* Google Rating Badge */}
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#E07A3F]/25 bg-white px-4 py-1.5 text-xs font-semibold text-[#1C2526] shadow-2xs sm:text-sm">
            <span className="flex items-center gap-1 text-[#E07A3F]">
              <Star className="h-4 w-4 fill-[#E07A3F]" aria-hidden="true" />
              <span>{BUSINESS_INFO.rating} no Google</span>
            </span>
            <span aria-hidden="true" className="text-[#526063]/40">
              •
            </span>
            <span className="text-[#526063]">
              {BUSINESS_INFO.reviewCount} tutores satisfeitos no Ernesto Geisel
            </span>
          </div>

          <h1 className="mt-5 font-display text-3xl font-extrabold leading-[1.14] tracking-tight text-[#1C2526] sm:text-4xl lg:text-[2.85rem]">
            <span className="text-[#0F5C54]">Quem ama cuida!</span> Saúde, estética e carinho
            completo para o seu pet em João Pessoa.
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#526063] sm:text-lg">
            Atendimento veterinário humanizado, banho e tosa especializado e pet shop completo na{' '}
            <strong className="font-semibold text-[#1C2526]">Av. Juscelino Kubitscheck</strong> —
            com horário estendido até as <strong className="font-semibold text-[#1C2526]">22h</strong>{' '}
            e aberto aos domingos.
          </p>

          {/* Quick Channel Selector */}
          <div className="mt-7">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#0F5C54]">
              Fale direto com o setor ideal no WhatsApp:
            </p>
            <div className="grid gap-3 sm:grid-cols-3">
              <a
                href={buildWhatsAppUrl(
                  'Olá, Pets Geisel! Gostaria de falar com a Clínica Veterinária sobre consultas ou vacinas.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-14 items-center justify-between gap-3 rounded-2xl bg-[#0F5C54] px-4 py-3.5 text-white shadow-sm transition-all hover:bg-[#0A423C] hover:shadow-md active:scale-[0.99]"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15">
                    <Stethoscope className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="flex flex-col text-left leading-tight">
                    <span className="text-[11px] font-medium text-white/80">WhatsApp</span>
                    <span className="text-sm font-bold">Clínica Vet</span>
                  </span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-white/75 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={buildWhatsAppUrl(
                  'Olá, Pets Geisel! Gostaria de agendar um horário no Banho & Tosa.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-14 items-center justify-between gap-3 rounded-2xl bg-[#E07A3F] px-4 py-3.5 text-white shadow-sm transition-all hover:bg-[#C6652E] hover:shadow-md active:scale-[0.99]"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/20">
                    <Scissors className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="flex flex-col text-left leading-tight">
                    <span className="text-[11px] font-medium text-white/85">WhatsApp</span>
                    <span className="text-sm font-bold">Banho &amp; Tosa</span>
                  </span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-white/80 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={buildWhatsAppUrl(
                  'Olá, Pets Geisel! Gostaria de falar com o Pet Shop sobre rações, medicamentos ou delivery.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-14 items-center justify-between gap-3 rounded-2xl border border-[#0F5C54]/20 bg-white px-4 py-3.5 text-[#1C2526] shadow-sm transition-all hover:border-[#0F5C54] hover:shadow-md active:scale-[0.99]"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0F5C54]/10 text-[#0F5C54]">
                    <ShoppingBag className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="flex flex-col text-left leading-tight">
                    <span className="text-[11px] font-medium text-[#526063]">WhatsApp</span>
                    <span className="text-sm font-bold">Loja / Pet Shop</span>
                  </span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#0F5C54] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#526063] sm:text-sm">
            <span>✓ Triagem rápida abaixo em 30 segundos</span>
            <span>✓ Estacionamento acessível</span>
            <span>✓ Planos pet aceitos (ex.: Pet Life)</span>
          </div>
        </div>

        {/* Right Column: Editorial Image + Floating Hours Card */}
        <div className="relative lg:col-span-5">
          <div className="relative overflow-hidden rounded-3xl bg-[#0F5C54]/10 shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1000&q=85"
              alt="Cães alegres e saudáveis recebendo cuidado e atenção em ambiente acolhedor"
              width={1000}
              height={1100}
              fetchPriority="high"
              className="aspect-[4/4.3] w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C2526]/35 via-transparent to-transparent"
            />
          </div>

          {/* Floating Extended Hours Card */}
          <div className="mt-4 rounded-2xl border border-[#0F5C54]/15 bg-white p-4 shadow-lg sm:absolute sm:-bottom-5 sm:left-5 sm:right-5 sm:mt-0">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0F5C54] text-white">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold uppercase tracking-wider text-[#E07A3F]">
                  Horário Estendido no Geisel
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#1C2526]">
                  Seg a Sáb: {BUSINESS_INFO.hours.weekdaysAndSaturday}
                </p>
                <p className="text-xs text-[#526063]">
                  Domingo: {BUSINESS_INFO.hours.sunday} · {BUSINESS_INFO.phoneDisplay}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
