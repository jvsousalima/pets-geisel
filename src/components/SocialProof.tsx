import { ExternalLink, Quote, Star } from 'lucide-react';
import { BUSINESS_INFO, TESTIMONIALS } from '../data/petsData';

export function SocialProof() {
  return (
    <section
      id="avaliacoes"
      className="border-y border-[#0F5C54]/10 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#E07A3F]/12 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#C6652E]">
              Confiança de Quem Mora no Bairro
            </span>
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[#1C2526] sm:text-4xl">
              Por que tutores do Geisel e região escolhem a Pets
            </h2>
            <p className="mt-3 text-base text-[#526063]">
              Mais do que estrutura, nosso maior orgulho é ver cães e gatos entrando abanando o
              rabo e tutores tranquilos em cada atendimento.
            </p>
          </div>

          {/* Google Score Highlight Card */}
          <div className="flex items-center gap-4 rounded-2xl border border-[#0F5C54]/15 bg-[#FAF9F6] px-5 py-4 shadow-2xs">
            <div className="text-center">
              <p className="font-display text-3xl font-extrabold leading-none text-[#1C2526]">
                {BUSINESS_INFO.rating}
                <span className="text-base font-semibold text-[#526063]"> / 5,0</span>
              </p>
              <div className="mt-1.5 flex items-center gap-0.5 text-[#E07A3F]" aria-label="4,9 de 5 estrelas">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-[#E07A3F]" aria-hidden="true" />
                ))}
              </div>
            </div>
            <div className="h-10 w-px bg-[#0F5C54]/15" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold text-[#1C2526]">
                {BUSINESS_INFO.reviewCount} avaliações
              </p>
              <p className="text-xs text-[#526063]">verificadas no Google</p>
            </div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-3xl border border-[#0F5C54]/10 bg-[#FAF9F6] p-6 shadow-2xs transition-shadow hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-[#0F5C54]/10 px-3 py-1 text-xs font-semibold text-[#0F5C54]">
                    {item.serviceTag}
                  </span>
                  <Quote className="h-5 w-5 text-[#E07A3F]/60" aria-hidden="true" />
                </div>

                <div className="mt-4 flex gap-0.5 text-[#E07A3F]" aria-label="Avaliação 5 estrelas">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-[#E07A3F]" aria-hidden="true" />
                  ))}
                </div>

                <blockquote className="mt-3 text-sm leading-relaxed text-[#1C2526] sm:text-base">
                  “{item.quote}”
                </blockquote>
              </div>

              <footer className="mt-6 border-t border-[#0F5C54]/10 pt-4">
                <p className="font-display text-sm font-bold text-[#1C2526]">{item.author}</p>
                <p className="text-xs text-[#526063]">{item.context}</p>
              </footer>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={BUSINESS_INFO.linktreeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#0F5C54] bg-white px-6 py-3 text-sm font-bold text-[#0F5C54] transition-colors hover:bg-[#0F5C54] hover:text-white"
          >
            <span>Ver todas as avaliações e redes sociais</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
