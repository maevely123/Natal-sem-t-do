import { Clock, FileText, Sparkles, Users } from 'lucide-react';

/**
 * Amostra visual ilustrativa de cartões reais das 40 Brincadeiras Natalinas.
 * Mostra exatamente a estrutura de instruções, participantes, duração, materiais e regras,
 * sem inventar quantidades não conferidas de cartões.
 */
export function SampleActivityCardsShowcase() {
  const samples = [
    {
      category: 'Integração',
      title: 'Quem é Mais Provável?',
      participants: '4 ou mais pessoas',
      duration: '15 a 25 min',
      materials: 'Cartões de votação ou leitura direta',
      summary:
        'Cada rodada traz uma pergunta divertida para todos apontarem quem da família combina mais com a situação.',
      accent: 'border-[#C51F30]/25',
      headerBg: 'bg-[#C51F30] text-white',
    },
    {
      category: 'Risadas e Desafios',
      title: 'Desafio dos 10 Segundos',
      participants: 'Grupo ou duplas',
      duration: '10 a 20 min',
      materials: 'Celular com cronômetro + cartões',
      summary:
        'O jogador tem apenas 10 segundos para responder ou cumprir o desafio antes que o tempo acabe.',
      accent: 'border-[#16833C]/30',
      headerBg: 'bg-[#14532D] text-white',
    },
    {
      category: 'Adivinhação e Conhecimentos',
      title: 'Natal em Emojis',
      participants: 'Toda a família',
      duration: '15 min',
      materials: 'Fichas visuais e gabarito',
      summary:
        'Os participantes precisam decifrar filmes, músicas e tradições natalinas representados apenas por emojis.',
      accent: 'border-[#F5C542]/60',
      headerBg: 'bg-[#16833C] text-white',
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {samples.map((card) => (
        <div
          key={card.title}
          className={`flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border bg-white text-left surface-elevated ${card.accent}`}
        >
          <div>
            <div className={`px-4 py-3 ${card.headerBg}`}>
              <p className="text-[11px] font-semibold opacity-90">{card.category}</p>
              <h4 className="font-display text-base font-bold leading-snug">
                {card.title}
              </h4>
            </div>

            <div className="space-y-2.5 p-4 text-xs text-[#525252]">
              <p className="leading-relaxed text-[#202020]">{card.summary}</p>
              <div className="space-y-1.5 border-t border-[#EADFC8] pt-2.5">
                <div className="flex items-center gap-2">
                  <Users className="h-3.5 w-3.5 shrink-0 text-[#14532D]" aria-hidden="true" />
                  <span>
                    <strong className="text-[#202020]">Participantes:</strong> {card.participants}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-[#C51F30]" aria-hidden="true" />
                  <span>
                    <strong className="text-[#202020]">Duração:</strong> {card.duration}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <FileText className="h-3.5 w-3.5 shrink-0 text-[#8C6200]" aria-hidden="true" />
                  <span>
                    <strong className="text-[#202020]">Materiais:</strong> {card.materials}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 border-t border-[#EADFC8] bg-[#FFF8E7]/70 px-4 py-2 text-[11px] font-semibold text-[#14532D]">
            <Sparkles className="h-3.5 w-3.5 text-[#C51F30]" aria-hidden="true" />
            <span>Inclui regras e instruções de aplicação</span>
          </div>
        </div>
      ))}
    </div>
  );
}
