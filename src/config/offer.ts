/**
 * Configuração centralizada das ofertas, links de checkout Pepper e rastreamento.
 */

export const CHECKOUT_BASICO = 'INSERIR_LINK_PEPPER_OFERTA_BASICA';
export const CHECKOUT_COMPLETO = 'INSERIR_LINK_PEPPER_OFERTA_COMPLETA';

export type OfferTier = 'basica' | 'completa';

export const PRODUCT_NAME = 'Natal Sem Tédio';
export const PRODUCT_BIG_IDEA =
  'Você cuida da ceia. O Natal Sem Tédio cuida da diversão!';

export const OFFERS = {
  basica: {
    id: 'basica' as const,
    name: 'Oferta Básica',
    pixelContentName: 'Natal Sem Tédio - Oferta Básica',
    priceDisplay: 'R$ 10,00',
    priceNumeric: 10.0,
    checkoutUrl: CHECKOUT_BASICO,
  },
  completa: {
    id: 'completa' as const,
    name: 'Oferta Completa',
    pixelContentName: 'Natal Sem Tédio - Oferta Completa',
    priceDisplay: 'R$ 24,00',
    priceNumeric: 24.0,
    checkoutUrl: CHECKOUT_COMPLETO,
  },
} as const;

export const PRODUCT_CURRENCY = 'BRL';

/**
 * Rastreamento Meta Pixel (Facebook / Instagram Ads).
 * Preencha com o ID numérico real do seu Pixel (ex: '123456789012345').
 * Enquanto permanecer vazio, os scripts externos não serão injetados e os eventos
 * ficarão preparados sem gerar erros de console.
 */
export const META_PIXEL_ID = '';

export function isPlaceholderCheckoutUrl(url: string): boolean {
  const trimmed = url.trim();
  return (
    trimmed === 'INSERIR_LINK_PEPPER_OFERTA_BASICA' ||
    trimmed === 'INSERIR_LINK_PEPPER_OFERTA_COMPLETA' ||
    (!trimmed.startsWith('https://') && !trimmed.startsWith('http://'))
  );
}

/**
 * Preserva parâmetros de rastreamento da URL atual (UTM, fbclid, src, sck)
 * ao encaminhar o visitante para o checkout real da Pepper.
 */
export function buildCheckoutHref(baseUrl: string): string {
  if (isPlaceholderCheckoutUrl(baseUrl)) {
    return '#precos';
  }
  if (typeof window === 'undefined' || !window.location.search) {
    return baseUrl;
  }

  try {
    const target = new URL(baseUrl);
    const currentParams = new URLSearchParams(window.location.search);
    currentParams.forEach((value, key) => {
      if (!target.searchParams.has(key)) {
        target.searchParams.set(key, value);
      }
    });
    return target.toString();
  } catch {
    return baseUrl;
  }
}

export const PRODUCT_IMAGES = {
  heroKit:
    'https://res.cloudinary.com/dvg6hojfs/image/upload/v1795981168/Kit_Natal_Sem_T%C3%A9dio_em_3D_c8h2zb.png',
  familiaNatal: '/src/assets/images/familia_natal_ilustracao_1795370128163.jpg',
  guiaBrincadeiras:
    'https://res.cloudinary.com/dvg6hojfs/image/upload/v1795981959/Kit_Natal_Sem_T%C3%A9dio__40_Brincadeiras_Festivas_1_yng1jg.png',
  bonusNaoPodeRir:
    'https://res.cloudinary.com/dvg6hojfs/image/upload/v1795982422/Desafio_Natalino__N%C3%A3o_Pode_Rir_g4ok8z.png',
  bonusMissaoSecreta:
    'https://res.cloudinary.com/dvg6hojfs/image/upload/v1795982760/Miss%C3%A3o_Secreta__Jogo_Natalino_de_Cartas_n5du9j.png',
  bonusOlimpiadasZoeira:
    'https://res.cloudinary.com/dvg6hojfs/image/upload/v1795983011/Kit_Natalino_de_Desafios_Divertidos_kynvpi.png',
  bonusQuemImpostor:
    'https://res.cloudinary.com/dvg6hojfs/image/upload/v1795983148/B%C3%B4nus_Natalino__Quem_%C3%A9_o_Impostor__l9ig3c.png',
} as const;

export const MAIN_GAME_CATEGORIES = [
  { count: '8', label: 'brincadeiras de integração.' },
  { count: '10', label: 'brincadeiras de risadas e desafios.' },
  { count: '8', label: 'jogos de adivinhação e conhecimentos.' },
  { count: '8', label: 'competições em equipes.' },
  { count: '6', label: 'atividades especiais para adultos.' },
] as const;

export const MAIN_GAME_EXAMPLES = [
  'Quem é Mais Provável?',
  'Bingo da Família',
  'Encontre Alguém Que...',
  'Quem Conhece Melhor a Família?',
  'Adivinhe a Palavra Natalina',
  'Desafio dos 10 Segundos',
  'Natal em Emojis',
  'Mímica Natalina',
  'O Desenho Misterioso',
  'Quem Sou Eu?',
  'Desafio das Pistas',
  'Quiz Natalino em Família',
  'O Discurso Mais Improvisado',
] as const;

export interface BonusItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string[];
  highlights: string[];
  image: string;
  imageAlt: string;
}

