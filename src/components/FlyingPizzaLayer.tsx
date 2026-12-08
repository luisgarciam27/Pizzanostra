import React from 'react';
import {Check} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import type {FlyingPizzaState} from '../types';

interface FlyingPizzaLayerProps {
  flyingPizzas: FlyingPizzaState[];
  toastMessage: string | null;
}

export const FlyingPizzaLayer: React.FC<FlyingPizzaLayerProps> = ({
  flyingPizzas,
  toastMessage,
}) => {
  return (
    <>
      {/* Flying Pizza Thumbnails */}
      <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
        {flyingPizzas.map((item) => (
          <motion.img
            key={item.id}
            src={item.image}
            alt=""
            referrerPolicy="no-referrer"
            initial={{
              x: item.startX - 24,
              y: item.startY - 24,
              scale: 1,
              opacity: 1,
            }}
            animate={{
              x: item.endX - 16,
              y: item.endY - 16,
              scale: 0.35,
              opacity: 0.25,
              rotate: 220,
            }}
            transition={{
              duration: 0.52,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="fixed top-0 left-0 h-12 w-12 rounded-full border-2 border-[#F27A1A] object-cover shadow-xl"
          />
        ))}
      </div>

      {/* Bottom Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            key={toastMessage}
            initial={{y: 24, opacity: 0}}
            animate={{y: 0, opacity: 1}}
            exit={{y: 16, opacity: 0}}
            transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
            className="pointer-events-none fixed right-4 bottom-20 left-4 z-40 mx-auto flex max-w-sm items-center gap-2.5 rounded-2xl border border-[#F5ECD9]/15 bg-[#1F4D2B] px-4 py-3 text-xs font-semibold text-[#F5ECD9] shadow-xl md:bottom-6"
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F27A1A] text-white">
              <Check className="h-3.5 w-3.5" />
            </span>
            <span className="truncate">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
