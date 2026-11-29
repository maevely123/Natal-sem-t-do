import { ArrowRight } from 'lucide-react';
import {
  buildCheckoutHref,
  isPlaceholderCheckoutUrl,
  OFFERS,
  type OfferTier,
} from '../config/offer';
import { trackInitiateCheckout } from '../utils/tracking';

interface ScrollToPricingButtonProps {
  label: string;
  targetId?: 'precos' | 'oferta-completa';
  variant?: 'crimson' | 'green' | 'light';
  fullWidthOnMobile?: boolean;
}

export function ScrollToPricingButton({
  label,
  targetId = 'precos',
  variant = 'crimson',
  fullWidthOnMobile = true,
}: ScrollToPricingButtonProps) {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const baseStyles =
    'group inline-flex min-h-[54px] items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-center text-[13px] font-bold leading-snug tracking-wide transition-all duration-150 active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 sm:gap-2.5 sm:px-8 sm:text-base';

  const variantStyles =
    variant === 'crimson'
      ? 'bg-[#C51F30] text-white cta-shadow-red hover:bg-[#A41725] focus-visible:outline-[#14532D]'
      : variant === 'green'
        ? 'bg-[#16833C] text-white cta-shadow-green hover:bg-[#126B31] focus-visible:outline-[#F5C542]'
        : 'bg-white text-[#C51F30] shadow-md hover:bg-[#FFF8E7] focus-visible:outline-[#F5C542]';

  const widthStyles = fullWidthOnMobile ? 'w-full sm:w-auto' : 'w-auto';

  return (
    <a
      href={`#${targetId}`}
      onClick={handleScroll}
      className={`${baseStyles} ${variantStyles} ${widthStyles}`}
    >
      <span className="min-w-0">{label}</span>
      <ArrowRight
        className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 sm:h-5 sm:w-5"
        aria-hidden="true"
      />
    </a>
  );
}

interface OfferCheckoutButtonProps {
  offerTier: OfferTier;
  label: string;
  onPlaceholderCheckout: (offerTier: OfferTier) => void;
}

export function OfferCheckoutButton({
  offerTier,
  label,
  onPlaceholderCheckout,
}: OfferCheckoutButtonProps) {
  const offer = OFFERS[offerTier];
  const isPlaceholder = isPlaceholderCheckoutUrl(offer.checkoutUrl);
  const resolvedHref = buildCheckoutHref(offer.checkoutUrl);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    trackInitiateCheckout(offerTier);
    if (isPlaceholder) {
      e.preventDefault();
      onPlaceholderCheckout(offerTier);
    }
  };

  const baseStyles =
    'group inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-center text-sm font-bold leading-snug tracking-wide transition-all duration-150 active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-base';

  const tierStyles =
    offerTier === 'completa'
      ? 'bg-[#16833C] text-white cta-shadow-green hover:bg-[#126B31] focus-visible:outline-[#14532D]'
      : 'border-2 border-[#14532D] bg-white text-[#14532D] hover:bg-[#14532D] hover:text-white focus-visible:outline-[#C51F30]';

  return (
    <a
      href={resolvedHref}
      onClick={handleClick}
      aria-disabled={isPlaceholder ? undefined : false}
      className={`${baseStyles} ${tierStyles}`}
    >
      <span className="min-w-0">{label}</span>
      <ArrowRight
        className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 sm:h-5 sm:w-5"
        aria-hidden="true"
      />
    </a>
  );
}
