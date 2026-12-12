import { Accessibility, Clock, HeartHandshake, ShieldCheck } from 'lucide-react';

const DIFFERENTIALS = [
  {
    icon: Clock,
    title: 'Horário Estendido até 22h',
    description: 'Atendimento de segunda a sábado até as 22h e aos domingos das 09h às 14h.',
  },
  {
    icon: HeartHandshake,
    title: 'Equipe Especializada em Pets Medrosos',
    description: 'Manejo paciente, acolhedor e sem pressa para cães e gatos sensíveis.',
  },
  {
    icon: Accessibility,
    title: 'Estacionamento e Acesso Acessível',
    description: 'Entrada e vagas com acessibilidade completa para cadeirantes na Av. Juscelino.',
  },
  {
    icon: ShieldCheck,
    title: 'Planos de Saúde Pet Aceitos',
    description: 'Clínica credenciada a planos de saúde pet (ex.: Pet Life) para cuidar sem surpresas.',
  },
];

export function DifferentialsBar() {
  return (
    <section aria-label="Diferenciais da Pets Geisel" className="border-y border-[#0F5C54]/10 bg-white py-8">
      <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:gap-6 lg:px-8">
        {DIFFERENTIALS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex items-start gap-3.5 rounded-2xl border border-[#0F5C54]/10 bg-[#FAF9F6] p-4 transition-colors hover:border-[#0F5C54]/25"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0F5C54]/10 text-[#0F5C54]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display text-sm font-bold text-[#1C2526]">{item.title}</h2>
                <p className="mt-1 text-xs leading-relaxed text-[#526063]">{item.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
