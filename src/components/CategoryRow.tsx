import React from 'react';
import {ChevronRight} from 'lucide-react';
import type {PizzaSize, Product} from '../types';
import {ProductCard} from './ProductCard';

interface CategoryRowProps {
  title: string;
  subtitle?: string;
  products: Product[];
  preferredSize?: PizzaSize;
  onSeeAll?: () => void;
  onOpenSheet: (product: Product, preferredSize?: PizzaSize) => void;
  onQuickAdd: (
    product: Product,
    size: PizzaSize | undefined,
    sourceEl: HTMLElement,
  ) => void;
}

export const CategoryRow: React.FC<CategoryRowProps> = ({
  title,
  subtitle,
  products,
  preferredSize,
  onSeeAll,
  onOpenSheet,
  onQuickAdd,
}) => {
  return (
    <section className="py-4">
      <div className="mx-auto mb-3 flex max-w-7xl items-end justify-between gap-4 px-4 sm:px-6">
        <div>
          <h2 className="font-display text-xl font-bold tracking-tight text-stone-900 dark:text-[#F5ECD9] sm:text-2xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-0.5 text-xs text-stone-500 dark:text-[#F5ECD9]/60">
              {subtitle}
            </p>
          )}
        </div>

        {onSeeAll && (
          <button
            type="button"
            onClick={onSeeAll}
            className="flex min-h-[36px] shrink-0 items-center gap-1 text-xs font-semibold whitespace-nowrap text-[#8B1E1E] transition hover:opacity-80 dark:text-[#F27A1A]"
          >
            <span>Ver todo</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="no-scrollbar mx-auto flex max-w-7xl snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 sm:px-6">
        {products.map((product) => (
          <ProductCard
            key={`${title}-${product.id}`}
            product={product}
            preferredSize={preferredSize}
            onOpenSheet={onOpenSheet}
            onQuickAdd={onQuickAdd}
            compact
          />
        ))}
      </div>
    </section>
  );
};
