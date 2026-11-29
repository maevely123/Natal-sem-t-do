import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '../config/offer';

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <div className="divide-y divide-[#EADFC8] overflow-hidden rounded-2xl border border-[#EADFC8] bg-white surface-elevated">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const buttonId = `faq-btn-${item.id}`;
        const panelId = `faq-panel-${item.id}`;

        return (
          <div
            key={item.id}
            className={`px-4 transition-colors sm:px-7 ${
              isOpen ? 'bg-[#FFF8E7]/60' : 'bg-white'
            }`}
          >
            <h3 className="font-sans">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="flex min-h-[60px] w-full items-center justify-between gap-4 py-4 text-left text-base font-semibold text-[#202020] transition-colors hover:text-[#C51F30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C51F30] sm:py-5 sm:text-lg"
              >
                <span>{item.question}</span>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                    isOpen
                      ? 'bg-[#C51F30]/10 text-[#C51F30]'
                      : 'bg-[#FFF8E7] text-[#525252]'
                  }`}
                >
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </span>
              </button>
            </h3>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="pb-5 pr-2 text-left text-sm leading-relaxed text-[#525252] sm:text-base"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
