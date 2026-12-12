/**
 * CONFIGURAÇÃO CENTRAL DA BARBEARIA (ARQUIVO EDITÁVEL)
 * ---------------------------------------------------------------------------
 * Edite este arquivo para adaptar o site a qualquer barbearia brasileira.
 * Todos os dados abaixo estão identificados como EXEMPLOS DEMONSTRATIVOS.
 * Substitua nome, WhatsApp, preços, endereço, horários e fotos reais
 * antes de publicar o site do cliente.
 */

export type PackageLevel = 'bronze' | 'prata' | 'ouro';

export interface PackageTier {
  id: string;
  level: PackageLevel;
  tierLabel: string;
  name: string;
  tagline: string;
  priceDemo: string;
  durationMinutes: number;
  featured?: boolean;
  includes: string[];
  whatsappMessage: string;
}

export interface IndividualService {
  id: string;
  name: string;
  description: string;
  priceDemo: string;
  durationMinutes: number;
  category: 'cabelo' | 'barba' | 'acabamento';
}

export interface GalleryCut {
  id: string;
  title: string;
  category: 'degrade' | 'barba' | 'classico' | 'estrutura';
  categoryLabel: string;
  description: string;
  imageUrl: string;
  recommendedTier: string;
}

export interface BarberProfile {
  id: string;
  name: string;
  role: string;
  experienceLabel: string;
  specialties: string[];
  bio: string;
  imageUrl: string;
  whatsappGreeting: string;
}

export interface OpeningHour {
  day: string;
  hours: string;
  isClosed?: boolean;
}

export interface ReviewItem {
  id: string;
  authorName: string;
  serviceTag: string;
  dateLabel: string;
  rating: number;
  comment: string;
}

export interface BarbershopConfig {
  /** Ativa a identificação clara de dados demonstrativos no site */
  isDemoMode: boolean;
  demoBannerText: string;

  /** Identidade da Barbearia */
  brandName: string;
  cityTag: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImageUrl: string;
  toolsShowcaseImageUrl: string;

  /** Contato e WhatsApp (Use DDI 55 + DDD + Número, apenas dígitos) */
  whatsappNumber: string;
  whatsappDisplay: string;
  instagramHandle: string;
  instagramUrl: string;
  contactEmail: string;

  /** Endereço & Mapa (Substitua pelos dados reais) */
  addressStreet: string;
  addressNeighborhood: string;
  addressCityState: string;
  addressCep: string;
  addressReference: string;
  googleMapsUrl: string;

  /** Modelos de Atendimento: Bronze, Prata e Ouro */
  packages: PackageTier[];

  /** Serviços Avulsos */
  services: IndividualService[];

  /** Galeria de Cortes */
  gallery: GalleryCut[];

  /** Equipe de Barbeiros */
  barbers: BarberProfile[];

  /** Horários de Funcionamento */
  openingHours: OpeningHour[];

  /**
   * Avaliações Reais:
   * Mantenha vazio [] até receber depoimentos reais dos clientes
   * ou o link oficial do Perfil da Empresa no Google.
   */
  googleReviewsUrl: string;
  reviews: ReviewItem[];
}

