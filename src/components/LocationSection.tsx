import { useState } from 'react';
import {
  Accessibility,
  Check,
  Clock,
  Copy,
  MapPin,
  Navigation,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/petsData';

export function LocationSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_INFO.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API may be restricted in some contexts; fail silently
    }
  };

  return (
    <section
      id="localizacao"
      className="border-t border-[#0F5C54]/10 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#0F5C54]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0F5C54]">
            Fácil Acesso no Ernesto Geisel
          </span>
          <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[#1C2526] sm:text-4xl">
            Localização, Horários e Acessibilidade
          </h2>
          <p className="mt-3 text-base text-[#526063]">
            Estamos na avenida principal do Geisel, prontos para receber você e o seu pet com
            conforto e praticidade.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left Info Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#0F5C54]/12 bg-[#FAF9F6] p-6 shadow-sm sm:p-8 lg:col-span-6">
            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#0F5C54] text-white">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[#1C2526]">
                    Endereço Completo
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#526063]">
                    {BUSINESS_INFO.address}
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="mt-2 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#0F5C54] hover:underline"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                        <span>Endereço copiado!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copiar endereço</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Hours Table */}
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E07A3F] text-white">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-base font-bold text-[#1C2526]">
                    Horário de Funcionamento
                  </h3>
                  <dl className="mt-2 divide-y divide-[#0F5C54]/10 rounded-2xl border border-[#0F5C54]/10 bg-white px-4 py-1 text-sm">
                    <div className="flex items-center justify-between py-2.5">
                      <dt className="font-medium text-[#526063]">Segunda a Sábado</dt>
                      <dd className="font-bold text-[#0F5C54]">
                        {BUSINESS_INFO.hours.weekdaysAndSaturday}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between py-2.5">
                      <dt className="font-medium text-[#526063]">Domingo</dt>
                      <dd className="font-bold text-[#1C2526]">
                        {BUSINESS_INFO.hours.sunday}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#0F5C54]/10 text-[#0F5C54]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[#1C2526]">
                    Telefone &amp; WhatsApp
                  </h3>
                  <a
                    href={`tel:+5583986828382`}
                    className="mt-0.5 inline-block text-sm font-semibold text-[#0F5C54] hover:underline"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              {/* Accessibility & Pet Health Plans Badges */}
              <div className="grid gap-3 pt-1 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-2xl border border-[#0F5C54]/12 bg-white p-3.5">
                  <Accessibility
                    className="h-5 w-5 shrink-0 text-[#0F5C54]"
                    aria-hidden="true"
                  />
                  <div className="text-xs">
                    <p className="font-bold text-[#1C2526]">Acessibilidade Total</p>
                    <p className="text-[#526063]">Entrada e estacionamento para cadeirantes</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-[#0F5C54]/12 bg-white p-3.5">
                  <ShieldCheck
                    className="h-5 w-5 shrink-0 text-[#E07A3F]"
                    aria-hidden="true"
                  />
                  <div className="text-xs">
                    <p className="font-bold text-[#1C2526]">Planos Pet Aceitos</p>
                    <p className="text-[#526063]">Credenciada Pet Life e outros</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7">
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0F5C54] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#0A423C] sm:text-base"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>Traçar Rota no GPS (Google Maps)</span>
              </a>
            </div>
          </div>

          {/* Right Map Visual Card */}
          <div className="overflow-hidden rounded-3xl border border-[#0F5C54]/12 bg-[#FAF9F6] shadow-sm lg:col-span-6">
            <iframe
              title="Mapa de localização da Pets Clínica Veterinária e Pet Shop no Ernesto Geisel, João Pessoa"
              src="https://www.google.com/maps?q=Av.+Pres.+Juscelino+Kubitscheck,+82+-+Ernesto+Geisel,+Joao+Pessoa+-+PB,+58075-400&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[340px] w-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
