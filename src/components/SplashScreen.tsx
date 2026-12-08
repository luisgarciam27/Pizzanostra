import React, {useEffect} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {playSplashEntranceSound, unlockAudioSync} from '../utils/pizzaAudio';

interface SplashScreenProps {
  visible: boolean;
  onSkip?: () => void;
}

const EMBER_PARTICLES = [
  {id: 1, x: -84, delay: 0.3, duration: 4.1, size: 5},
  {id: 2, x: -46, delay: 0.9, duration: 3.8, size: 4},
  {id: 3, x: 18, delay: 0.5, duration: 4.3, size: 6},
  {id: 4, x: 64, delay: 1.2, duration: 3.7, size: 4},
  {id: 5, x: -16, delay: 1.6, duration: 3.9, size: 5},
  {id: 6, x: 88, delay: 0.8, duration: 4.2, size: 4},
  {id: 7, x: -62, delay: 2.1, duration: 3.5, size: 4},
  {id: 8, x: 42, delay: 2.4, duration: 3.6, size: 5},
];

const TOPPINGS = [
  {cx: 68, cy: 48, r: 6.2, fill: '#C42D24', delay: 1.55},
  {cx: 45, cy: 70, r: 6.2, fill: '#C42D24', delay: 1.75},
  {cx: 56, cy: 40, r: 5.4, fill: '#C42D24', delay: 1.95},
  {cx: 74, cy: 71, r: 5.4, fill: '#C42D24', delay: 2.15},
  {cx: 42, cy: 52, r: 4.4, fill: '#1F4D2B', delay: 2.35},
  {cx: 66, cy: 80, r: 4.4, fill: '#1F4D2B', delay: 2.55},
  {cx: 79, cy: 58, r: 4.2, fill: '#1F4D2B', delay: 2.75},
];

