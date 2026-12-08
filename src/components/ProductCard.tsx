import React, {useState} from 'react';
import {ArrowUpRight, Flame, Plus} from 'lucide-react';
import {motion} from 'motion/react';
import type {PizzaSize, Product} from '../types';
import {formatSoles} from '../utils/limaTime';

interface ProductCardProps {
  product: Product;
  preferredSize?: PizzaSize;
  onOpenSheet: (product: Product, preferredSize?: PizzaSize) => void;
  onQuickAdd: (
    product: Product,
    size: PizzaSize | undefined,
    sourceEl: HTMLElement,
  ) => void;
  compact?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  preferredSize,
  onOpenSheet,
  onQuickAdd,
  compact = false,
}) => {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const effectiveSize: PizzaSize | undefined =
    product.category === 'pizzas' ? preferredSize ?? 'familiar' : undefined;

  const displayPrice =
    product.fixedPrice !== undefined
      ? product.fixedPrice
      : effectiveSize === 'mediana'
        ? product.priceMediana ?? 0
        : product.priceFamiliar ?? 0;

  return (
    <motion.article
      whileHover={{y: -3}}
      whileTap={{scale: 0.97}}
      transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
      onClick={() => onOpenSheet(product, effectiveSize)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenSheet(product, effectiveSize);
        }
      }}
      className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-stone-200/85 bg-white text-left shadow-sm transition-shadow hover:shadow-md dark:border-[#F5ECD9]/10 dark:bg-[#1E1916] ${
        compact ? 'w-[164px] shrink-0 snap-start sm:w-[216px]' : 'w-full'
      }`}
    >
      {/* Image Area */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-200 dark:bg-[#2A221E]">
        {!imgLoaded && !imgError && (
          <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-stone-200 via-stone-100 to-stone-200 dark:from-[#2A221E] dark:via-[#362C27] dark:to-[#2A221E]" />
        )}

        {!imgError ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgError(true)}
            className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
              product.imagePosition ?? 'object-center'
            } ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1F4D2B] to-[#8B1E1E] p-4 text-center text-[#F5ECD9]">
            <Flame className="mb-1.5 h-7 w-7 text-[#F27A1A]" />
            <span className="font-display text-sm font-bold">{product.name}</span>
          </div>
        )}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/55 to-transparent" />

        {/* Quick Add / Open Button with 44px touch expansion */}
        <button
          type="button"
          aria-label={
            product.isPromoShowcase
              ? `Ver ${product.name}`
              : `Agregar ${product.name} a la canasta`
          }
          onClick={(e) => {
            e.stopPropagation();
            if (product.isPromo4x4 || product.isPromoShowcase) {
              onOpenSheet(product, effectiveSize);
            } else {
              onQuickAdd(product, effectiveSize, e.currentTarget);
            }
          }}
          className="after:absolute after:-inset-1.5 after:content-[''] absolute right-2 bottom-2 flex h-9 w-9 items-center justify-center rounded-full bg-[#F27A1A] text-white shadow-lg shadow-black/30 transition hover:bg-[#e16b0e] active:scale-90 sm:right-2.5 sm:bottom-2.5 sm:h-10 sm:w-10"
        >
          {product.isPromoShowcase ? (
            <ArrowUpRight className="h-4.5 w-4.5" />
          ) : (
            <Plus className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
          )}
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-2.5 sm:p-3.5">
        <div>
          <p className="truncate text-[10.5px] font-medium text-stone-500 dark:text-[#F5ECD9]/60 sm:text-[11px]">
            {product.category === 'pizzas'
              ? effectiveSize === 'mediana'
                ? 'Mediana · 25 cm'
                : 'Familiar · 35 cm'
              : product.tag ?? 'Pizza Nostra'}
          </p>
          <h3 className="font-display mt-0.5 line-clamp-1 text-[14.5px] font-bold leading-snug text-stone-900 dark:text-[#F5ECD9] sm:text-base">
            {product.name}
          </h3>
          <p className="mt-1 line-clamp-2 text-[11.5px] leading-relaxed text-stone-600 dark:text-[#F5ECD9]/70 sm:text-xs">
            {product.description}
          </p>
        </div>

        <div className="mt-2.5 flex items-baseline justify-between gap-1.5 border-t border-stone-100 pt-2 dark:border-[#F5ECD9]/10 sm:mt-3 sm:pt-2.5">
          {product.isPromoShowcase ? (
            <span className="text-[12px] font-bold whitespace-nowrap text-[#1F4D2B] dark:text-emerald-400 sm:text-[13px]">
              2da al 50% OFF
            </span>
          ) : (
            <>
              <span className="tabular-nums text-[15px] font-bold whitespace-nowrap text-[#8B1E1E] dark:text-[#F27A1A] sm:text-base">
                {formatSoles(displayPrice)}
              </span>
              {product.category === 'pizzas' && (
                <span className="tabular-nums truncate text-[10.5px] whitespace-nowrap text-stone-500 dark:text-[#F5ECD9]/55 sm:text-[11px]">
                  {effectiveSize === 'mediana'
                    ? `Fam S/${product.priceFamiliar ?? 0}`
                    : `Med S/${product.priceMediana ?? 0}`}
                </span>
              )}
            </>
          )}
        </div>
      </div>
    </motion.article>
  );
};
