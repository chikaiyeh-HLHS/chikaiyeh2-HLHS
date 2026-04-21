/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, RefreshCw, Wind } from 'lucide-react';

export default function BreathingExercise() {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [timeLeft, setTimeLeft] = useState(4);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isActive) {
      timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            if (phase === 'inhale') {
              setPhase('hold');
              return 4;
            } else if (phase === 'hold') {
              setPhase('exhale');
              return 4;
            } else {
              setPhase('inhale');
              return 4;
            }
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isActive, phase]);

  const toggleExercise = () => setIsActive(!isActive);
  const resetExercise = () => {
    setIsActive(false);
    setPhase('inhale');
    setTimeLeft(4);
  };

  const phaseLabels = {
    inhale: '吸氣',
    hold: '憋氣',
    exhale: '吐氣',
  };

  const getSubLabel = () => {
    if (phase === 'inhale') return '悠長而深沉的吸氣';
    if (phase === 'hold') return '感受氣息在體內的循環';
    return '慢慢釋放所有的壓力';
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 min-h-[60vh] h-full">
      <div className="text-center mb-10 max-w-md">
        <h2 className="text-2xl font-light tracking-widest text-[#E2E8F0] uppercase mb-2">
          正念呼吸練習
        </h2>
        <p className="text-teal-400/60 text-sm leading-relaxed uppercase tracking-tighter italic">
          {isActive ? getSubLabel() : '跟隨圓圈的律動，緩慢呼吸'}
        </p>
      </div>

      <div className="relative flex items-center justify-center w-64 h-64 mb-12">
        {/* Outer Glow */}
        <motion.div
          animate={{
            scale: phase === 'inhale' ? 1.5 : phase === 'hold' ? 1.5 : 1,
            opacity: isActive ? 0.6 : 0.2,
          }}
          transition={{ duration: 4, ease: "easeInOut" }}
          className="absolute inset-0 bg-teal-500/20 rounded-full blur-3xl"
        />

        {/* Breathing Circle */}
        <motion.div
          animate={{
            scale: phase === 'inhale' ? 1.4 : phase === 'hold' ? 1.4 : 1,
            backgroundColor: 'rgba(45, 212, 191, 0.4)',
          }}
          transition={{ duration: 4, ease: "easeInOut" }}
          className="relative z-10 w-48 h-48 rounded-full border-2 border-teal-400/40 flex items-center justify-center glass shadow-[0_0_40px_rgba(45,212,191,0.4)]"
        >
          <div className="text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={phase}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="text-3xl font-light tracking-widest text-[#E2E8F0]"
              >
                {isActive ? phaseLabels[phase] : '準備好了嗎？'}
              </motion.div>
            </AnimatePresence>
            <motion.div className="text-xl mt-2 text-teal-300 font-mono">
              {isActive ? timeLeft : ''}
            </motion.div>
          </div>
        </motion.div>
        
        {/* Floating Icons around circle */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 z-0 pointer-events-none"
        >
          <Wind className="absolute top-0 left-1/2 -ml-3 text-teal-400/20 w-6 h-6" />
        </motion.div>
      </div>

      <div className="flex gap-6">
        <button
          onClick={toggleExercise}
          className="px-8 py-3 rounded-xl bg-teal-500 text-white text-sm shadow-xl shadow-teal-500/20 active:scale-95 transition-all hover:bg-teal-400 font-medium tracking-widest uppercase flex items-center gap-2"
        >
          {isActive ? (
            <><Pause className="w-4 h-4" /> 暫停</>
          ) : (
            <><Play className="w-4 h-4 ml-1" /> 開始練習</>
          )}
        </button>
        <button
          onClick={resetExercise}
          className="w-12 h-12 rounded-xl glass border border-white/10 flex items-center justify-center text-teal-400 hover:text-white transition-all active:scale-95 group"
        >
          <RefreshCw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
        </button>
      </div>
    </div>
  );
}
