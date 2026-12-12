export const BUSINESS_INFO = {
  brandName: 'Pets Clínica Veterinária e Pet Shop',
  shortName: 'Pets Geisel',
  slogan: 'Quem ama cuida!',
  address: 'Av. Pres. Juscelino Kubitscheck, 82 - Ernesto Geisel, João Pessoa - PB, CEP 58075-400',
  shortAddress: 'Av. Pres. Juscelino Kubitscheck, 82 - Ernesto Geisel',
  cityState: 'João Pessoa - PB',
  cep: '58075-400',
  phoneDisplay: '(83) 98682-8382',
  whatsappNumber: '5583986828382',
  linktreeUrl: 'https://linktr.ee/petscontatos',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Av.+Pres.+Juscelino+Kubitscheck,+82+-+Ernesto+Geisel,+Joao+Pessoa+-+PB,+58075-400',
  rating: '4,9',
  reviewCount: '+536',
  hours: {
    weekdaysAndSaturday: '08h00 às 22h00',
    sunday: '09h00 às 14h00',
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export type ServiceTabId = 'clinica' | 'banho-tosa' | 'pet-shop';

export interface ServicePillar {
  id: ServiceTabId;
  label: string;
  badge: string;
  title: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  whatsappMessage: string;
  imageUrl: string;
  imageAlt: string;
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'clinica',
    label: 'Clínica Veterinária',
    badge: 'Saúde & Prevenção',
    title: 'Atendimento clínico humanizado, sem pressa e com carinho',
    description:
      'Cuidamos do seu cão ou gato com consultas detalhadas, protocolo completo de vacinação e diagnóstico preciso. Nossa equipe tem paciência redobrada com pets medrosos e tira todas as dúvidas do tutor.',
    highlights: [
      'Consultas de rotina, check-up e atendimento de urgência',
      'Protocolo completo de vacinação (V8/V10, Antirrábica, Gripe, Felina)',
      'Exames laboratoriais e acompanhamento preventivo',
      'Orientação nutricional e credenciamento a planos de saúde pet (ex.: Pet Life)',
    ],
    ctaLabel: 'Agendar Consulta no WhatsApp',
    whatsappMessage:
      'Olá, Pets Geisel! Gostaria de agendar uma consulta/vacina na Clínica Veterinária.',
    imageUrl:
      'https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=1000&q=80',
    imageAlt:
      'Médica veterinária examinando um cachorro com carinho em consultório iluminado e acolhedor',
  },
  {
    id: 'banho-tosa',
    label: 'Banho & Tosa',
    badge: 'Estética & Bem-Estar',
    title: 'Banho relaxante e tosa especializada para pets sensíveis',
    description:
      'Ambiente calmo, produtos dermatologicamente testados e profissionais apaixonados que respeitam o tempo de cada animal. Seu pet volta cheiroso, tranquilo e feliz.',
    highlights: [
      'Banho relaxante com água morna e dermocosméticos suaves',
      'Tosa higiênica, tosa na máquina e acabamento na tesoura',
      'Hidratação profunda de pelagem e corte cuidadoso de unhas',
      'Manejo paciente e acolhedor adaptado para cães e gatos assustados',
    ],
    ctaLabel: 'Agendar Banho & Tosa no WhatsApp',
    whatsappMessage:
      'Olá, Pets Geisel! Gostaria de agendar um horário para Banho & Tosa.',
    imageUrl:
      'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=1000&q=80',
    imageAlt:
      'Cão sendo cuidado com carinho durante o banho e tosa por profissional especializada',
  },
  {
    id: 'pet-shop',
    label: 'Pet Shop & Farmácia',
    badge: 'Nutrição & Cuidados',
    title: 'Tudo o que seu pet precisa, inclusive à noite e aos domingos',
    description:
      'Rações super premium, linhas medicamentosas, farmácia veterinária completa e acessórios selecionados. Precisou fora do horário comercial? Estamos abertos até as 22h!',
    highlights: [
      'Rações super premium, naturais e prescrições medicamentosas',
      'Farmácia veterinária completa com orientação da equipe',
      'Antipulgas, vermífugos e itens de higiene diária',
      'Coleiras, guias, camas, brinquedos e petiscos saudáveis',
    ],
    ctaLabel: 'Consultar Produtos & Delivery no WhatsApp',
    whatsappMessage:
      'Olá, Pets Geisel! Gostaria de consultar produtos, rações ou medicamentos no Pet Shop.',
    imageUrl:
      'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=1000&q=80',
    imageAlt:
      'Cachorro feliz e saudável em ambiente acolhedor de pet shop',
  },
];

export interface Testimonial {
  id: string;
  author: string;
  context: string;
  quote: string;
  serviceTag: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'paula',
    author: 'Paula L.',
    context: 'Avaliação no Google',
    serviceTag: 'Banho & Tosa',
    quote:
      'Atendimento maravilhoso das meninas! O cuidado no banho e tosa é impecável — meu filhote adora ir pra lá, volta cheiroso e super tranquilo. Não deixo em outro lugar.',
  },
  {
    id: 'maria',
    author: 'Maria J.',
    context: 'Avaliação no Google',
    serviceTag: 'Clínica Veterinária',
    quote:
      'A equipe tem uma paciência incrível para tirar todas as nossas dúvidas e acalmar tanto a gente quanto os pets medrosos. A gente sente que eles realmente amam o que fazem.',
  },
  {
    id: 'dayana',
    author: 'Dayana K.',
    context: 'Avaliação no Google',
    serviceTag: 'Atendimento Completo',
    quote:
      'Carinho da equipe desde o primeiro contato no WhatsApp até a conclusão do atendimento. Poder contar com horário até as 22h aqui no Geisel faz toda a diferença!',
  },
];

export interface OpenStatus {
  isOpen: boolean;
  label: string;
  detail: string;
}

/**
 * Computes real-time open/closed status for João Pessoa (America/Fortaleza, UTC-3).
 * Seg a Sáb: 08h00 às 22h00 | Domingo: 09h00 às 14h00
 */
export function getClinicOpenStatus(now: Date = new Date()): OpenStatus {
  const formatter = new Intl.DateTimeFormat('pt-BR', {
    timeZone: 'America/Fortaleza',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekday = parts.find((p) => p.type === 'weekday')?.value.toLowerCase() ?? '';
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 12);
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
  const currentMinutes = hour * 60 + minute;

  const isSunday = weekday.startsWith('dom');

  if (isSunday) {
    const openMin = 9 * 60;
    const closeMin = 14 * 60;
    if (currentMinutes >= openMin && currentMinutes < closeMin) {
      return {
        isOpen: true,
        label: 'Aberto agora',
        detail: 'Domingo até 14h',
      };
    }
    return {
      isOpen: false,
      label: 'Aberto aos Domingos',
      detail: '09h às 14h',
    };
  }

  const openMin = 8 * 60;
  const closeMin = 22 * 60;
  if (currentMinutes >= openMin && currentMinutes < closeMin) {
    return {
      isOpen: true,
      label: 'Aberto até as 22h',
      detail: 'Seg a Sáb · 08h–22h',
    };
  }

  return {
    isOpen: false,
    label: 'Aberto até as 22h',
    detail: 'Seg a Sáb · Abre às 08h',
  };
}