export const BONUS_ITEMS: BonusItem[] = [
  {
    id: 'nao-pode-rir',
    code: 'BÔNUS 01',
    title: 'NÃO PODE RIR!',
    subtitle: 'O Desafio das Gargalhadas.',
    description: [
      'Será que você consegue permanecer sério enquanto alguém imita uma galinha em uma entrevista de emprego ou faz uma declaração de amor para uma batata?',
      'Sorteie os desafios, improvise situações absurdas e descubra quem consegue segurar a risada por mais tempo.',
      'Uma brincadeira em que até perder pode ser divertido!',
    ],
    highlights: [
      'Desafios engraçados.',
      'Interpretações e improvisações.',
      'Diversão para diferentes gerações.',
      'Cartões para imprimir e jogar.',
    ],
    image: PRODUCT_IMAGES.bonusNaoPodeRir,
    imageAlt: 'Mockup do jogo digital bônus Não Pode Rir com cartões de desafios engraçados',
  },
  {
    id: 'missao-secreta',
    code: 'BÔNUS 02',
    title: 'MISSÃO SECRETA',
    subtitle: 'Ninguém pode descobrir!',
    description: [
      'Imagine que cada pessoa da festa tenha recebido uma missão secreta e esteja tentando realizá-la sem levantar suspeitas.',
      'Fazer alguém dizer uma palavra inesperada, iniciar uma salva de palmas misteriosa ou convencer outra pessoa a fazer algo engraçado são algumas das possibilidades.',
      'No final, todos revelam suas missões e descobrem o que realmente aconteceu durante a festa.',
    ],
    highlights: [
      'Missões individuais e secretas.',
      'Diversão durante toda a reunião.',
      'Situações inesperadas.',
      'Revelações engraçadas no final.',
    ],
    image: PRODUCT_IMAGES.bonusMissaoSecreta,
    imageAlt: 'Mockup do jogo digital bônus Missão Secreta com cartões e guia de regras',
  },
  {
    id: 'olimpiadas-da-zoeira',
    code: 'BÔNUS 03',
    title: 'OLIMPÍADAS DA ZOEIRA',
    subtitle: 'Desafios de 1 minuto!',
    description: [
      'Transforme sua família e seus amigos em equipes competindo pelo título de grandes campeões da zoeira!',
      'São provas de habilidade, criatividade, equilíbrio e coordenação que utilizam materiais simples do dia a dia.',
      'Prepare-se para competições divertidas, torcida, comemorações exageradas e muitas histórias para contar.',
    ],
    highlights: [
      'Provas rápidas e divertidas.',
      'Competições individuais e em equipes.',
      'Materiais simples.',
      'Placar e materiais de apoio.',
    ],
    image: PRODUCT_IMAGES.bonusOlimpiadasZoeira,
    imageAlt: 'Mockup do jogo digital bônus Olimpíadas da Zoeira com desafios de 1 minuto e placar',
  },
  {
    id: 'quem-e-o-impostor',
    code: 'BÔNUS 04',
    title: 'QUEM É O IMPOSTOR?',
    subtitle: 'Descubra quem está enganando todo mundo!',
    description: [
      'Todos conhecem a palavra secreta, menos um participante.',
      'Enquanto os jogadores dão pistas, o impostor precisa improvisar, disfarçar e convencer os demais de que sabe exatamente do que estão falando.',
      'Quem está mentindo? Quem está falando a verdade? E quem vai acabar entregando o próprio disfarce?',
    ],
    highlights: [
      'Blefe e investigação.',
      'Palavras secretas.',
      'Acusações divertidas.',
      'Rodadas que podem ser jogadas várias vezes.',
    ],
    image: PRODUCT_IMAGES.bonusQuemImpostor,
    imageAlt: 'Mockup do jogo digital bônus Quem é o Impostor? com cartões de palavras secretas e regras',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'produto-fisico',
    question: 'Vou receber um produto físico?',
    answer:
      'Não. O Natal Sem Tédio é um produto 100% digital. Você receberá os materiais correspondentes à oferta escolhida para acessar e imprimir quando necessário.',
  },
  {
    id: 'diferenca-ofertas',
    question: 'Qual é a diferença entre as duas ofertas?',
    answer:
      'A Oferta Básica inclui as 40 Brincadeiras Natalinas. A Oferta Completa inclui o mesmo produto principal e os quatro bônus exclusivos: Não Pode Rir, Missão Secreta, Olimpíadas da Zoeira e Quem é o Impostor?',
  },
  {
    id: 'imprimir-todo-material',
    question: 'Preciso imprimir todo o material?',
    answer:
      'Não. Algumas brincadeiras podem ser conduzidas consultando as instruções diretamente pelo celular. Outras utilizam cartões e fichas que podem ser impressos e recortados.',
  },
  {
    id: 'criancas-e-adultos',
    question: 'Crianças e adultos podem participar?',
    answer:
      'Sim. O kit contém atividades destinadas a diferentes idades. Escolha as brincadeiras mais adequadas aos participantes e siga as orientações de cada uma.',
  },
  {
    id: 'materiais-caros',
    question: 'Preciso comprar materiais caros?',
    answer:
      'Não. Muitas brincadeiras utilizam apenas os cartões, papel, lápis ou objetos comuns encontrados em casa.',
  },
  {
    id: 'depois-do-natal',
    question: 'Posso utilizar as brincadeiras depois do Natal?',
    answer:
      'Sim. Muitas atividades podem ser adaptadas para outras ocasiões. Os quatro bônus da Oferta Completa foram pensados para serem utilizados durante todo o ano.',
  },
  {
    id: 'pagamento-mensal',
    question: 'O pagamento é mensal?',
    answer:
      'Não. Você realiza um pagamento único pelo conteúdo da oferta escolhida.',
  },
  {
    id: 'como-receberei',
    question: 'Como receberei meu material?',
    answer:
      'Após a confirmação do pagamento, você receberá as instruções de acesso de acordo com o processo de entrega da plataforma de vendas.',
  },
];