export const DEFAULT_BARBERSHOP_CONFIG: BarbershopConfig = {
  isDemoMode: true,
  demoBannerText:
    'Modelo comercial demonstrativo · Preços, endereço, telefone e nomes são ilustrativos e editáveis.',

  brandName: 'Vértice Barbearia',
  cityTag: 'Cidade Modelo · SP (Exemplo)',
  heroTitle: 'Precisão de navalha. Estética de estúdio.',
  heroSubtitle:
    'Corte masculino, visagismo e barboterapia em um ambiente escuro, limpo e silencioso. Escolha seu nível de experiência — Bronze, Prata ou Ouro — e garanta seu horário direto no WhatsApp.',
  heroImageUrl: '/src/assets/images/hero_futuristic_barber_1797038387353.jpg',
  toolsShowcaseImageUrl:
    '/assets/aistudio/WhatsApp_Image_2026-12-11_at_22.16.18_02a0ead0.jpeg',

  whatsappNumber: '5500900000000',
  whatsappDisplay: '(00) 90000-0000 (Exemplo)',
  instagramHandle: '@suabarbearia.exemplo',
  instagramUrl: 'https://instagram.com',
  contactEmail: 'contato@suabarbearia-exemplo.com.br',

  addressStreet: 'Rua Exemplo, 100',
  addressNeighborhood: 'Bairro Modelo',
  addressCityState: 'Cidade / UF',
  addressCep: '00000-000',
  addressReference: 'Referência demonstrativa · Estacionamento no local',
  googleMapsUrl: 'https://maps.google.com/?q=Brasil',

  packages: [
    {
      id: 'pkg-bronze',
      level: 'bronze',
      tierLabel: 'Modelo Bronze · Essencial Impecável',
      name: 'Plano Bronze',
      tagline:
        'O serviço mais direto e acessível, executado com rigor técnico e acabamento impecável.',
      priceDemo: 'R$ 50,00',
      durationMinutes: 35,
      featured: false,
      includes: [
        'Corte na máquina e tesoura com conferência de simetria',
        'Pezinho e contornos alinhados na navalha descartável',
        'Lavagem rápida e finalização limpa sem excessos',
        'Atendimento pontual no horário agendado',
      ],
      whatsappMessage:
        'Olá! Gostaria de agendar o *Plano Bronze (Essencial Impecável)* pelo site.',
    },
    {
      id: 'pkg-prata',
      level: 'prata',
      tierLabel: 'Modelo Prata · Experiência Completa',
      name: 'Plano Prata',
      tagline:
        'O equilíbrio ideal entre corte de precisão e alinhamento completo de barba.',
      priceDemo: 'R$ 85,00',
      durationMinutes: 60,
      featured: true,
      includes: [
        'Tudo do Plano Bronze com acabamento detalhado',
        'Design e alinhamento de barba na navalha',
        'Toalha quente aromática para abertura dos poros',
        'Finalização com balm hidratante e pomada premium',
      ],
      whatsappMessage:
        'Olá! Gostaria de agendar o *Plano Prata (Experiência Completa)* pelo site.',
    },
    {
      id: 'pkg-ouro',
      level: 'ouro',
      tierLabel: 'Modelo Ouro · Ritual VIP Exclusivo',
      name: 'Plano Ouro',
      tagline:
        'Nosso atendimento mais completo, com consultoria de visagismo e cuidado total.',
      priceDemo: 'R$ 130,00',
      durationMinutes: 85,
      featured: false,
      includes: [
        'Consultoria rápida de visagismo conforme formato do rosto',
        'Corte exclusivo + barboterapia completa com toalha quente e fria',
        'Esfoliação facial revitalizante e sobrancelha na navalha',
        'Lavagem relaxante e bebida de cortesia inclusa',
      ],
      whatsappMessage:
        'Olá! Gostaria de agendar o *Plano Ouro (Ritual VIP Exclusivo)* pelo site.',
    },
  ],

  services: [
    {
      id: 'srv-corte',
      name: 'Corte Masculino de Precisão',
      description: 'Degradê, social, americano ou tesoura com acabamento na navalha.',
      priceDemo: 'R$ 50,00',
      durationMinutes: 35,
      category: 'cabelo',
    },
    {
      id: 'srv-barba',
      name: 'Barboterapia com Toalha Quente',
      description: 'Modelagem de barba, navalha descartável, toalha quente e óleo pós-barba.',
      priceDemo: 'R$ 45,00',
      durationMinutes: 30,
      category: 'barba',
    },
    {
      id: 'srv-sobrancelha',
      name: 'Alinhamento de Sobrancelha',
      description: 'Limpeza natural na navalha e pinça mantendo o desenho masculino.',
      priceDemo: 'R$ 20,00',
      durationMinutes: 15,
      category: 'acabamento',
    },
    {
      id: 'srv-hidratacao',
      name: 'Hidratação Capilar & Ozônio',
      description: 'Tratamento nutritivo para fios ressecados e couro cabeludo.',
      priceDemo: 'R$ 40,00',
      durationMinutes: 25,
      category: 'cabelo',
    },
    {
      id: 'srv-pezinho',
      name: 'Acabamento & Pezinho',
      description: 'Manutenção rápida dos contornos entre um corte e outro.',
      priceDemo: 'R$ 25,00',
      durationMinutes: 15,
      category: 'acabamento',
    },
    {
      id: 'srv-pigmentacao',
      name: 'Camuflagem / Pigmentação Natural',
      description: 'Preenchimento sutil de falhas na barba ou contorno sem aspecto artificial.',
      priceDemo: 'R$ 35,00',
      durationMinutes: 20,
      category: 'barba',
    },
  ],

  gallery: [
    {
      id: 'gal-fade',
      title: 'Skin Fade & Contorno Geométrico',
      category: 'degrade',
      categoryLabel: 'Degradê',
      description:
        'Transição limpa em camadas zero com linha frontal milimétrica na navalha.',
      imageUrl: '/src/assets/images/cut_fade_precision_1797038385581.jpg',
      recommendedTier: 'Disponível a partir do Plano Bronze',
    },
    {
      id: 'gal-barba',
      title: 'Escultura de Barba & Toalha Quente',
      category: 'barba',
      categoryLabel: 'Barba & Navalha',
      description:
        'Alinhamento simétrico das bochechas e pescoço com lâmina nova esterilizada.',
      imageUrl: '/src/assets/images/cut_beard_ritual_1797038385580.jpg',
      recommendedTier: 'Ideal no Plano Prata ou Ouro',
    },
    {
      id: 'gal-executivo',
      title: 'Executivo Texturizado & Matte',
      category: 'classico',
      categoryLabel: 'Clássico',
      description:
        'Volume superior natural na tesoura com laterais baixas e caimento versátil.',
      imageUrl: '/src/assets/images/cut_executive_style_1797038387599.jpg',
      recommendedTier: 'Disponível a partir do Plano Bronze',
    },
    {
      id: 'gal-instrumental',
      title: 'Bancada Esterilizada & Instrumental',
      category: 'estrutura',
      categoryLabel: 'Estrutura',
      description:
        'Lâminas descartáveis, tesouras em aço japonês e higienização rigorosa a cada cliente.',
      imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_22.16.18_02a0ead0.jpeg',
      recommendedTier: 'Padrão em todos os atendimentos',
    },
  ],

  barbers: [
    {
      id: 'barber-1',
      name: 'Barbeiro Exemplo 01',
      role: 'Especialista em Degradê & Visagismo',
      experienceLabel: 'Perfil demonstrativo editável',
      specialties: ['High & Mid Fade', 'Tesoura Texturizada', 'Visagismo'],
      bio: 'Substitua por uma breve apresentação do profissional, cursos ou estilo de corte favorito.',
      imageUrl: '/src/assets/images/barber_master_one_1797038386162.jpg',
      whatsappGreeting:
        'Olá! Gostaria de verificar os horários disponíveis com o Barbeiro 01.',
    },
    {
      id: 'barber-2',
      name: 'Barbeiro Exemplo 02',
      role: 'Mestre em Barba & Navalha',
      experienceLabel: 'Perfil demonstrativo editável',
      specialties: ['Barboterapia', 'Corte Clássico', 'Navalha Clássica'],
      bio: 'Espaço reservado para destacar a trajetória do barbeiro e o diferencial do atendimento.',
      imageUrl: '/src/assets/images/barber_master_two_1797038388730.jpg',
      whatsappGreeting:
        'Olá! Gostaria de verificar os horários disponíveis com o Barbeiro 02.',
    },
  ],

  openingHours: [
    {day: 'Segunda-feira', hours: 'Fechado (Manutenção)', isClosed: true},
    {day: 'Terça-feira', hours: '09:00 – 20:00'},
    {day: 'Quarta-feira', hours: '09:00 – 20:00'},
    {day: 'Quinta-feira', hours: '09:00 – 20:00'},
    {day: 'Sexta-feira', hours: '09:00 – 21:00'},
    {day: 'Sábado', hours: '09:00 – 18:00'},
    {day: 'Domingo', hours: 'Fechado', isClosed: true},
  ],

  googleReviewsUrl: '',
  reviews: [],
};

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const cleanDigits = phoneDigits.replace(/\D/g, '') || '5500900000000';
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}
