import React, {useMemo, useState} from 'react';
import {Search, X} from 'lucide-react';
import type {PizzaSize, Product} from '../types';
import {ProductCard} from './ProductCard';

interface MenuCatalogViewProps {
  products: Product[];
  onOpenSheet: (product: Product, preferredSize?: PizzaSize) => void;
  onQuickAdd: (
    product: Product,
    size: PizzaSize | undefined,
    sourceEl: HTMLElement,
  ) => void;
}

type MenuFilter = 'todas' | 'familiares' | 'medianas' | 'combos';

export const MenuCatalogView: React.FC<MenuCatalogViewProps> = ({
  products,
  onOpenSheet,
  onQuickAdd,
}) => {
  const [filter, setFilter] = useState<MenuFilter>('todas');
  const [query, setQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((item) => {
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      if (!matchesQuery) return false;

      if (filter === 'familiares' || filter === 'medianas') {
        return item.category === 'pizzas';
      }
      if (filter === 'combos') {
        return item.category === 'combos' || item.category === 'promos';
      }
      return true;
    });
  }, [products, filter, query]);

  const preferredSize: PizzaSize | undefined =
    filter === 'medianas' ? 'mediana' : 'familiar';

  const filterButtons: {id: MenuFilter; label: string}[] = [
    {id: 'todas', label: 'Toda la carta'},
    {id: 'familiares', label: 'Familiares (35 cm)'},
    {id: 'medianas', label: 'Medianas (25 cm)'},
    {id: 'combos', label: 'Combos y 4x4'},
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <div className="mb-5">
        <h1 className="font-display text-2xl font-bold text-stone-900 dark:text-[#F5ECD9] sm:text-3xl">
          Nuestra Carta
        </h1>
        <p className="mt-1 text-sm text-stone-600 dark:text-[#F5ECD9]/70">
          El sabor que te hace volver cada vez · Elige tu pizza o combo favorito
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative mb-4">
        <Search className="pointer-events-none absolute top-1/2 left-4 h-4.5 w-4.5 -translate-y-1/2 text-stone-400" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar por nombre o ingrediente (ej. peperoni, piña, vegana)..."
          className="w-full rounded-2xl border border-stone-200 bg-white py-3 pr-11 pl-11 text-[16px] text-stone-900 placeholder:text-stone-400 focus:border-[#F27A1A] focus:outline-none dark:border-[#F5ECD9]/15 dark:bg-[#1E1916] dark:text-[#F5ECD9] dark:placeholder:text-[#F5ECD9]/45 sm:text-sm"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Limpiar búsqueda"
            className="absolute top-1/2 right-2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-stone-400 hover:text-stone-700 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Segmented Filter Tabs */}
      <div className="no-scrollbar mb-6 flex items-center gap-2 overflow-x-auto pb-1">
        {filterButtons.map((btn) => {
          const active = filter === btn.id;
          return (
            <button
              key={btn.id}
              type="button"
              onClick={() => setFilter(btn.id)}
              className={`min-h-[42px] shrink-0 rounded-xl px-4 py-2 text-xs font-semibold whitespace-nowrap transition ${
                active
                  ? 'bg-[#8B1E1E] text-[#F5ECD9] shadow-sm dark:bg-[#F27A1A] dark:text-white'
                  : 'border border-stone-200 bg-white text-stone-700 hover:bg-stone-100 dark:border-[#F5ECD9]/10 dark:bg-[#1E1916] dark:text-[#F5ECD9]/80 dark:hover:bg-[#2A221E]'
              }`}
            >
              {btn.label}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-2xl border border-stone-200 bg-white p-8 text-center dark:border-[#F5ECD9]/10 dark:bg-[#1E1916]">
          <p className="font-display text-lg font-bold">
            No encontramos coincidencias
          </p>
          <p className="mt-1 text-sm text-stone-500 dark:text-[#F5ECD9]/65">
            Intenta buscar otro ingrediente o limpia el filtro.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              preferredSize={preferredSize}
              onOpenSheet={onOpenSheet}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      )}
    </div>
  );
};
