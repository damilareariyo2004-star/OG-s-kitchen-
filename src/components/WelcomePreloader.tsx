import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BRAND_CONFIG } from '../data/menuConfig';
import { BrandLogo, EditorialEase } from './BrandPrimitives';

interface WelcomePreloaderProps {
  visible: boolean;
  onComplete: () => void;
}

export const WelcomePreloader: React.FC<WelcomePreloaderProps> = ({
  visible,
  onComplete,
}) => {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!visible) return;
    setExiting(false);

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, 1480);

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 2280);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [visible, onComplete]);

  const handleSkip = () => {
    setExiting(true);
    window.setTimeout(onComplete, 420);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="og-welcome-preloader"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          animate={
            exiting
              ? { clipPath: 'inset(0% 0% 100% 0%)' }
              : { clipPath: 'inset(0% 0% 0% 0%)' }
          }
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.78, ease: EditorialEase }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#141110] text-[#FAF8F4]"
          aria-label="Welcome to OG's Kitchen"
        >
          {/* Subtle organic grain texture */}
          <div className="bg-grain pointer-events-none absolute inset-0 opacity-[0.045]" />

          {/* Faint warm crimson radial breathing glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: [0, 0.42, 0.28], scale: [0.85, 1.06, 1] }}
            transition={{ duration: 1.8, ease: EditorialEase }}
            className="pointer-events-none absolute h-[420px] w-[420px] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(200,16,16,0.34) 0%, rgba(158,11,11,0.12) 42%, rgba(20,17,16,0) 72%)',
            }}
          />

          <div className="relative z-10 flex flex-col items-center px-6 text-center">
            {/* Real OG's Kitchen white brand mark */}
            <motion.div
              initial={{
                clipPath: 'inset(100% 0% 0% 0%)',
                scale: 0.92,
                opacity: 0,
              }}
              animate={{
                clipPath: 'inset(0% 0% 0% 0%)',
                scale: 1,
                opacity: 1,
              }}
              transition={{ duration: 0.72, ease: EditorialEase }}
              className="mb-5"
            >
              <BrandLogo
                variant="white"
                className="h-20 w-auto object-contain md:h-24"
                alt="OG's Kitchen logo"
              />
            </motion.div>

            {/* Baseline mask reveal */}
            <div className="overflow-hidden py-1">
              <motion.p
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.56, delay: 0.62, ease: EditorialEase }}
                className="font-display text-3xl font-bold tracking-[-0.03em] text-[#FAF8F4] sm:text-4xl"
              >
                {BRAND_CONFIG.name.toUpperCase()}
              </motion.p>
            </div>

            <div className="mt-4 overflow-hidden">
              <motion.p
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.92, ease: EditorialEase }}
                className="font-mono-tabular text-[10px] uppercase tracking-[0.22em] text-[#B8AEA5] sm:text-[11px]"
              >
                MADE FRESH &nbsp;·&nbsp; {BRAND_CONFIG.prepTimeMin}–
                {BRAND_CONFIG.prepTimeMax} MIN PREP &nbsp;·&nbsp; DELIVERY ANYTIME
              </motion.p>
            </div>
          </div>

          {/* Razor-thin 2px bottom progress line */}
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#26211F]">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.5, ease: EditorialEase }}
              style={{ transformOrigin: '0% 50%' }}
              className="h-full w-full bg-[#C81010]"
            />
          </div>

          <button
            type="button"
            onClick={handleSkip}
            className="font-mono-tabular absolute bottom-7 right-7 z-20 cursor-pointer border-b border-transparent text-[11px] uppercase tracking-[0.16em] text-[#B8AEA5] transition-colors hover:border-[#FAF8F4]/60 hover:text-[#FAF8F4]"
          >
            Skip ↗
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
