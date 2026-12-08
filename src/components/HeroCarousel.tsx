import React, {useEffect, useState} from 'react';
import {ChevronRight, Clock} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import type {HeroSlide} from '../types';
import type {LimaScheduleStatus} from '../utils/limaTime';

interface HeroCarouselProps {
  slides: HeroSlide[];
  schedule: LimaScheduleStatus;
  onSlideAction: (slide: HeroSlide) => void;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({
  slides,
  schedule,
  onSlideAction,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const currentSlide = slides[activeIndex] ?? slides[0];

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        setActiveIndex((prev) => (prev + 1) % slides.length);
      } else {
        setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
      }
    }
    setTouchStartX(null);
  };

  return (
    <section
      aria-label="Promociones destacadas"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full overflow-hidden bg-[#14110F]"
    >
      <div className="relative h-[335px] w-full sm:h-[430px] lg:h-[490px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={{opacity: 0.35, scale: 1.04}}
            animate={{opacity: 1, scale: 1}}
            exit={{opacity: 0.25}}
            transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
            className="absolute inset-0"
          >
            <img
              src={currentSlide.image}
              alt={currentSlide.title}
              referrerPolicy="no-referrer"
              className={`h-full w-full object-cover ${
                currentSlide.imagePosition ?? 'object-center'
              }`}
            />
            {/* Measured contrast scrim for legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#14110F] via-[#14110F]/70 to-[#14110F]/25" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#14110F]/90 via-[#14110F]/45 to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* Foreground Content */}
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-5 sm:px-6 sm:pb-10">
          {/* Clean Schedule & City Line (unboxed text metadata) */}
          <div className="mb-2 flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-[#F5ECD9]/85 sm:mb-3 sm:gap-2 sm:text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#F5ECD9]">
              <Clock
                className={`h-3.5 w-3.5 ${
                  schedule.isOpen ? 'text-emerald-400' : 'text-[#F27A1A]'
                }`}
              />
              {schedule.isOpen ? 'Abierto ahora' : 'Cerrado · Abre 5:30 PM'}
            </span>
            <span aria-hidden="true">·</span>
            <span>Huancayo</span>
            <span aria-hidden="true">·</span>
            <span>5:30 PM – 10:30 PM</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id + '-copy'}
              initial={{y: 12, opacity: 0}}
              animate={{y: 0, opacity: 1}}
              exit={{y: -8, opacity: 0}}
              transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
              className="max-w-xl"
            >
              <p className="text-[11px] font-semibold tracking-wider text-[#F27A1A] uppercase sm:text-xs">
                {currentSlide.eyebrow}
              </p>
              <h1
                className="font-display mt-1 text-[26px] font-bold leading-[1.15] text-[#F5ECD9] sm:mt-1.5 sm:text-4xl lg:text-5xl"
                style={{textWrap: 'balance'}}
              >
                {currentSlide.title}
              </h1>
              <p className="mt-1.5 line-clamp-2 text-[13px] leading-snug text-[#F5ECD9]/80 sm:mt-2.5 sm:text-base sm:leading-relaxed">
                {currentSlide.subtitle}
              </p>

              <div className="mt-4 flex items-center gap-4 sm:mt-5">
                <button
                  type="button"
                  onClick={() => onSlideAction(currentSlide)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl bg-[#F27A1A] px-5 py-2.5 text-xs font-bold whitespace-nowrap text-white shadow-lg shadow-black/30 transition hover:bg-[#e16b0e] active:scale-[0.97] sm:min-h-[46px] sm:px-6 sm:py-3 sm:text-sm"
                >
                  <span>{currentSlide.ctaLabel}</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Indicators */}
          <div className="mt-4 flex items-center gap-2 sm:mt-5">
            {slides.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Ver promoción ${idx + 1}: ${slide.title}`}
                  className="flex min-h-[24px] items-center py-1.5"
                >
                  <span
                    className={`block h-1 rounded-full transition-all duration-300 ${
                      isActive
                        ? 'w-7 bg-[#F27A1A]'
                        : 'w-2.5 bg-[#F5ECD9]/35 hover:bg-[#F5ECD9]/60'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