export const SplashScreen: React.FC<SplashScreenProps> = ({
  visible,
  onSkip,
}) => {
  useEffect(() => {
    if (!visible) return;
    void playSplashEntranceSound();
  }, [visible]);

  const handleTapSplash = () => {
    unlockAudioSync();
    void playSplashEntranceSound(true);
    onSkip?.();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="pizza-nostra-splash"
          initial={{opacity: 1}}
          exit={{
            opacity: 0,
            scale: 1.03,
            transition: {duration: 0.9, ease: [0.16, 1, 0.3, 1]},
          }}
          onClick={handleTapSplash}
          className="fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-[#14110F] px-6 text-center select-none"
          aria-hidden={!visible}
        >
          {/* Breathing wood-fired brick oven glow */}
          <motion.div
            initial={{opacity: 0.2, scale: 0.85}}
            animate={{
              opacity: [0.25, 0.78, 0.55],
              scale: [0.88, 1.12, 1.02],
            }}
            transition={{
              duration: 4.8,
              ease: 'easeInOut',
            }}
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 44%, rgba(242, 122, 26, 0.36) 0%, rgba(139, 30, 30, 0.24) 36%, rgba(20, 17, 15, 0) 72%)',
            }}
          />

          {/* Floating golden oven embers */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            {EMBER_PARTICLES.map((ember) => (
              <motion.span
                key={ember.id}
                initial={{y: 55, x: ember.x, opacity: 0, scale: 0.5}}
                animate={{
                  y: -170,
                  x: ember.x + (ember.id % 2 === 0 ? 14 : -14),
                  opacity: [0, 0.9, 0],
                  scale: [0.6, 1.15, 0.3],
                }}
                transition={{
                  duration: ember.duration,
                  delay: ember.delay,
                  ease: 'easeOut',
                }}
                style={{width: ember.size, height: ember.size}}
                className="absolute rounded-full bg-[#F27A1A] blur-[0.5px]"
              />
            ))}
          </div>

          <div className="relative flex flex-col items-center">
            {/* Rising wood-fired aroma / steam curves */}
            <div className="mb-2 flex h-9 items-end justify-center gap-3.5">
              {[0, 1, 2].map((idx) => (
                <motion.svg
                  key={idx}
                  viewBox="0 0 14 34"
                  className="h-8 w-3.5"
                  fill="none"
                  initial={{opacity: 0, y: 12}}
                  animate={{
                    opacity: [0, 0.6, 0],
                    y: [12, -10, -22],
                  }}
                  transition={{
                    duration: 2.8,
                    delay: 1.8 + idx * 0.3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <path
                    d="M7 32C2 24 12 16 6 8C4 5 5 2 8 1"
                    stroke="#F5ECD9"
                    strokeOpacity="0.65"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </motion.svg>
              ))}
            </div>

            {/* Rotating Oven Flame Halo + Wooden Peel Crest */}
            <div className="relative mb-8 flex items-center justify-center">
              <motion.div
                initial={{scale: 0.7, opacity: 0}}
                animate={{scale: [0.95, 1.07, 0.98], opacity: [0.25, 0.6, 0.35]}}
                transition={{
                  duration: 3.4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="pointer-events-none absolute h-40 w-40 rounded-full border border-[#F27A1A]/35"
              />

              {/* Animated Artisan Pizza Assembly */}
              <motion.div
                initial={{scale: 0.6, rotate: -55, opacity: 0}}
                animate={{scale: 1, rotate: 0, opacity: 1}}
                transition={{duration: 1.65, ease: [0.16, 1, 0.3, 1]}}
                className="relative flex h-34 w-34 items-center justify-center rounded-full border-2 border-[#F5ECD9]/75 bg-[#1F4D2B] shadow-2xl shadow-black/60"
              >
                {/* Slow continuous oven-turntable rotation */}
                <motion.svg
                  viewBox="0 0 120 120"
                  className="h-28 w-28"
                  fill="none"
                  aria-label="Pizza artesanal Pizza Nostra"
                  animate={{rotate: 360}}
                  transition={{
                    duration: 34,
                    repeat: Infinity,
                    ease: 'linear',
                    delay: 1.4,
                  }}
                >
                  {/* Pomodoro base */}
                  <motion.circle
                    cx="60"
                    cy="60"
                    r="48"
                    fill="#8B1E1E"
                    initial={{scale: 0.35, opacity: 0}}
                    animate={{scale: 1, opacity: 1}}
                    transition={{
                      duration: 1.0,
                      delay: 0.35,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  />

                  {/* Golden baked crust */}
                  <motion.circle
                    cx="60"
                    cy="60"
                    r="40"
                    fill="#F27A1A"
                    initial={{scale: 0.3, opacity: 0}}
                    animate={{scale: 1, opacity: 1}}
                    transition={{
                      duration: 1.05,
                      delay: 0.6,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  />

                  {/* Melted mozzarella layer */}
                  <motion.circle
                    cx="60"
                    cy="60"
                    r="32.5"
                    fill="#F5ECD9"
                    initial={{scale: 0.25, opacity: 0}}
                    animate={{scale: 1, opacity: 1}}
                    transition={{
                      duration: 1.05,
                      delay: 0.85,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  />

                  {/* Pizza slice cut lines drawing slowly across */}
                  <motion.path
                    d="M60 27.5V92.5"
                    stroke="#8B1E1E"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    initial={{pathLength: 0, opacity: 0}}
                    animate={{pathLength: 1, opacity: 1}}
                    transition={{duration: 0.75, delay: 1.25, ease: 'easeOut'}}
                  />
                  <motion.path
                    d="M31.8 43.75L88.2 76.25"
                    stroke="#8B1E1E"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    initial={{pathLength: 0, opacity: 0}}
                    animate={{pathLength: 1, opacity: 1}}
                    transition={{duration: 0.75, delay: 1.45, ease: 'easeOut'}}
                  />
                  <motion.path
                    d="M88.2 43.75L31.8 76.25"
                    stroke="#8B1E1E"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    initial={{pathLength: 0, opacity: 0}}
                    animate={{pathLength: 1, opacity: 1}}
                    transition={{duration: 0.75, delay: 1.65, ease: 'easeOut'}}
                  />

                  {/* Pepperoni & fresh basil drops */}
                  {TOPPINGS.map((t, index) => (
                    <motion.circle
                      key={index}
                      cx={t.cx}
                      cy={t.cy}
                      r={t.r}
                      fill={t.fill}
                      initial={{scale: 0, opacity: 0}}
                      animate={{scale: [0, 1.32, 1], opacity: 1}}
                      transition={{
                        duration: 0.55,
                        delay: t.delay,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    />
                  ))}
                </motion.svg>
              </motion.div>
            </div>

            {/* Italian Tri-Color Ribbon Reveal */}
            <motion.div
              initial={{scaleX: 0, opacity: 0}}
              animate={{scaleX: 1, opacity: 1}}
              transition={{duration: 0.95, delay: 1.75, ease: [0.16, 1, 0.3, 1]}}
              className="mb-4 flex h-1.5 w-32 overflow-hidden rounded-full"
            >
              <span className="flex-1 bg-[#1F4D2B]" />
              <span className="flex-1 bg-[#F5ECD9]" />
              <span className="flex-1 bg-[#8B1E1E]" />
            </motion.div>

            {/* Title Reveal */}
            <motion.h1
              initial={{y: 20, opacity: 0}}
              animate={{y: 0, opacity: 1}}
              transition={{duration: 0.95, delay: 2.15, ease: [0.16, 1, 0.3, 1]}}
              className="font-display text-3xl font-bold tracking-tight text-[#F5ECD9] sm:text-4xl"
            >
              PIZZA NOSTRA
            </motion.h1>

            <motion.p
              initial={{y: 14, opacity: 0}}
              animate={{y: 0, opacity: 1}}
              transition={{duration: 0.9, delay: 2.55, ease: [0.16, 1, 0.3, 1]}}
              className="mt-1.5 text-sm font-medium tracking-[0.22em] text-[#F27A1A] uppercase"
            >
              Sabores de Italia
            </motion.p>

            <motion.p
              initial={{opacity: 0}}
              animate={{opacity: 0.78}}
              transition={{duration: 1.0, delay: 3.0}}
              className="mt-4 max-w-xs text-xs text-[#F5ECD9]"
            >
              Hechas con pasión, para momentos inolvidables
            </motion.p>
          </div>

          <motion.span
            initial={{opacity: 0}}
            animate={{opacity: 0.55}}
            transition={{duration: 0.6, delay: 2.2}}
            className="absolute bottom-8 text-[11px] font-medium tracking-wide text-[#F5ECD9]"
          >
            Toca para continuar
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
