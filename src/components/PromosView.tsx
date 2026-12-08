import React from 'react';
import {Calendar, ChevronRight, Sparkles} from 'lucide-react';
import type {PizzaSize, Product} from '../types';
import type {LimaScheduleStatus} from '../utils/limaTime';
import {ProductCard} from './ProductCard';

interface PromosViewProps {
  promosAndCombos: Product[];
  schedule: LimaScheduleStatus;
  onOpenSheet: (product: Product, preferredSize?: PizzaSize) => void;
  onQuickAdd: (
    product: Product,
    size: PizzaSize | undefined,
    sourceEl: HTMLElement,
  ) => void;
  onGoToMenu: () => void;
}

export const PromosView: React.FC<PromosViewProps> = ({
  promosAndCombos,
  schedule,
  onOpenSheet,
  onQuickAdd,
  onGoToMenu,
}) => {
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-stone-900 dark:text-[#F5ECD9] sm:text-3xl">
          Promociones y Combos
        </h1>
        <p className="mt-1 text-sm text-stone-600 dark:text-[#F5ECD9]/70">
          Hechas con ingredientes de calidad y mucho amor
        </p>
      </div>

      {/* Promo Miércoles Highlight Card */}
      <div className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm dark:border-[#F5ECD9]/15 dark:bg-[#1E1916]">
        <div className="grid items-stretch lg:grid-cols-5">
          <div className="relative h-52 lg:col-span-2 lg:h-full">
            <img
              src="/assets/aistudio/IMG-20261207-WA0102_ded4b72c.jpg"
              alt="Carta y Promo Miércoles Pizza Nostra"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-bottom"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-black/20" />
          </div>

          <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-3">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#8B1E1E] dark:text-[#F27A1A]">
                <Calendar className="h-4 w-4" />
                <span>
                  {schedule.isWednesday
                    ? '¡ACTIVA HOY MIÉRCOLES!'
                    : `Hoy es ${schedule.limaDayLabel} · Válida todos los miércoles`}
                </span>
              </div>

              <h2 className="font-display mt-2 text-2xl font-bold text-stone-900 dark:text-[#F5ECD9] sm:text-3xl">
                Promo Miércoles: 2da Pizza Familiar al 50% OFF
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-[#F5ECD9]/75">
                Todos los miércoles (hora de Perú), al agregar 2 o más pizzas
                familiares (35 cm) a tu canasta, la segunda unidad recibe
                automáticamente el 50% de descuento.
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onGoToMenu}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-2xl bg-[#1F4D2B] px-5 py-2.5 text-sm font-bold text-[#F5ECD9] transition hover:bg-[#276136] active:scale-95"
              >
                <Sparkles className="h-4 w-4 text-[#F27A1A]" />
                <span>Elegir pizzas familiares</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Combos & 4x4 Grid */}
      <div>
        <h2 className="font-display mb-3 text-xl font-bold text-stone-900 dark:text-[#F5ECD9]">
          Combos con Pepsi y Familiar 4x4
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {promosAndCombos.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              onOpenSheet={onOpenSheet}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
