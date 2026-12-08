import type {CartItem, CustomerInfo} from '../types';
import {BUSINESS_INFO} from '../data/products.js';

export interface LimaScheduleStatus {
  isOpen: boolean;
  isWednesday: boolean;
  limaTimeLabel: string;
  limaDayLabel: string;
}

/**
 * Evaluates current date and time strictly in America/Lima timezone.
 */
export function getLimaScheduleStatus(now: Date = new Date()): LimaScheduleStatus {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Lima',
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  }).formatToParts(now);

  const getPart = (type: string) =>
    parts.find((p) => p.type === type)?.value ?? '';

  const weekday = getPart('weekday'); // 'Wed' on Wednesday
  const hourRaw = Number(getPart('hour'));
  const hour = hourRaw === 24 ? 0 : hourRaw;
  const minute = Number(getPart('minute'));

  const currentMinutes = hour * 60 + minute;
  const openMinutes = BUSINESS_INFO.openHour * 60 + BUSINESS_INFO.openMinute; // 17:30 = 1050
  const closeMinutes = BUSINESS_INFO.closeHour * 60 + BUSINESS_INFO.closeMinute; // 22:30 = 1350

  const isOpen = currentMinutes >= openMinutes && currentMinutes <= closeMinutes;
  const isWednesday = weekday === 'Wed';

  const limaTimeLabel = new Intl.DateTimeFormat('es-PE', {
    timeZone: 'America/Lima',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(now);

  const limaDayLabel = new Intl.DateTimeFormat('es-PE', {
    timeZone: 'America/Lima',
    weekday: 'long',
  }).format(now);

  return {
    isOpen,
    isWednesday,
    limaTimeLabel,
    limaDayLabel,
  };
}

export interface CartTotals {
  subtotal: number;
  wednesdayDiscount: number;
  discountedUnitsCount: number;
  familiarUnitsCount: number;
  total: number;
}

/**
 * Calculates subtotal and automatic Wednesday 50% OFF on every 2nd Familiar pizza.
 */
export function calculateCartTotals(
  items: CartItem[],
  isWednesday: boolean,
): CartTotals {
  let subtotal = 0;
  const familiarUnitPrices: number[] = [];

  for (const item of items) {
    subtotal += item.unitPrice * item.quantity;
    if (item.category === 'pizzas' && item.size === 'familiar') {
      for (let i = 0; i < item.quantity; i += 1) {
        familiarUnitPrices.push(item.unitPrice);
      }
    }
  }

  let wednesdayDiscount = 0;
  let discountedUnitsCount = 0;

  if (isWednesday && familiarUnitPrices.length >= 2) {
    // Sort descending so each pair discounts the second pizza in the pair
    const sorted = [...familiarUnitPrices].sort((a, b) => b - a);
    for (let i = 1; i < sorted.length; i += 2) {
      wednesdayDiscount += sorted[i] * 0.5;
      discountedUnitsCount += 1;
    }
  }

  return {
    subtotal,
    wednesdayDiscount,
    discountedUnitsCount,
    familiarUnitsCount: familiarUnitPrices.length,
    total: Math.max(0, subtotal - wednesdayDiscount),
  };
}

export function formatSoles(amount: number): string {
  return `S/ ${amount.toFixed(2)}`;
}

export function buildWhatsAppOrderUrl(
  items: CartItem[],
  customer: CustomerInfo,
  totals: CartTotals,
  isWednesday: boolean,
): string {
  const lines: string[] = [];

  lines.push('🍕 *NUEVO PEDIDO — PIZZA NOSTRA* 🇮🇹');
  lines.push('_Sabores de Italia · Huancayo_');
  lines.push('');
  lines.push('📋 *DETALLE DEL PEDIDO:*');

  items.forEach((item, index) => {
    const sizeText =
      item.size === 'familiar'
        ? 'Familiar (35 cm)'
        : item.size === 'mediana'
          ? 'Mediana (25 cm)'
          : '';
    const titleLine = sizeText
      ? `${index + 1}. *${item.quantity}x ${item.name}* (${sizeText}) — ${formatSoles(item.unitPrice * item.quantity)}`
      : `${index + 1}. *${item.quantity}x ${item.name}* — ${formatSoles(item.unitPrice * item.quantity)}`;
    lines.push(titleLine);

    if (item.selectedFlavors && item.selectedFlavors.length > 0) {
      lines.push(`   ✨ Sabores 4x4: ${item.selectedFlavors.join(' · ')}`);
    }
    if (item.note && item.note.trim().length > 0) {
      lines.push(`   📝 Nota: ${item.note.trim()}`);
    }
  });

  lines.push('');
  lines.push(`💵 Subtotal: ${formatSoles(totals.subtotal)}`);
  if (isWednesday && totals.wednesdayDiscount > 0) {
    lines.push(
      `🎉 Promo Miércoles (2da Familiar 50% OFF): -${formatSoles(totals.wednesdayDiscount)}`,
    );
  }
  lines.push(`✅ *TOTAL A PAGAR: ${formatSoles(totals.total)}*`);
  lines.push('');
  lines.push('🛵 *DATOS DE DELIVERY:*');
  lines.push(`👤 Nombre: ${customer.name.trim()}`);
  lines.push(`📱 Celular: ${customer.phone.trim()}`);
  lines.push(`📍 Dirección: ${customer.address.trim()}`);
  if (customer.reference.trim()) {
    lines.push(`🏠 Referencia: ${customer.reference.trim()}`);
  }
  lines.push(`🗺️ Distrito/Zona: ${customer.district}`);
  if (customer.mapsLink.trim()) {
    lines.push(`📌 Ubicación Maps: ${customer.mapsLink.trim()}`);
  }
  lines.push('');
  lines.push(`💳 *Método de pago:* ${customer.paymentMethod}`);
  if (customer.paymentMethod === 'Yape') {
    lines.push('📲 _Adjunto la captura de mi Yape en este chat._');
  }
  lines.push('');
  lines.push('❤️ _¡Gracias por elegir Pizza Nostra!_');

  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encoded}`;
}
