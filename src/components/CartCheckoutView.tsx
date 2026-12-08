import React, {useState} from 'react';
import {
  Check,
  Clock,
  Copy,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {BUSINESS_INFO} from '../data/products.js';
import type {CartItem, CustomerInfo} from '../types';
import {
  buildWhatsAppOrderUrl,
  calculateCartTotals,
  formatSoles,
  type LimaScheduleStatus,
} from '../utils/limaTime';

interface CartCheckoutViewProps {
  items: CartItem[];
  customer: CustomerInfo;
  schedule: LimaScheduleStatus;
  onUpdateQty: (cartId: string, delta: number) => void;
  onRemoveItem: (cartId: string) => void;
  onUpdateCustomer: (patch: Partial<CustomerInfo>) => void;
  onExploreMenu: () => void;
}

export const CartCheckoutView: React.FC<CartCheckoutViewProps> = ({
  items,
  customer,
  schedule,
  onUpdateQty,
  onRemoveItem,
  onUpdateCustomer,
  onExploreMenu,
}) => {
  const [copiedYape, setCopiedYape] = useState(false);
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState('');
  const [formErrors, setFormErrors] = useState<string[]>([]);
  const [showClosedModal, setShowClosedModal] = useState(false);

  const totals = calculateCartTotals(items, schedule.isWednesday);

  const handleCopyYape = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_INFO.yapeRawNumber);
      setCopiedYape(true);
      window.setTimeout(() => setCopiedYape(false), 2400);
    } catch {
      setCopiedYape(false);
    }
  };

  const handleUseLocation = () => {
    if (!('geolocation' in navigator)) {
      setLocationError('Tu navegador no permite obtener la ubicación GPS.');
      return;
    }
    setLocating(true);
    setLocationError('');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(6);
        const lng = pos.coords.longitude.toFixed(6);
        onUpdateCustomer({
          mapsLink: `https://maps.google.com/?q=${lat},${lng}`,
        });
        setLocating(false);
      },
      () => {
        setLocationError(
          'No pudimos acceder a tu ubicación. Puedes escribir tu dirección y referencia.',
        );
        setLocating(false);
      },
      {enableHighAccuracy: true, timeout: 10000},
    );
  };

  const validateCustomer = (): string[] => {
    const errors: string[] = [];
    if (!customer.name.trim()) errors.push('name');
    if (!customer.phone.trim() || customer.phone.trim().length < 7) {
      errors.push('phone');
    }
    if (!customer.address.trim()) errors.push('address');
    return errors;
  };

  const whatsappUrl = buildWhatsAppOrderUrl(
    items,
    customer,
    totals,
    schedule.isWednesday,
  );

  const isFormValid = validateCustomer().length === 0;

  const handleValidateAttempt = (e: React.MouseEvent) => {
    const errors = validateCustomer();
    setFormErrors(errors);
    if (errors.length > 0) {
      e.preventDefault();
      const firstEl = document.getElementById(`field-${errors[0]}`);
      firstEl?.scrollIntoView({behavior: 'smooth', block: 'center'});
      firstEl?.focus();
      return;
    }
    if (!schedule.isOpen) {
      e.preventDefault();
      setShowClosedModal(true);
    }
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
        <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-[#1F4D2B]/15 text-[#1F4D2B] dark:bg-[#F27A1A]/15 dark:text-[#F27A1A]">
          <ShoppingBag className="h-9 w-9" />
        </div>
        <h1 className="font-display text-2xl font-bold text-stone-900 dark:text-[#F5ECD9]">
          Tu canasta está vacía
        </h1>
        <p className="mt-2 max-w-sm text-sm text-stone-600 dark:text-[#F5ECD9]/70">
          Explora nuestras pizzas artesanales, combos con Pepsi o arma tu Promo
          Familiar 4x4.
        </p>
        <button
          type="button"
          onClick={onExploreMenu}
          className="mt-6 min-h-[48px] rounded-2xl bg-[#F27A1A] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#F27A1A]/20 transition hover:bg-[#e16b0e] active:scale-95"
        >
          Explorar la carta
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h1 className="font-display text-2xl font-bold text-stone-900 dark:text-[#F5ECD9] sm:text-3xl">
            Tu Canasta
          </h1>
          <p className="mt-0.5 text-xs text-stone-500 dark:text-[#F5ECD9]/65">
            Solo pedidos por WhatsApp · {BUSINESS_INFO.displayPhone}
          </p>
        </div>
      </div>

      {/* Wednesday Promo Banner */}
      <div
        className={`mb-5 flex items-start gap-3 rounded-2xl border p-3.5 text-xs sm:text-sm ${
          schedule.isWednesday
            ? 'border-[#1F4D2B]/40 bg-[#1F4D2B]/12 text-[#1F4D2B] dark:border-emerald-500/30 dark:bg-[#1F4D2B]/30 dark:text-[#F5ECD9]'
            : 'border-stone-200 bg-white text-stone-600 dark:border-[#F5ECD9]/10 dark:bg-[#1E1916] dark:text-[#F5ECD9]/75'
        }`}
      >
        <Sparkles className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#F27A1A]" />
        <div>
          {schedule.isWednesday ? (
            totals.wednesdayDiscount > 0 ? (
              <p className="font-semibold">
                ¡Promo Miércoles aplicada! Ahorras{' '}
                <span className="tabular-nums font-bold text-[#F27A1A]">
                  {formatSoles(totals.wednesdayDiscount)}
                </span>{' '}
                en tu 2da pizza familiar.
              </p>
            ) : totals.familiarUnitsCount === 1 ? (
              <p className="font-semibold">
                Hoy es miércoles: agrega 1 pizza familiar más y llévala con 50%
                OFF automático.
              </p>
            ) : (
              <p className="font-semibold">
                Hoy es miércoles: tu 2da pizza familiar tiene 50% OFF
                automático.
              </p>
            )
          ) : (
            <p>
              <strong className="font-semibold">Promo Miércoles:</strong> Todos
              los miércoles la 2da pizza familiar tiene 50% OFF automático (hoy
              es {schedule.limaDayLabel} en Huancayo).
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Cart Items + Summary */}
        <div className="space-y-4 lg:col-span-6">
          <div className="divide-y divide-stone-200 rounded-2xl border border-stone-200 bg-white dark:divide-[#F5ECD9]/10 dark:border-[#F5ECD9]/10 dark:bg-[#1E1916]">
            {items.map((item) => (
              <div key={item.cartId} className="flex gap-3.5 p-4">
                <img
                  src={item.image}
                  alt={item.name}
                  referrerPolicy="no-referrer"
                  className="h-20 w-20 shrink-0 rounded-xl object-cover"
                />
                <div className="flex min-w-0 flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="font-display truncate text-base font-bold text-stone-900 dark:text-[#F5ECD9]">
                        {item.name}
                      </h3>
                      {item.size && (
                        <p className="text-xs text-stone-500 dark:text-[#F5ECD9]/60">
                          {item.size === 'familiar'
                            ? 'Familiar · 35 cm'
                            : 'Mediana · 25 cm'}
                        </p>
                      )}
                      {item.selectedFlavors &&
                        item.selectedFlavors.length > 0 && (
                          <p className="mt-0.5 text-xs text-[#8B1E1E] dark:text-[#F27A1A]">
                            4x4: {item.selectedFlavors.join(' · ')}
                          </p>
                        )}
                      {item.note && (
                        <p className="mt-0.5 text-xs italic text-stone-500 dark:text-[#F5ECD9]/60">
                          Nota: {item.note}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.cartId)}
                      aria-label={`Eliminar ${item.name}`}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-stone-400 transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.cartId, -1)}
                        aria-label="Restar unidad"
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 bg-stone-50 text-stone-700 active:scale-90 dark:border-[#F5ECD9]/15 dark:bg-[#14110F] dark:text-[#F5ECD9]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="tabular-nums min-w-[20px] text-center text-sm font-bold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.cartId, 1)}
                        aria-label="Sumar unidad"
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 bg-stone-50 text-stone-700 active:scale-90 dark:border-[#F5ECD9]/15 dark:bg-[#14110F] dark:text-[#F5ECD9]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <span className="tabular-nums text-sm font-bold text-stone-900 dark:text-[#F5ECD9]">
                      {formatSoles(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Totals Card */}
          <div className="space-y-2 rounded-2xl border border-stone-200 bg-white p-4 text-sm dark:border-[#F5ECD9]/10 dark:bg-[#1E1916]">
            <div className="flex justify-between text-stone-600 dark:text-[#F5ECD9]/75">
              <span>Subtotal</span>
              <span className="tabular-nums font-semibold">
                {formatSoles(totals.subtotal)}
              </span>
            </div>
            {totals.wednesdayDiscount > 0 && (
              <div className="flex justify-between text-[#1F4D2B] dark:text-emerald-400">
                <span>Descuento Promo Miércoles (50% OFF)</span>
                <span className="tabular-nums font-bold">
                  -{formatSoles(totals.wednesdayDiscount)}
                </span>
              </div>
            )}
            <div className="flex justify-between border-t border-stone-100 pt-2.5 text-base font-bold text-stone-900 dark:border-[#F5ECD9]/10 dark:text-[#F5ECD9]">
              <span>Total a pagar</span>
              <span className="tabular-nums text-lg text-[#8B1E1E] dark:text-[#F27A1A]">
                {formatSoles(totals.total)}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Delivery Form & Payment */}
        <div className="space-y-4 lg:col-span-6">
          <div className="space-y-3.5 rounded-2xl border border-stone-200 bg-white p-4 dark:border-[#F5ECD9]/10 dark:bg-[#1E1916] sm:p-5">
            <h2 className="font-display text-lg font-bold text-stone-900 dark:text-[#F5ECD9]">
              Datos de Delivery
            </h2>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="field-name"
                  className="mb-1 block text-xs font-semibold text-stone-600 dark:text-[#F5ECD9]/75"
                >
                  Nombre *
                </label>
                <input
                  id="field-name"
                  type="text"
                  value={customer.name}
                  onChange={(e) => {
                    onUpdateCustomer({name: e.target.value});
                    setFormErrors((prev) => prev.filter((x) => x !== 'name'));
                  }}
                  placeholder="Tu nombre completo"
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-[16px] focus:outline-none dark:bg-[#14110F] sm:text-sm ${
                    formErrors.includes('name')
                      ? 'border-red-500'
                      : 'border-stone-200 focus:border-[#F27A1A] dark:border-[#F5ECD9]/15'
                  }`}
                />
              </div>

              <div>
                <label
                  htmlFor="field-phone"
                  className="mb-1 block text-xs font-semibold text-stone-600 dark:text-[#F5ECD9]/75"
                >
                  Celular *
                </label>
                <input
                  id="field-phone"
                  type="tel"
                  inputMode="numeric"
                  value={customer.phone}
                  onChange={(e) => {
                    onUpdateCustomer({phone: e.target.value});
                    setFormErrors((prev) => prev.filter((x) => x !== 'phone'));
                  }}
                  placeholder="999 000 000"
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-[16px] focus:outline-none dark:bg-[#14110F] sm:text-sm ${
                    formErrors.includes('phone')
                      ? 'border-red-500'
                      : 'border-stone-200 focus:border-[#F27A1A] dark:border-[#F5ECD9]/15'
                  }`}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="field-district"
                className="mb-1 block text-xs font-semibold text-stone-600 dark:text-[#F5ECD9]/75"
              >
                Distrito / Zona
              </label>
              <select
                id="field-district"
                value={customer.district}
                onChange={(e) => onUpdateCustomer({district: e.target.value})}
                className="w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-[16px] focus:border-[#F27A1A] focus:outline-none dark:border-[#F5ECD9]/15 dark:bg-[#14110F] sm:text-sm"
              >
                {BUSINESS_INFO.districts.map((dist) => (
                  <option key={dist} value={dist}>
                    {dist}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="field-address"
                className="mb-1 block text-xs font-semibold text-stone-600 dark:text-[#F5ECD9]/75"
              >
                Dirección *
              </label>
              <input
                id="field-address"
                type="text"
                value={customer.address}
                onChange={(e) => {
                  onUpdateCustomer({address: e.target.value});
                  setFormErrors((prev) => prev.filter((x) => x !== 'address'));
                }}
                placeholder="Av. / Jr. / Calle y número de casa"
                className={`w-full rounded-xl border px-3.5 py-2.5 text-[16px] focus:outline-none dark:bg-[#14110F] sm:text-sm ${
                  formErrors.includes('address')
                    ? 'border-red-500'
                    : 'border-stone-200 focus:border-[#F27A1A] dark:border-[#F5ECD9]/15'
                }`}
              />
            </div>

            <div>
              <label
                htmlFor="field-reference"
                className="mb-1 block text-xs font-semibold text-stone-600 dark:text-[#F5ECD9]/75"
              >
                Referencia
              </label>
              <input
                id="field-reference"
                type="text"
                value={customer.reference}
                onChange={(e) => onUpdateCustomer({reference: e.target.value})}
                placeholder="Ej: frente al parque, casa de dos pisos"
                className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-[16px] focus:border-[#F27A1A] focus:outline-none dark:border-[#F5ECD9]/15 dark:bg-[#14110F] sm:text-sm"
              />
            </div>

            {/* Geolocation Button */}
            <div className="pt-1">
              <button
                type="button"
                onClick={handleUseLocation}
                disabled={locating}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-stone-200 bg-stone-50 px-4 py-2.5 text-xs font-semibold text-stone-800 transition hover:bg-stone-100 active:scale-[0.99] dark:border-[#F5ECD9]/15 dark:bg-[#14110F] dark:text-[#F5ECD9] dark:hover:bg-white/5"
              >
                <MapPin className="h-4 w-4 text-[#F27A1A]" />
                <span>
                  {locating
                    ? 'Obteniendo ubicación...'
                    : customer.mapsLink
                      ? 'Actualizar mi ubicación GPS'
                      : 'Usar mi ubicación (Google Maps)'}
                </span>
              </button>

              {customer.mapsLink && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#1F4D2B] dark:text-emerald-400">
                  <Check className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">
                    Ubicación lista: {customer.mapsLink}
                  </span>
                </p>
              )}

              {locationError && (
                <p className="mt-1.5 text-xs text-red-500">{locationError}</p>
              )}
            </div>

            {formErrors.length > 0 && (
              <p className="text-xs font-medium text-red-500">
                Completa tu nombre, celular y dirección para enviar el pedido.
              </p>
            )}
          </div>

          {/* Payment Method */}
          <div className="space-y-3.5 rounded-2xl border border-stone-200 bg-white p-5 dark:border-[#F5ECD9]/10 dark:bg-[#1E1916]">
            <h2 className="font-display text-lg font-bold text-stone-900 dark:text-[#F5ECD9]">
              Método de pago
            </h2>

            <div className="grid grid-cols-2 gap-3">
              {(['Yape', 'Efectivo'] as const).map((method) => {
                const active = customer.paymentMethod === method;
                return (
                  <button
                    key={method}
                    type="button"
                    onClick={() => onUpdateCustomer({paymentMethod: method})}
                    className={`min-h-[48px] rounded-xl border px-4 py-2.5 text-sm font-bold transition ${
                      active
                        ? 'border-[#8B1E1E] bg-[#8B1E1E] text-[#F5ECD9] dark:border-[#F27A1A] dark:bg-[#F27A1A] dark:text-white'
                        : 'border-stone-200 bg-stone-50 text-stone-700 dark:border-[#F5ECD9]/15 dark:bg-[#14110F] dark:text-[#F5ECD9]/80'
                    }`}
                  >
                    {method}
                  </button>
                );
              })}
            </div>

            {/* Highlighted Yape Card */}
            {customer.paymentMethod === 'Yape' && (
              <div className="rounded-2xl border border-[#742284]/35 bg-[#742284]/10 p-4 dark:border-[#b84cd1]/35 dark:bg-[#742284]/25">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[#5a1768] dark:text-[#e7b5f5]">
                      Yapea al número oficial
                    </p>
                    <p className="tabular-nums mt-0.5 text-xl font-extrabold tracking-tight text-stone-900 dark:text-white">
                      {BUSINESS_INFO.yapeNumber}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyYape}
                    className="flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-xl bg-[#742284] px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#5f1b6d] active:scale-95"
                  >
                    {copiedYape ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copiar número</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#742284]/20 pt-2.5 text-xs">
                  <span className="font-medium text-stone-700 dark:text-[#F5ECD9]/85">
                    Monto a pagar:{' '}
                    <strong className="tabular-nums text-sm font-bold text-stone-900 dark:text-white">
                      {formatSoles(totals.total)}
                    </strong>
                  </span>
                  <span className="font-semibold text-[#5a1768] dark:text-[#e7b5f5]">
                    Envía la captura del Yape por WhatsApp
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Primary WhatsApp Order Button */}
          {isFormValid && schedule.isOpen ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="tabular-nums flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-[#1F4D2B] px-6 py-4 text-base font-bold text-[#F5ECD9] shadow-xl shadow-black/20 transition hover:bg-[#276136] active:scale-[0.98]"
            >
              <span>Realizar pedido · {formatSoles(totals.total)}</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={handleValidateAttempt}
              className="tabular-nums flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-[#1F4D2B] px-6 py-4 text-base font-bold text-[#F5ECD9] shadow-xl shadow-black/20 transition hover:bg-[#276136] active:scale-[0.98]"
            >
              <span>Realizar pedido · {formatSoles(totals.total)}</span>
            </button>
          )}
        </div>
      </div>

      {/* Closed Hours Confirmation Modal */}
      <AnimatePresence>
        {showClosedModal && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            onClick={() => setShowClosedModal(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{scale: 0.94, opacity: 0}}
              animate={{scale: 1, opacity: 1}}
              exit={{scale: 0.94, opacity: 0}}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl border border-[#F5ECD9]/15 bg-[#1D1815] p-6 text-[#F5ECD9] shadow-2xl"
            >
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F27A1A]/15 text-[#F27A1A]">
                <Clock className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl font-bold">
                Estamos fuera de horario
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#F5ECD9]/80">
                Nuestro horario de atención en Huancayo es de{' '}
                <strong>{BUSINESS_INFO.hoursLabel}</strong> (hora actual:{' '}
                {schedule.limaTimeLabel}). Puedes enviar tu pedido ahora para
                coordinar por WhatsApp cuando abramos.
              </p>

              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setShowClosedModal(false)}
                  className="flex min-h-[48px] flex-1 items-center justify-center rounded-2xl bg-[#1F4D2B] px-4 py-2.5 text-sm font-bold text-[#F5ECD9] transition hover:bg-[#276136]"
                >
                  Enviar pedido igual
                </a>
                <button
                  type="button"
                  onClick={() => setShowClosedModal(false)}
                  className="flex min-h-[48px] items-center justify-center rounded-2xl border border-[#F5ECD9]/15 px-4 py-2.5 text-sm font-semibold text-[#F5ECD9]/80 hover:bg-white/10"
                >
                  Volver
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
