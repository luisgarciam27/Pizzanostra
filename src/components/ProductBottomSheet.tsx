import React, {useEffect, useState} from 'react';
import {Check, Minus, Plus, RotateCcw, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {PIZZA_FLAVORS} from '../data/products.js';
import type {PizzaSize, Product} from '../types';
import {formatSoles} from '../utils/limaTime';

interface ProductBottomSheetProps {
  product: Product | null;
  initialSize?: PizzaSize;
  onClose: () => void;
  onAddToCart: (payload: {
    product: Product;
    size?: PizzaSize;
    quantity: number;
    note: string;
    selectedFlavors?: string[];
    sourceEl: HTMLElement;
  }) => void;
}

export const ProductBottomSheet: React.FC<ProductBottomSheetProps> = ({
  product,
  initialSize = 'familiar',
  onClose,
  onAddToCart,
}) => {
  const [size, setSize] = useState<PizzaSize>(initialSize);
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState('');
  const [selectedFlavors, setSelectedFlavors] = useState<string[]>([]);

  useEffect(() => {
    if (product) {
      setSize(initialSize);
      setQuantity(1);
      setNote('');
      setSelectedFlavors([]);
    }
  }, [product, initialSize]);

  if (!product) return null;

  const hasSizes = product.category === 'pizzas';
  const unitPrice =
    product.fixedPrice !== undefined
      ? product.fixedPrice
      : size === 'mediana'
        ? product.priceMediana ?? 0
        : product.priceFamiliar ?? 0;

  const is4x4 = Boolean(product.isPromo4x4);
  const flavorsRemaining = is4x4 ? Math.max(0, 4 - selectedFlavors.length) : 0;
  const canAdd = !is4x4 || selectedFlavors.length === 4;

  const handleToggleFlavor = (flavor: string) => {
    if (selectedFlavors.length < 4) {
      setSelectedFlavors((prev) => [...prev, flavor]);
    } else {
      // Replace the last slot so user can quickly swap
      setSelectedFlavors((prev) => [...prev.slice(0, 3), flavor]);
    }
  };

  const handleRemoveSlot = (slotIndex: number) => {
    setSelectedFlavors((prev) => prev.filter((_, idx) => idx !== slotIndex));
  };

  return (
    <AnimatePresence>
      <motion.div
        key="sheet-backdrop"
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        exit={{opacity: 0}}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 backdrop-blur-sm sm:items-center sm:p-4"
      >
        <motion.div
          key="sheet-panel"
          initial={{y: '100%'}}
          animate={{y: 0}}
          exit={{y: '100%'}}
          transition={{duration: 0.3, ease: [0.16, 1, 0.3, 1]}}
          onClick={(e) => e.stopPropagation()}
          className="flex max-h-[92dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-[#FAF5EB] text-stone-900 shadow-2xl dark:bg-[#1A1512] dark:text-[#F5ECD9] sm:rounded-3xl"
        >
          {/* Header Image */}
          <div className="relative h-48 w-full shrink-0 overflow-hidden bg-stone-900 sm:h-60">
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className={`h-full w-full object-cover ${
                product.imagePosition ?? 'object-center'
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/30" />

            {/* Drag Handle */}
            <div className="absolute top-2.5 left-1/2 h-1.5 w-10 -translate-x-1/2 rounded-full bg-white/60 sm:hidden" />

            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar detalle"
              className="absolute top-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md transition hover:bg-black/70"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="absolute right-4 bottom-3 left-4 text-white">
              <p className="text-xs font-medium text-[#F27A1A]">
                {product.tag ?? 'PIZZA NOSTRA'}
              </p>
              <h2 className="font-display text-xl font-bold leading-tight sm:text-2xl">
                {product.name}
              </h2>
            </div>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 space-y-4 overflow-y-auto overscroll-contain p-4 sm:space-y-5 sm:p-5">
            <p className="text-sm leading-relaxed text-stone-600 dark:text-[#F5ECD9]/80">
              {product.description}
            </p>

            {/* Size Selector */}
            {hasSizes && (
              <div>
                <p className="mb-2 text-xs font-semibold tracking-wide text-stone-500 uppercase dark:text-[#F5ECD9]/60">
                  Elige el tamaño
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setSize('familiar')}
                    className={`flex min-h-[58px] flex-col items-start justify-center rounded-2xl border p-3 text-left transition ${
                      size === 'familiar'
                        ? 'border-[#8B1E1E] bg-[#8B1E1E]/10 dark:border-[#F27A1A] dark:bg-[#F27A1A]/15'
                        : 'border-stone-200 bg-white dark:border-[#F5ECD9]/10 dark:bg-[#241D19]'
                    }`}
                  >
                    <span className="text-sm font-bold">Familiar (35 cm)</span>
                    <span className="tabular-nums text-xs font-semibold text-[#8B1E1E] dark:text-[#F27A1A]">
                      {formatSoles(product.priceFamiliar ?? 0)}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSize('mediana')}
                    className={`flex min-h-[58px] flex-col items-start justify-center rounded-2xl border p-3 text-left transition ${
                      size === 'mediana'
                        ? 'border-[#8B1E1E] bg-[#8B1E1E]/10 dark:border-[#F27A1A] dark:bg-[#F27A1A]/15'
                        : 'border-stone-200 bg-white dark:border-[#F5ECD9]/10 dark:bg-[#241D19]'
                    }`}
                  >
                    <span className="text-sm font-bold">Mediana (25 cm)</span>
                    <span className="tabular-nums text-xs font-semibold text-[#8B1E1E] dark:text-[#F27A1A]">
                      {formatSoles(product.priceMediana ?? 0)}
                    </span>
                  </button>
                </div>
              </div>
            )}

            {/* 4x4 Flavor Builder */}
            {is4x4 && (
              <div className="rounded-2xl border border-stone-200 bg-white p-3.5 dark:border-[#F5ECD9]/10 dark:bg-[#241D19] sm:p-4">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    {/* Visual 4-Quarter Pizza Diagram */}
                    <svg
                      viewBox="0 0 64 64"
                      className="h-12 w-12 shrink-0"
                      aria-hidden="true"
                    >
                      <circle cx="32" cy="32" r="30" fill="#F27A1A" opacity="0.25" />
                      {/* Q1 Top-Left */}
                      <path
                        d="M32 32 L32 5 A27 27 0 0 0 5 32 Z"
                        fill={selectedFlavors[0] ? '#8B1E1E' : 'currentColor'}
                        fillOpacity={selectedFlavors[0] ? 0.9 : 0.12}
                        stroke="#F5ECD9"
                        strokeWidth="1.5"
                      />
                      {/* Q2 Top-Right */}
                      <path
                        d="M32 32 L59 32 A27 27 0 0 0 32 5 Z"
                        fill={selectedFlavors[1] ? '#1F4D2B' : 'currentColor'}
                        fillOpacity={selectedFlavors[1] ? 0.92 : 0.12}
                        stroke="#F5ECD9"
                        strokeWidth="1.5"
                      />
                      {/* Q3 Bottom-Right */}
                      <path
                        d="M32 32 L32 59 A27 27 0 0 0 59 32 Z"
                        fill={selectedFlavors[2] ? '#F27A1A' : 'currentColor'}
                        fillOpacity={selectedFlavors[2] ? 0.92 : 0.12}
                        stroke="#F5ECD9"
                        strokeWidth="1.5"
                      />
                      {/* Q4 Bottom-Left */}
                      <path
                        d="M32 32 L5 32 A27 27 0 0 0 32 59 Z"
                        fill={selectedFlavors[3] ? '#A83232' : 'currentColor'}
                        fillOpacity={selectedFlavors[3] ? 0.92 : 0.12}
                        stroke="#F5ECD9"
                        strokeWidth="1.5"
                      />
                    </svg>
                    <div>
                      <p className="text-sm font-bold">
                        Arma tus 4 sabores ({selectedFlavors.length}/4)
                      </p>
                      <p className="text-xs text-stone-500 dark:text-[#F5ECD9]/65">
                        Elige 4 sabores para tu familiar + gaseosa
                      </p>
                    </div>
                  </div>
                  {selectedFlavors.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSelectedFlavors([])}
                      className="flex min-h-[36px] shrink-0 items-center gap-1 rounded-xl px-2.5 text-xs font-semibold text-stone-500 hover:bg-stone-100 dark:text-[#F5ECD9]/70 dark:hover:bg-white/10"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Limpiar
                    </button>
                  )}
                </div>

                {/* 4 Selected Quarter Slots */}
                <div className="mb-3.5 grid grid-cols-2 gap-2">
                  {[0, 1, 2, 3].map((slotIdx) => {
                    const chosen = selectedFlavors[slotIdx];
                    return (
                      <button
                        key={slotIdx}
                        type="button"
                        disabled={!chosen}
                        onClick={() => chosen && handleRemoveSlot(slotIdx)}
                        className={`flex min-h-[42px] items-center justify-between rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                          chosen
                            ? 'border-[#1F4D2B] bg-[#1F4D2B]/15 text-[#1F4D2B] dark:border-[#F27A1A]/60 dark:bg-[#F27A1A]/15 dark:text-[#F5ECD9]'
                            : 'border-dashed border-stone-300 text-stone-400 dark:border-[#F5ECD9]/20 dark:text-[#F5ECD9]/40'
                        }`}
                      >
                        <span className="truncate">
                          {slotIdx + 1}/4 · {chosen ?? 'Por elegir'}
                        </span>
                        {chosen && <X className="ml-1 h-3.5 w-3.5 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {/* Flavor Choices */}
                <div className="grid grid-cols-2 gap-2">
                  {PIZZA_FLAVORS.map((flavor) => {
                    const count = selectedFlavors.filter(
                      (f) => f === flavor,
                    ).length;
                    return (
                      <button
                        key={flavor}
                        type="button"
                        onClick={() => handleToggleFlavor(flavor)}
                        className={`flex min-h-[44px] items-center justify-between rounded-xl border px-3 py-2 text-left text-xs font-semibold transition active:scale-95 ${
                          count > 0
                            ? 'border-[#8B1E1E] bg-[#8B1E1E] text-white dark:border-[#F27A1A] dark:bg-[#F27A1A]'
                            : 'border-stone-200 bg-stone-50 text-stone-800 hover:bg-stone-100 dark:border-[#F5ECD9]/10 dark:bg-[#1A1512] dark:text-[#F5ECD9]'
                        }`}
                      >
                        <span className="truncate">{flavor}</span>
                        {count > 0 ? (
                          <span className="ml-1.5 flex items-center gap-0.5 text-[11px] font-bold">
                            <Check className="h-3.5 w-3.5" />
                            {count > 1 ? `×${count}` : ''}
                          </span>
                        ) : (
                          <Plus className="ml-1.5 h-3.5 w-3.5 opacity-60" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity & Optional Note */}
            <div className="flex items-center justify-between rounded-2xl border border-stone-200 bg-white px-4 py-3 dark:border-[#F5ECD9]/10 dark:bg-[#241D19]">
              <span className="text-sm font-semibold">Cantidad</span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Disminuir cantidad"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-stone-200 bg-stone-50 text-stone-800 transition active:scale-90 dark:border-[#F5ECD9]/15 dark:bg-[#1A1512] dark:text-[#F5ECD9]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="tabular-nums min-w-[24px] text-center text-base font-bold">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Aumentar cantidad"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-stone-200 bg-stone-50 text-stone-800 transition active:scale-90 dark:border-[#F5ECD9]/15 dark:bg-[#1A1512] dark:text-[#F5ECD9]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="pizza-note"
                className="mb-1.5 block text-xs font-semibold tracking-wide text-stone-500 uppercase dark:text-[#F5ECD9]/60"
              >
                Nota opcional
              </label>
              <input
                id="pizza-note"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Ej: sin aceitunas, bien dorada, extra orégano..."
                className="w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-[16px] text-stone-900 placeholder:text-stone-400 focus:border-[#F27A1A] focus:outline-none dark:border-[#F5ECD9]/15 dark:bg-[#241D19] dark:text-[#F5ECD9] dark:placeholder:text-[#F5ECD9]/40 sm:text-sm"
              />
            </div>
          </div>

          {/* Sticky Footer CTA */}
          <div className="border-t border-stone-200 bg-[#FAF5EB] px-4 pt-3.5 pb-[max(1rem,env(safe-area-inset-bottom))] dark:border-[#F5ECD9]/10 dark:bg-[#1A1512]">
            <button
              type="button"
              disabled={!canAdd}
              onClick={(e) =>
                onAddToCart({
                  product,
                  size: hasSizes ? size : undefined,
                  quantity,
                  note,
                  selectedFlavors: is4x4 ? selectedFlavors : undefined,
                  sourceEl: e.currentTarget,
                })
              }
              className={`tabular-nums flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold text-white shadow-lg transition active:scale-[0.98] ${
                canAdd
                  ? 'bg-[#F27A1A] shadow-[#F27A1A]/25 hover:bg-[#e16b0e]'
                  : 'cursor-not-allowed bg-stone-400 opacity-75 dark:bg-stone-700'
              }`}
            >
              {canAdd
                ? `Agregar a la canasta · ${formatSoles(unitPrice * quantity)}`
                : `Elige ${flavorsRemaining} ${flavorsRemaining === 1 ? 'sabor' : 'sabores'} más para continuar`}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
