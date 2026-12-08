import React from 'react';
import {Download, Moon, ShoppingBag, Sun} from 'lucide-react';

export type AppTab = 'inicio' | 'menu' | 'promos' | 'canasta';

interface TopBarProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  cartCount: number;
  isDark: boolean;
  onToggleTheme: () => void;
  showInstallAction: boolean;
  onOpenInstall: () => void;
  desktopCartRef: React.RefObject<HTMLButtonElement | null>;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeTab,
  onSelectTab,
  cartCount,
  isDark,
  onToggleTheme,
  showInstallAction,
  onOpenInstall,
  desktopCartRef,
}) => {
  const navItems: {id: AppTab; label: string}[] = [
    {id: 'inicio', label: 'Inicio'},
    {id: 'menu', label: 'Menú'},
    {id: 'promos', label: 'Promos'},
    {id: 'canasta', label: 'Canasta'},
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-[#FAF5EB]/92 backdrop-blur-lg transition-colors dark:border-[#F5ECD9]/10 dark:bg-[#14110F]/92 pt-safe">
      <div className="mx-auto flex h-[52px] max-w-7xl items-center justify-between gap-4 px-3.5 sm:h-14 sm:gap-8 sm:px-6">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => onSelectTab('inicio')}
          className="font-display flex shrink-0 items-center gap-2 text-[16px] font-bold tracking-tight whitespace-nowrap text-[#1F4D2B] dark:text-[#F5ECD9] sm:gap-2.5 sm:text-lg"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#F5ECD9]/30 bg-[#1F4D2B] text-[11px] font-extrabold text-[#F5ECD9] sm:h-8 sm:w-8 sm:text-xs">
            PN
          </span>
          <span>PIZZA NOSTRA</span>
        </button>

        {/* Zone 2: Desktop Single-Line Nav Links */}
        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative py-1 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'text-[#8B1E1E] dark:text-[#F27A1A]'
                    : 'text-stone-600 hover:text-stone-900 dark:text-[#F5ECD9]/75 dark:hover:text-[#F5ECD9]'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute right-0 -bottom-0.5 left-0 h-0.5 rounded-full bg-[#8B1E1E] dark:bg-[#F27A1A]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Compact Native Actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {showInstallAction && (
            <button
              type="button"
              onClick={onOpenInstall}
              className="flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#1F4D2B] px-3 py-1.5 text-[11px] font-semibold whitespace-nowrap shrink-0 text-[#F5ECD9] transition hover:bg-[#276136] active:scale-95 sm:rounded-xl sm:text-xs"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Instalar</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-stone-700 transition hover:bg-stone-200/70 dark:text-[#F5ECD9]/80 dark:hover:bg-white/10"
          >
            {isDark ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
          </button>

          <button
            ref={desktopCartRef}
            type="button"
            onClick={() => onSelectTab('canasta')}
            aria-label="Ir a la canasta"
            className="hidden min-h-[42px] items-center gap-2 rounded-xl bg-[#8B1E1E] px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 text-[#F5ECD9] transition hover:bg-[#a12424] active:scale-95 md:flex"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Canasta</span>
            {cartCount > 0 && (
              <span className="tabular-nums rounded-md bg-[#F27A1A] px-1.5 py-0.5 text-[11px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
