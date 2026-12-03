import {
  META_PIXEL_ID,
  OFFERS,
  type OfferTier,
  PRODUCT_CURRENCY,
  PRODUCT_NAME,
} from '../config/offer';

type FbqCommand = (
  action: 'init' | 'track' | 'trackCustom',
  eventNameOrId: string,
  params?: Record<string, unknown>,
) => void;

declare global {
  interface Window {
    fbq?: FbqCommand;
    _fbq?: unknown;
  }
}

let pixelInitialized = false;
let pageViewTracked = false;
let viewContentTracked = false;

/**
 * Garante que o Meta Pixel esteja inicializado sem duplicar o carregamento já feito no index.html.
 */
export function initMetaPixel(): void {
  if (typeof window === 'undefined' || pixelInitialized) return;
  const trimmedId = META_PIXEL_ID.trim();
  if (!trimmedId || !/^\d+$/.test(trimmedId)) {
    return;
  }

  if (window.fbq) {
    pixelInitialized = true;
    pageViewTracked = true;
    return;
  }

  const n: any = function (...args: unknown[]) {
    if (n.callMethod) {
      n.callMethod(...args);
    } else {
      n.queue.push(args);
    }
  };
  if (!window._fbq) window._fbq = n;
  n.push = n;
  n.loaded = true;
  n.version = '2.0';
  n.queue = [];
  window.fbq = n;

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  const firstScript = document.getElementsByTagName('script')[0];
  firstScript?.parentNode?.insertBefore(script, firstScript);

  window.fbq?.('init', trimmedId);
  pixelInitialized = true;
}

export function trackPageAndViewContent(): void {
  if (typeof window === 'undefined') return;
  initMetaPixel();

  if (window.fbq && META_PIXEL_ID.trim()) {
    if (!pageViewTracked) {
      window.fbq('track', 'PageView');
      pageViewTracked = true;
    }

    if (!viewContentTracked) {
      window.fbq('track', 'ViewContent', {
        content_name: PRODUCT_NAME,
        content_type: 'product',
        currency: PRODUCT_CURRENCY,
      });
      viewContentTracked = true;
    }
  }
}

export function trackInitiateCheckout(offerTier: OfferTier): void {
  if (typeof window === 'undefined') return;
  initMetaPixel();

  const selectedOffer = OFFERS[offerTier];

  if (window.fbq && META_PIXEL_ID.trim()) {
    window.fbq('track', 'InitiateCheckout', {
      content_name: selectedOffer.pixelContentName,
      content_type: 'product',
      value: selectedOffer.priceNumeric,
      currency: PRODUCT_CURRENCY,
    });
  }
}

/**
 * Deve ser chamado SOMENTE após confirmação real de pagamento validada pela Pepper,
 * evitando disparo no clique do botão e evitando duplicação caso o checkout da Pepper
 * já envie Purchase para o mesmo evento/transaction_id.
 */
export function trackPurchaseConfirmed(
  offerTier: OfferTier,
  transactionId: string,
): void {
  if (typeof window === 'undefined' || !transactionId) return;
  const dedupKey = `nst_purchase_${transactionId}`;
  try {
    if (window.sessionStorage.getItem(dedupKey)) {
      return;
    }
  } catch {
    // Segue sem sessionStorage caso bloqueado
  }

  initMetaPixel();
  const selectedOffer = OFFERS[offerTier];

  if (window.fbq && META_PIXEL_ID.trim()) {
    window.fbq('track', 'Purchase', {
      content_name: selectedOffer.pixelContentName,
      content_type: 'product',
      value: selectedOffer.priceNumeric,
      currency: PRODUCT_CURRENCY,
      transaction_id: transactionId,
    });
    try {
      window.sessionStorage.setItem(dedupKey, '1');
    } catch {
      // Ignora erro de escrita em storage
    }
  }
}
