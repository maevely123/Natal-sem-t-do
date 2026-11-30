import { useEffect, useState } from 'react';
import {
  Check,
  Clock,
  FileText,
  Gift,
  HeartHandshake,
  HelpCircle,
  Lock,
  MessageCircle,
  Printer,
  Scissors,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  TreePine,
  Users,
  X,
} from 'lucide-react';
import {
  OfferCheckoutButton,
  ScrollToPricingButton,
} from './components/CheckoutButton';
import { CheckoutNoticeModal } from './components/CheckoutNoticeModal';
import { FaqAccordion } from './components/FaqAccordion';
import { SampleActivityCardsShowcase } from './components/ProductMockupPreviews';
import { ResilientImage } from './components/ResilientImage';
import {
  BONUS_ITEMS,
  FAQ_ITEMS,
  MAIN_GAME_CATEGORIES,
  MAIN_GAME_EXAMPLES,
  OFFERS,
  type OfferTier,
  PRODUCT_BIG_IDEA,
  PRODUCT_IMAGES,
  PRODUCT_NAME,
} from './config/offer';
import { removeNetlifyBadge } from './utils/removeNetlifyBadge';
import {
  trackPageAndViewContent,
  trackPurchaseConfirmed,
} from './utils/tracking';

export default function App() {
  const [modalTier, setModalTier] = useState<OfferTier | null>(null);

  useEffect(() => {
    const disconnectObserver = removeNetlifyBadge();

    trackPageAndViewContent();

    // Dispara Purchase apenas se houver confirmação explícita na URL com identificador único de transação
    const params = new URLSearchParams(window.location.search);
    const status = params.get('compra');
    const transactionId = params.get('tx');
    const tierParam = params.get('oferta');
    const confirmedTier: OfferTier =
      tierParam === 'basica' ? 'basica' : 'completa';

    if (status === 'confirmada' && transactionId) {
      trackPurchaseConfirmed(confirmedTier, transactionId);
    }

    return disconnectObserver;
  }, []);

  const beforeItems = [
    'Pessoas distraídas no celular.',
    'Pouca interação.',
    'Falta de ideias para animar a reunião.',
    'A diversão termina depois da ceia.',
  ];

  const afterItems = [
    'Família reunida e participando.',
    'Competições engraçadas.',
    'Gargalhadas espontâneas.',
    'Histórias e momentos para recordar.',
  ];

  const howItWorksSteps = [
    {
      step: 'ETAPA 1',
      title: 'Escolha sua oferta',
      description: 'Selecione a versão básica ou completa do Natal Sem Tédio.',
      icon: Smartphone,
      accent: 'bg-[#C51F30]/10 text-[#C51F30]',
    },
    {
      step: 'ETAPA 2',
      title: 'Receba seu material digital',
      description:
        'Após a confirmação do pagamento, acesse os materiais correspondentes à oferta escolhida.',
      icon: FileText,
      accent: 'bg-[#14532D]/10 text-[#14532D]',
    },
    {
      step: 'ETAPA 3',
      title: 'Prepare as brincadeiras',
      description:
        'Escolha as atividades e imprima e recorte os cartões quando necessário.',
      icon: Printer,
      secondaryIcon: Scissors,
      accent: 'bg-[#F5C542]/25 text-[#8C6200]',
    },
    {
      step: 'ETAPA 4',
      title: 'Reúna todo mundo e divirta-se',
      description: 'Siga as instruções e deixe a diversão acontecer!',
      icon: Users,
      accent: 'bg-[#16833C]/15 text-[#16833C]',
    },
  ];

  const emotionalBenefits = [
    {
      icon: Users,
      text: 'Mais interação entre familiares e amigos.',
    },
    {
      icon: Sparkles,
      text: 'Momentos de risadas espontâneas.',
    },
    {
      icon: HeartHandshake,
      text: 'Atividades para diferentes gerações.',
    },
    {
      icon: Clock,
      text: 'Menos tempo planejando brincadeiras.',
    },
    {
      icon: Star,
      text: 'Novas histórias e memórias.',
    },
    {
      icon: Gift,
      text: 'Diversão que pode continuar durante o ano com os bônus da Oferta Completa.',
    },
  ];

  const comparisonRows = [
    { feature: '40 Brincadeiras Natalinas', basica: true, completa: true },
    { feature: 'Não Pode Rir', basica: false, completa: true },
    { feature: 'Missão Secreta', basica: false, completa: true },
    { feature: 'Olimpíadas da Zoeira', basica: false, completa: true },
    { feature: 'Quem é o Impostor?', basica: false, completa: true },
  ];

  return (
    <div
      id="topo"
      className="min-h-screen w-full overflow-x-clip bg-[#FFF8E7] text-[#202020]"
    >
      <main>
        {/* SEÇÃO 4 — HERO */}
        <section
          id="hero-section"
          className="relative overflow-hidden border-b border-[#EADFC8] bg-gradient-to-b from-[#FFF8E7] via-[#FFF8E7] to-white pt-7 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#F5C542]/18 blur-3xl sm:h-96 sm:w-[34rem]"
          />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-bold tracking-wide text-[#14532D] sm:text-sm">
                🎄 O KIT DE DIVERSÃO PARA TODA A FAMÍLIA
              </p>

              <h1 className="mt-3 font-display text-[1.75rem] font-bold leading-[1.12] tracking-[-0.015em] text-[#202020] sm:text-4xl lg:text-[3.1rem]">
                Transforme sua ceia de Natal em uma noite de{' '}
                <span className="text-[#C51F30]">gargalhadas</span>,{' '}
                <span className="text-[#16833C]">diversão</span> e{' '}
                <span className="underline decoration-[#F5C542] decoration-4 underline-offset-4">
                  memórias inesquecíveis!
                </span>
              </h1>

              <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-[#525252] sm:text-lg">
                Tenha 40 brincadeiras natalinas prontas para reunir sua família e seus amigos, criar momentos hilários e aproveitar cada segundo juntos, sem precisar passar horas planejando.
              </p>
            </div>

            <div className="mt-7 grid items-center gap-7 sm:mt-10 sm:gap-10 lg:grid-cols-12">
              {/* Mockup Principal Hero */}
              <div className="min-w-0 lg:col-span-6">
                <div className="overflow-hidden rounded-2xl border border-[#EADFC8] bg-white surface-elevated sm:rounded-3xl">
                  <ResilientImage
                    src={PRODUCT_IMAGES.heroKit}
                    alt="Mockup em 3D do kit digital Natal Sem Tédio"
                    preserveAspect
                    priority
                  />
                </div>
              </div>

              {/* Bloco de Benefícios Rápidos + CTA */}
              <div className="min-w-0 lg:col-span-6">
                <div className="rounded-2xl border border-[#EADFC8] bg-white p-5 text-center surface-elevated sm:rounded-3xl sm:p-7">
                  <p className="font-display text-base font-semibold text-[#14532D] sm:text-lg">
                    {PRODUCT_BIG_IDEA}
                  </p>

                  <ul className="mt-5 space-y-3 border-y border-[#EADFC8] py-5 text-left text-sm font-medium text-[#202020] sm:text-base">
                    <li className="flex items-center gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#16833C]/15 text-[#16833C]">
                        <Check className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span>Brincadeiras prontas para usar.</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#16833C]/15 text-[#16833C]">
                        <Check className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span>Diversão para diferentes idades.</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#16833C]/15 text-[#16833C]">
                        <Check className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span>Material digital com cartões para imprimir e recortar.</span>
                    </li>
                  </ul>

                  <div className="mt-6 flex justify-center">
                    <ScrollToPricingButton
                      label="QUERO UM NATAL SEM TÉDIO!"
                      targetId="precos"
                      variant="crimson"
                      fullWidthOnMobile
                    />
                  </div>

                  <p className="mt-3.5 text-xs font-semibold text-[#525252] sm:text-sm">
                    A partir de R$ 10,00 • Pagamento único • Produto digital
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SEÇÃO 5 — IDENTIFICAÇÃO COM O PROBLEMA */}
        <section className="bg-white py-12 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="font-display text-2xl font-bold leading-[1.15] text-[#202020] sm:text-3xl lg:text-4xl">
                O Natal acontece uma vez por ano. Por que deixar essa noite passar como qualquer outra?
              </h2>

              <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#525252] sm:text-base">
                <p>
                  A comida está pronta, a família está reunida e os presentes já foram entregues.
                </p>
                <p>
                  Mas, depois de algum tempo, algumas pessoas ficam no celular, outras se dispersam e aquela noite tão esperada começa a perder a animação.
                </p>
                <p className="font-semibold text-[#14532D]">
                  E se, neste Natal, fosse diferente?
                </p>
                <p>
                  Imagine crianças, adultos, pais, avós e amigos participando de brincadeiras, competindo, contando histórias e dando tantas risadas que ninguém tenha pressa de ir embora.
                </p>
              </div>
            </div>

            {/* Contraste ANTES vs DEPOIS */}
            <div className="mt-9 grid gap-5 sm:mt-12 md:grid-cols-2 md:gap-7">
              <div className="min-w-0 rounded-2xl border border-[#EADFC8] bg-[#FFF8E7]/70 p-5 sm:rounded-3xl sm:p-7">
                <div className="flex items-center justify-between border-b border-[#EADFC8] pb-3">
                  <span className="font-display text-lg font-bold text-[#C51F30]">
                    ANTES
                  </span>
                  <span className="text-xs font-semibold text-[#525252]">
                    Sem atividades preparadas
                  </span>
                </div>
                <ul className="mt-4 space-y-3 text-left text-sm font-medium text-[#202020] sm:text-base">
                  {beforeItems.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C51F30]/15 text-[#C51F30]">
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="min-w-0 rounded-2xl border-2 border-[#16833C]/40 bg-[#FFF8E7] p-5 surface-elevated sm:rounded-3xl sm:p-7">
                <div className="flex items-center justify-between border-b border-[#EADFC8] pb-3">
                  <span className="font-display text-lg font-bold text-[#14532D]">
                    DEPOIS
                  </span>
                  <span className="text-xs font-semibold text-[#16833C]">
                    Com o Natal Sem Tédio
                  </span>
                </div>
                <ul className="mt-4 space-y-3 text-left text-sm font-medium text-[#202020] sm:text-base">
                  {afterItems.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#16833C] text-white">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mx-auto mt-8 max-w-2xl overflow-hidden rounded-2xl border border-[#EADFC8] bg-[#FFF8E7] p-2.5 surface-elevated sm:mt-10 sm:rounded-3xl sm:p-3">
              <ResilientImage
                src={PRODUCT_IMAGES.familiaNatal}
                alt="Família e amigos reunidos rindo e brincando juntos na sala decorada para o Natal"
                className="aspect-video rounded-xl sm:rounded-2xl"
              />
            </div>

            <p className="mt-7 text-center font-display text-xl font-bold text-[#C51F30] sm:mt-9 sm:text-2xl">
              É para isso que existe o Natal Sem Tédio.
            </p>
          </div>
        </section>

        {/* SEÇÃO 6 — APRESENTAÇÃO DA SOLUÇÃO */}
        <section className="bg-[#14532D] py-12 text-white sm:py-20 lg:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="min-w-0 text-center lg:col-span-6 lg:text-left">
                <p className="text-xs font-bold tracking-wide text-[#F5C542] sm:text-sm">
                  Kit Digital de Brincadeiras
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold leading-[1.15] text-white sm:text-3xl lg:text-4xl">
                  Você cuida da ceia. Nós cuidamos da diversão!
                </h2>
                <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#E7F2EC] sm:text-base">
                  <p>
                    Em vez de perder tempo procurando ideias, inventando regras ou preparando atividades complicadas, você terá brincadeiras organizadas, com instruções e materiais auxiliares prontos para utilizar.
                  </p>
                  <p className="font-semibold text-[#F5C542]">
                    É só escolher uma brincadeira, reunir as pessoas e começar a diversão.
                  </p>
                </div>
              </div>

              <div className="min-w-0 lg:col-span-6">
                <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/10 sm:rounded-3xl">
                  <ResilientImage
                    src={PRODUCT_IMAGES.guiaBrincadeiras}
                    alt="Mockup do kit Natal Sem Tédio com 40 Brincadeiras Festivas"
                    preserveAspect
                  />
                </div>
              </div>
            </div>

            <div className="mt-10">
              <p className="mb-4 text-center text-xs font-semibold tracking-wide text-[#F5C542] sm:text-sm">
                Exemplos demonstrativos dos cartões reais do guia
              </p>
              <SampleActivityCardsShowcase />
            </div>
          </div>
        </section>

        {/* SEÇÃO 7 — PRODUTO PRINCIPAL */}
        <section id="brincadeiras" className="py-12 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-display text-2xl font-bold leading-[1.15] text-[#202020] sm:text-3xl lg:text-4xl">
                Conheça as 40 Brincadeiras Natalinas
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#525252] sm:text-base">
                Uma coleção de atividades para diferentes momentos da sua reunião, com opções para crianças, adultos e toda a família.
              </p>
            </div>

            {/* 5 Categorias */}
            <div className="mt-8 grid gap-3 sm:mt-10 sm:grid-cols-2 lg:grid-cols-5">
              {MAIN_GAME_CATEGORIES.map((cat) => (
                <div
                  key={cat.label}
                  className="rounded-2xl border border-[#EADFC8] bg-white p-4 text-center surface-elevated"
                >
                  <p className="font-display text-3xl font-bold text-[#C51F30] tabular-nums">
                    {cat.count}
                  </p>
                  <p className="mt-1 text-xs font-semibold leading-snug text-[#202020] sm:text-sm">
                    {cat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Exemplos de brincadeiras + O que cada atividade traz */}
            <div className="mt-8 grid gap-6 rounded-2xl border border-[#EADFC8] bg-white p-5 surface-elevated sm:mt-10 sm:rounded-3xl sm:p-8 lg:grid-cols-12 lg:gap-10">
              <div className="min-w-0 lg:col-span-7">
                <h3 className="text-center font-display text-lg font-bold text-[#14532D] sm:text-left sm:text-xl">
                  Exemplos de brincadeiras que você vai encontrar
                </h3>
                <ul className="mt-4 grid gap-2.5 text-left sm:grid-cols-2">
                  {MAIN_GAME_EXAMPLES.map((game) => (
                    <li
                      key={game}
                      className="flex items-center gap-2.5 rounded-xl border border-[#EADFC8] bg-[#FFF8E7]/65 px-3.5 py-2.5 text-sm font-medium text-[#202020]"
                    >
                      <Star
                        className="h-3.5 w-3.5 shrink-0 fill-[#F5C542] text-[#8C6200]"
                        aria-hidden="true"
                      />
                      <span>{game}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-[#EADFC8] bg-[#FFF8E7] p-5 lg:col-span-5">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#202020]">
                    Tudo explicado passo a passo
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#525252]">
                    Cada brincadeira foi organizada para que você consiga aplicar na hora, sem improviso e sem dúvidas.
                  </p>
                  <ul className="mt-4 space-y-2.5 text-left text-sm font-medium text-[#202020]">
                    {[
                      'Instruções claras de aplicação.',
                      'Indicação de participantes.',
                      'Duração estimada.',
                      'Materiais necessários (simples e acessíveis).',
                      'Regras completas.',
                      'Conteúdos auxiliares quando aplicável.',
                    ].map((detail) => (
                      <li key={detail} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#16833C]"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <ScrollToPricingButton
                    label="QUERO AS BRINCADEIRAS!"
                    targetId="precos"
                    variant="crimson"
                    fullWidthOnMobile
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SEÇÃO 8 — BÔNUS EXCLUSIVOS DA OFERTA COMPLETA */}
        <section
          id="bonus"
          className="border-y border-[#EADFC8] bg-white py-12 sm:py-20 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <p className="inline-flex items-center gap-2 rounded-lg border border-[#F5C542]/75 bg-[#14532D] px-4 py-1.5 text-xs font-bold tracking-wide text-[#F5C542] pulse-highlight sm:text-sm">
                <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Exclusivo da Oferta Completa</span>
              </p>
              <h2 className="mt-3.5 font-display text-2xl font-bold leading-[1.15] text-[#202020] sm:text-3xl lg:text-4xl">
                E a diversão não precisa acabar quando o Natal terminar...
              </h2>
              <p className="mt-3.5 text-sm leading-relaxed text-[#525252] sm:text-base">
                Escolhendo a Oferta Completa, você também recebe quatro jogos exclusivos para transformar aniversários, churrascos, encontros familiares e confraternizações em momentos especiais durante o ano inteiro.
              </p>
            </div>

            <div className="mt-9 grid gap-6 sm:mt-12 lg:grid-cols-2 lg:gap-8">
              {BONUS_ITEMS.map((bonus) => (
                <article
                  key={bonus.id}
                  className="flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border-2 border-[#14532D]/30 bg-[#FFF2D1] shadow-[0_20px_44px_-14px_rgba(20,83,45,0.24)] transition-transform duration-200 hover:-translate-y-1 sm:rounded-3xl"
                >
                  <div>
                    <div className="flex items-center justify-between border-b-2 border-[#F5C542]/70 bg-gradient-to-r from-[#14532D] via-[#166534] to-[#14532D] px-5 py-3 sm:px-6">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F5C542] px-3 py-1 font-display text-xs font-bold tracking-wider text-[#202020] sm:text-sm">
                        <Gift className="h-3.5 w-3.5 shrink-0 text-[#C51F30]" aria-hidden="true" />
                        <span>{bonus.code}</span>
                      </span>
                      <span className="text-xs font-bold tracking-wide text-[#F5C542]">
                        Oferta Completa
                      </span>
                    </div>

                    <div className="border-b-2 border-[#E7D4A6] bg-[#FFF8E7] p-3 sm:p-4">
                      <div className="overflow-hidden rounded-xl border border-[#DFC996] bg-white sm:rounded-2xl">
                        <ResilientImage
                          src={bonus.image}
                          alt={bonus.imageAlt}
                          preserveAspect
                        />
                      </div>
                    </div>

                    <div className="p-5 sm:p-7">
                      <div className="text-center sm:text-left">
                        <h3 className="font-display text-2xl font-bold text-[#202020]">
                          {bonus.title}
                        </h3>
                        <p className="mt-0.5 text-sm font-bold text-[#C51F30]">
                          {bonus.subtitle}
                        </p>
                      </div>

                      <div className="mt-4 space-y-2.5 text-left text-sm leading-relaxed text-[#3A3A3A]">
                        {bonus.description.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="border-t-2 border-[#E7D4A6] bg-[#FBE5AE]/65 px-5 py-4 sm:px-7 sm:py-5">
                    <ul className="grid gap-2 text-left text-xs font-semibold text-[#202020] sm:grid-cols-2 sm:text-sm">
                      {bonus.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#14532D]"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>

            <div className="mx-auto mt-10 max-w-3xl rounded-2xl border-2 border-[#16833C]/35 bg-[#14532D] p-6 text-center text-white surface-elevated sm:rounded-3xl sm:p-8">
              <p className="font-display text-lg font-bold leading-snug text-[#F5C542] sm:text-2xl">
                Quatro experiências extras de diversão que você poderá aproveitar durante o ano inteiro.
              </p>
              <div className="mt-5 flex justify-center">
                <ScrollToPricingButton
                  label="QUERO O KIT COMPLETO COM OS 4 BÔNUS!"
                  targetId="oferta-completa"
                  variant="green"
                  fullWidthOnMobile
                />
              </div>
            </div>
          </div>
        </section>

        {/* SEÇÃO 9 — COMO FUNCIONA */}
        <section className="py-12 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-display text-2xl font-bold leading-[1.15] text-[#202020] sm:text-3xl lg:text-4xl">
                Começar a diversão é muito mais fácil do que você imagina!
              </h2>
            </div>

            <div className="mt-9 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
              {howItWorksSteps.map((item) => {
                const PrimaryIcon = item.icon;
                const SecondaryIcon = item.secondaryIcon;
                return (
                  <div
                    key={item.step}
                    className="flex min-w-0 flex-col items-center rounded-2xl border border-[#EADFC8] bg-white p-5 text-center surface-elevated sm:p-6"
                  >
                    <div
                      className={`flex h-12 items-center justify-center gap-1.5 rounded-xl px-3 ${item.accent}`}
                    >
                      <PrimaryIcon className="h-5 w-5" aria-hidden="true" />
                      {SecondaryIcon && (
                        <SecondaryIcon className="h-4 w-4" aria-hidden="true" />
                      )}
                    </div>
                    <p className="mt-4 text-xs font-bold tracking-wide text-[#C51F30]">
                      {item.step}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#202020]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#525252]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SEÇÃO 10 — BENEFÍCIOS EMOCIONAIS */}
        <section className="border-t border-[#EADFC8] bg-white py-12 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-bold tracking-wide text-[#14532D] sm:text-sm">
                O que realmente fica da noite de Natal
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold leading-[1.15] text-[#202020] sm:text-3xl lg:text-4xl">
                Mais do que brincadeiras. Momentos que ficam na memória.
              </h2>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#525252] sm:text-base">
                <p>
                  Com o passar dos anos, talvez ninguém se lembre exatamente de tudo o que estava na mesa da ceia ou dos presentes que recebeu.
                </p>
                <p>
                  Mas aquelas situações engraçadas, as competições em família e as gargalhadas inesperadas podem se transformar em histórias que serão contadas por muito tempo.
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {emotionalBenefits.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={benefit.text}
                    className="flex min-w-0 flex-col items-center rounded-2xl border border-[#EADFC8] bg-[#FFF8E7]/65 p-5 text-center sm:p-6"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#14532D]/10 text-[#14532D]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <p className="mt-3.5 text-sm font-semibold leading-relaxed text-[#202020] sm:text-base">
                      {benefit.text}
                    </p>
                  </div>
                );
              })}
            </div>

            <p className="mt-8 text-center font-display text-xl font-bold text-[#14532D] sm:mt-10 sm:text-2xl">
              Neste Natal, reúna pessoas. Colecione memórias.
            </p>
          </div>
        </section>

        {/* SEÇÃO 11 & SEÇÃO 12 — COMPARATIVO E PREÇOS */}
        <section
          id="precos"
          className="border-t border-[#EADFC8] bg-[#FFF8E7] py-12 sm:py-20 lg:py-24"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold tracking-wide text-[#C51F30] sm:text-sm">
                Comparativo e Ofertas
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold leading-[1.15] text-[#202020] sm:text-3xl lg:text-4xl">
                Escolha como você quer aproveitar a diversão
              </h2>
            </div>

            {/* Quadro Comparativo Objetivo */}
            <div className="mt-8 overflow-hidden rounded-2xl border border-[#EADFC8] bg-white surface-elevated sm:mt-10 sm:rounded-3xl">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[300px] border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-[#EADFC8] bg-[#14532D] text-white">
                      <th scope="col" className="px-4 py-3.5 font-display font-bold sm:px-6">
                        O que está incluído
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3.5 text-center font-display font-bold sm:px-5"
                      >
                        Oferta Básica
                      </th>
                      <th
                        scope="col"
                        className="bg-[#16833C] px-3 py-3.5 text-center font-display font-bold text-[#F5C542] sm:px-5"
                      >
                        Oferta Completa
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EADFC8]">
                    {comparisonRows.map((row) => (
                      <tr key={row.feature} className="bg-white">
                        <td className="px-4 py-3 font-medium text-[#202020] sm:px-6">
                          {row.feature}
                        </td>
                        <td className="px-3 py-3 text-center sm:px-5">
                          {row.basica ? (
                            <span className="inline-flex items-center justify-center gap-1 font-semibold text-[#14532D]">
                              <Check className="h-4 w-4 text-[#16833C]" aria-hidden="true" />
                              <span className="sr-only sm:not-sr-only">Incluído</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center justify-center gap-1 text-[#525252]">
                              <X className="h-4 w-4 text-[#C51F30]/70" aria-hidden="true" />
                              <span className="sr-only sm:not-sr-only">Não incluído</span>
                            </span>
                          )}
                        </td>
                        <td className="bg-[#16833C]/5 px-3 py-3 text-center sm:px-5">
                          <span className="inline-flex items-center justify-center gap-1 font-semibold text-[#14532D]">
                            <Check className="h-4 w-4 text-[#16833C]" aria-hidden="true" />
                            <span className="sr-only sm:not-sr-only">Incluído</span>
                          </span>
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-[#FFF8E7]/70 font-bold">
                      <td className="px-4 py-3.5 text-[#202020] sm:px-6">
                        Preço (pagamento único)
                      </td>
                      <td className="px-3 py-3.5 text-center font-display text-base text-[#202020] tabular-nums sm:px-5 sm:text-lg">
                        {OFFERS.basica.priceDisplay}
                      </td>
                      <td className="bg-[#16833C]/10 px-3 py-3.5 text-center font-display text-base text-[#14532D] tabular-nums sm:px-5 sm:text-lg">
                        {OFFERS.completa.priceDisplay}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="border-t border-[#EADFC8] bg-[#FFF8E7] px-4 py-4 text-center sm:px-6">
                <p className="text-xs font-semibold leading-relaxed text-[#14532D] sm:text-sm">
                  Por apenas R$ 14 a mais, você leva as 40 Brincadeiras Natalinas e quatro jogos exclusivos para aproveitar com a família e os amigos durante todo o ano.
                </p>
              </div>
            </div>

            {/* Cards de Preços: Oferta Completa primeiro no mobile (order-1 lg:order-2), Oferta Básica à esquerda no desktop (order-2 lg:order-1) */}
            <div className="mt-8 grid items-stretch gap-6 sm:mt-10 lg:grid-cols-2 lg:gap-8">
              {/* CARD 01 — OFERTA BÁSICA */}
              <div className="order-2 flex min-w-0 flex-col justify-between rounded-2xl border border-[#EADFC8] bg-white p-6 surface-elevated sm:rounded-3xl sm:p-8 lg:order-1">
                <div>
                  <div className="border-b border-[#EADFC8] pb-5 text-center">
                    <h3 className="font-display text-2xl font-bold text-[#202020]">
                      Oferta Básica
                    </h3>
                    <p className="mt-1 text-sm text-[#525252]">
                      A diversão começa aqui.
                    </p>
                    <p className="mt-4 font-display text-4xl font-bold text-[#202020] tabular-nums sm:text-5xl">
                      {OFFERS.basica.priceDisplay}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#525252]">
                      Pagamento único.
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3 text-left text-sm font-medium text-[#202020]">
                    {[
                      '40 Brincadeiras Natalinas.',
                      'Instruções das brincadeiras.',
                      'Materiais auxiliares do produto principal.',
                      'Arquivos digitais.',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#14532D]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-5 rounded-xl border border-[#EADFC8] bg-[#FFF8E7]/70 px-3.5 py-2.5 text-center text-xs font-medium text-[#525252]">
                    Os quatro bônus não estão incluídos.
                  </p>
                </div>

                <div className="mt-6">
                  <OfferCheckoutButton
                    offerTier="basica"
                    label="QUERO A OFERTA BÁSICA"
                    onPlaceholderCheckout={setModalTier}
                  />
                </div>
              </div>

              {/* CARD 02 — OFERTA COMPLETA */}
              <div
                id="oferta-completa"
                className="order-1 flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border-2 border-[#16833C] bg-white surface-elevated sm:rounded-3xl lg:order-2"
              >
                <div className="bg-[#14532D] px-4 py-2.5 text-center">
                  <span className="font-display text-xs font-bold tracking-wider text-[#F5C542] sm:text-sm">
                    MELHOR CUSTO-BENEFÍCIO
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="border-b border-[#EADFC8] pb-5 text-center">
                      <h3 className="font-display text-2xl font-bold text-[#14532D] sm:text-3xl">
                        Oferta Completa
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#525252]">
                        A diversão que vai muito além do Natal.
                      </p>
                      <p className="mt-4 font-display text-5xl font-bold text-[#16833C] tabular-nums">
                        {OFFERS.completa.priceDisplay}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#525252]">
                        Pagamento único.
                      </p>
                    </div>

                    <ul className="mt-6 space-y-3 text-left text-sm font-semibold text-[#202020]">
                      {[
                        '40 Brincadeiras Natalinas.',
                        'Bônus 01 — Não Pode Rir.',
                        'Bônus 02 — Missão Secreta.',
                        'Bônus 03 — Olimpíadas da Zoeira.',
                        'Bônus 04 — Quem é o Impostor?',
                        'Materiais digitais correspondentes aos cinco produtos.',
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#16833C]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 rounded-xl border border-[#F5C542] bg-[#F5C542]/20 px-4 py-3 text-center">
                      <p className="font-display text-sm font-bold text-[#202020] sm:text-base">
                        Leve os 4 bônus por apenas R$ 14 a mais!
                      </p>
                    </div>
                  </div>

                  <div className="mt-6">
                    <OfferCheckoutButton
                      offerTier="completa"
                      label="QUERO O KIT COMPLETO!"
                      onPlaceholderCheckout={setModalTier}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SEÇÃO 13 — GARANTIA E SEGURANÇA */}
        <section className="border-t border-[#EADFC8] bg-white py-12 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="rounded-2xl border border-[#EADFC8] bg-[#FFF8E7]/65 p-6 text-center surface-elevated sm:rounded-3xl sm:p-8">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#14532D]/10 text-[#14532D]">
                <ShieldCheck className="h-6 w-6" aria-hidden="true" />
              </div>

              <h2 className="mt-4 font-display text-2xl font-bold text-[#202020] sm:text-3xl">
                Compra segura e informações da entrega digital
              </h2>
              <p className="mx-auto mt-2.5 max-w-2xl text-sm leading-relaxed text-[#525252] sm:text-base">
                Todo o pagamento é processado diretamente no checkout oficial da plataforma de vendas Pepper, respeitando os termos exibidos na finalização e os direitos legais do consumidor.
              </p>

              <div className="mt-6 grid gap-3 text-left sm:grid-cols-2 lg:grid-cols-3">
                {[
                  {
                    icon: Lock,
                    title: 'Pagamento único',
                    desc: 'Sem assinaturas ou cobranças recorrentes.',
                  },
                  {
                    icon: FileText,
                    title: 'Produto 100% digital',
                    desc: 'Acesso aos arquivos digitais para usar e imprimir.',
                  },
                  {
                    icon: Gift,
                    title: 'Entrega conforme a oferta',
                    desc: 'Liberação dos materiais correspondentes à versão escolhida.',
                  },
                  {
                    icon: MessageCircle,
                    title: 'Informações de suporte',
                    desc: 'Canal de atendimento informado no comprovante do pedido na Pepper.',
                  },
                  {
                    icon: ShieldCheck,
                    title: 'Garantia e reembolso',
                    desc: 'Condições conforme termos cadastrados na plataforma e direitos do consumidor.',
                  },
                  {
                    icon: TreePine,
                    title: 'Sem envio físico',
                    desc: 'Você não paga frete nem aguarda entrega pelos Correios.',
                  },
                ].map((info) => {
                  const Icon = info.icon;
                  return (
                    <div
                      key={info.title}
                      className="rounded-xl border border-[#EADFC8] bg-white p-4"
                    >
                      <div className="flex items-center gap-2 font-display text-sm font-bold text-[#14532D]">
                        <Icon className="h-4 w-4 text-[#C51F30]" aria-hidden="true" />
                        <span>{info.title}</span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#525252]">
                        {info.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* SEÇÃO 14 — PERGUNTAS FREQUENTES */}
        <section id="faq" className="border-t border-[#EADFC8] py-12 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <div className="text-center">
              <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#C51F30]/10 text-[#C51F30]">
                <HelpCircle className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-2xl font-bold leading-tight text-[#202020] sm:text-3xl lg:text-4xl">
                Perguntas frequentes
              </h2>
              <p className="mt-2.5 text-sm text-[#525252] sm:text-base">
                Tire suas dúvidas sobre o funcionamento e o acesso ao Natal Sem Tédio.
              </p>
            </div>

            <div className="mt-8 sm:mt-10">
              <FaqAccordion items={FAQ_ITEMS} />
            </div>
          </div>
        </section>

        {/* SEÇÃO 15 — CTA FINAL */}
        <section className="relative overflow-hidden bg-[#14532D] py-14 text-white sm:py-20 lg:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-[#F5C542]/12 blur-3xl"
          />

          <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
            <h2 className="mx-auto max-w-2xl font-display text-2xl font-bold leading-[1.15] text-white sm:text-4xl">
              Que este Natal seja lembrado pelas risadas, pelas histórias e pelos momentos que vocês viveram juntos.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#E7F2EC] sm:text-lg">
              Você não precisa de uma festa perfeita. Precisa de pessoas especiais, boas brincadeiras e disposição para se divertir.
            </p>

            <div className="mt-7 flex justify-center sm:mt-8">
              <ScrollToPricingButton
                label="QUERO CRIAR MEMÓRIAS COM MINHA FAMÍLIA!"
                targetId="precos"
                variant="light"
                fullWidthOnMobile
              />
            </div>

            <p className="mt-4 text-xs font-medium text-[#F5C542] sm:text-sm">
              {PRODUCT_BIG_IDEA}
            </p>
          </div>
        </section>
      </main>

      {/* RODAPÉ */}
      <footer className="border-t border-[#EADFC8] bg-[#FFF8E7] py-8 text-center sm:py-10">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-4 sm:px-6">
          <div>
            <p className="font-display text-lg font-bold text-[#14532D]">
              {PRODUCT_NAME}
            </p>
            <p className="mt-1 text-xs text-[#525252]">{PRODUCT_BIG_IDEA}</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-[#525252]">
            <a href="#brincadeiras" className="py-1 hover:text-[#202020]">
              40 Brincadeiras
            </a>
            <a href="#bonus" className="py-1 hover:text-[#202020]">
              4 Bônus
            </a>
            <a href="#precos" className="py-1 hover:text-[#202020]">
              Ofertas
            </a>
            <a href="#faq" className="py-1 hover:text-[#202020]">
              Perguntas Frequentes
            </a>
          </div>
        </div>
        <div className="mx-auto mt-5 max-w-5xl border-t border-[#EADFC8] px-4 pt-5 text-xs text-[#525252] sm:mt-6 sm:px-6 sm:pt-6">
          <p>
            © {new Date().getFullYear()} {PRODUCT_NAME}. Produto 100% digital comercializado pela plataforma Pepper.
          </p>
        </div>
      </footer>

      <CheckoutNoticeModal
        selectedTier={modalTier}
        onClose={() => setModalTier(null)}
      />
    </div>
  );
}
