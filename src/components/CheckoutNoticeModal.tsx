import { useEffect, useRef } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { OFFERS, type OfferTier, PRODUCT_CURRENCY, PRODUCT_NAME } from '../config/offer';

interface CheckoutNoticeModalProps {
  selectedTier: OfferTier | null;
  onClose: () => void;
}

export function CheckoutNoticeModal({
  selectedTier,
  onClose,
}: CheckoutNoticeModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!selectedTier) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedTier, onClose]);

  if (!selectedTier) return null;

  const offer = OFFERS[selectedTier];
  const constantName =
    selectedTier === 'completa' ? 'CHECKOUT_COMPLETO' : 'CHECKOUT_BASICO';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#14532D]/75 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-[#EADFC8] bg-[#FFF8E7] p-5 shadow-xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Fechar aviso"
          className="absolute right-3.5 top-3.5 flex h-11 w-11 items-center justify-center rounded-lg text-[#525252] transition-colors hover:bg-white hover:text-[#202020] focus-visible:outline-2 focus-visible:outline-[#C51F30]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#16833C]/15 text-[#14532D]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>

        <h3
          id="checkout-modal-title"
          className="pr-8 font-display text-xl font-bold text-[#202020] sm:text-2xl"
        >
          Link da {offer.name} aguardando configuração
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-[#525252]">
          O botão da <strong className="text-[#202020]">{offer.name}</strong> ({offer.priceDisplay}) está vinculado exclusivamente à constante{' '}
          <code className="rounded bg-white px-1.5 py-0.5 text-xs font-semibold text-[#C51F30]">
            {constantName}
          </code>{' '}
          e bloqueado para navegação até que o link oficial da Pepper seja inserido.
        </p>

        <div className="mt-4 rounded-xl border border-[#EADFC8] bg-white p-4 text-xs leading-relaxed text-[#525252]">
          <p className="font-semibold text-[#202020]">Valor atual da constante:</p>
          <p className="mt-1 break-all font-mono text-[#C51F30]">{offer.checkoutUrl}</p>
          <div className="mt-3 border-t border-[#EADFC8] pt-2.5">
            <p className="font-semibold text-[#14532D]">
              Evento InitiateCheckout preparado:
            </p>
            <p className="mt-0.5 font-mono text-[11px] text-[#202020]">
              {offer.pixelContentName} · {offer.priceNumeric.toFixed(2)} {PRODUCT_CURRENCY}
            </p>
          </div>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-[#525252]">
          Para ativar o checkout real do <strong className="text-[#202020]">{PRODUCT_NAME}</strong>, substitua{' '}
          <code className="font-mono text-[#202020]">{constantName}</code> em{' '}
          <code className="font-mono text-[#202020]">src/config/offer.ts</code> pelo link da Pepper.
        </p>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#14532D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#16833C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C51F30] sm:w-auto"
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
}
