import React from 'react';
import {Flame, Home, ShoppingBag, UtensilsCrossed} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import type {AppTab} from './TopBar';

interface BottomNavProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  cartCount: number;
  mobileCartRef: React.RefObject<HTMLButtonElement | null>;
  cartBumpKey: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onSelectTab,
  cartCount,
  mobileCartRef,
  cartBumpKey,
}) => {
  const tabs: {
    id: AppTab;
    label: string;
    icon: React.ComponentType<{className?: string; strokeWidth?: number}>;
  }[] = [
    {id: 'inicio', label: 'Inicio', icon: Home},
    {id: 'menu', label: 'Menú', icon: UtensilsCrossed},
    {id: 'promos', label: 'Promos', icon: Flame},
    {id: 'canasta', label: 'Canasta', icon: ShoppingBag},
  ];

  return (
    <nav
      aria-label="Navegación principal"
      className="fixed right-0 bottom-0 left-0 z-40 border-t border-stone-200/80 bg-[#FAF5EB]/95 backdrop-blur-xl pb-safe dark:border-[#F5ECD9]/10 dark:bg-[#14110F]/95 md:hidden"
    >
      <div className="grid h-[62px] grid-cols-4 items-center px-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          const isCart = tab.id === 'canasta';

          return (
            <button
              key={tab.id}
              ref={isCart ? mobileCartRef : undefined}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className={`relative flex min-h-[48px] flex-col items-center justify-center gap-0.5 transition active:scale-95 ${
                isActive
                  ? 'text-[#8B1E1E] dark:text-[#F27A1A]'
                  : 'text-stone-500 dark:text-[#F5ECD9]/60'
              }`}
            >
              <motion.div
                key={isCart ? cartBumpKey : undefined}
                animate={isCart && cartBumpKey > 0 ? {scale: [1, 1.28, 1]} : {}}
                transition={{duration: 0.3, ease: [0.16, 1, 0.3, 1]}}
                className={`relative flex items-center justify-center rounded-full px-3.5 py-1 transition-colors ${
                  isActive
                    ? 'bg-[#8B1E1E]/12 dark:bg-[#F27A1A]/18'
                    : 'bg-transparent'
                }`}
              >
                <Icon className="h-5 w-5" strokeWidth={isActive ? 2.3 : 1.85} />
                {isCart && cartCount > 0 && (
                  <AnimatePresence>
                    <motion.span
                      key={cartCount}
                      initial={{scale: 0.6, opacity: 0}}
                      animate={{scale: 1, opacity: 1}}
                      className="tabular-nums absolute -top-0.5 right-0.5 flex h-4.5 min-w-[18px] items-center justify-center rounded-full bg-[#F27A1A] px-1 text-[10px] font-bold text-white shadow-sm ring-2 ring-[#FAF5EB] dark:ring-[#14110F]"
                    >
                      {cartCount}
                    </motion.span>
                  </AnimatePresence>
                )}
              </motion.div>

              <span
                className={`text-[10.5px] tracking-tight ${
                  isActive ? 'font-bold' : 'font-medium'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
