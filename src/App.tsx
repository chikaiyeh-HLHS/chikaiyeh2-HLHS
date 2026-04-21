/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Wind, BookHeart, LineChart, Sun, Moon } from 'lucide-react';
import BreathingExercise from './components/BreathingExercise';
import GratitudeJournal from './components/GratitudeJournal';
import MoodTracker from './components/MoodTracker';

type ActiveTab = 'breathing' | 'journal' | 'mood';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('breathing');

  return (
    <div className="relative min-h-screen w-full flex flex-col font-sans">
      {/* Background Effect */}
      <div className="atmosphere" />

      {/* Header */}
      <header className="z-50 px-8 py-8 flex justify-between items-center bg-gradient-to-b from-[#05070A] to-transparent">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-500 flex items-center justify-center shadow-lg shadow-teal-500/20">
            <Moon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-light tracking-widest uppercase">
              Serenity <span className="text-teal-400 font-semibold">靜謐</span>
            </h1>
          </div>
        </div>
        
        <div className="text-right hidden md:block">
          <p className="text-sm opacity-50">{new Date().toLocaleDateString('zh-TW', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          <p className="text-xs text-teal-400">星期{['日', '一', '二', '三', '四', '五', '六'][new Date().getDay()]} • {new Date().toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit' })}</p>
        </div>
      </header>

      {/* Tabs / Nav */}
      <div className="flex justify-center mb-8 px-6">
        <nav className="glass rounded-full px-2 py-2 flex gap-1 items-center shadow-2xl">
          <TabButton 
            active={activeTab === 'breathing'} 
            onClick={() => setActiveTab('breathing')}
            icon={<Wind className="w-5 h-5" />}
            label="呼吸"
          />
          <TabButton 
            active={activeTab === 'journal'} 
            onClick={() => setActiveTab('journal')}
            icon={<BookHeart className="w-5 h-5" />}
            label="日記"
          />
          <TabButton 
            active={activeTab === 'mood'} 
            onClick={() => setActiveTab('mood')}
            icon={<LineChart className="w-5 h-5" />}
            label="心情"
          />
        </nav>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 relative z-10 overflow-y-auto px-4 md:px-8 pb-12">
        <div className="max-w-5xl mx-auto h-full">
          <AnimatePresence mode="wait">
            <motion.section
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
            >
              <div className="glass rounded-[32px] p-1 min-h-[60vh]">
                <div className="w-full">
                   {activeTab === 'breathing' && <BreathingExercise />}
                   {activeTab === 'journal' && <GratitudeJournal />}
                   {activeTab === 'mood' && <MoodTracker />}
                </div>
              </div>
            </motion.section>
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      <footer className="p-6 flex justify-between text-[10px] opacity-30 tracking-widest uppercase z-50 bg-gradient-to-t from-[#05070A] to-transparent">
        <p>&copy; {new Date().getFullYear()} Serenity Mindfulness Lab</p>
        <div className="flex gap-6">
          <p>隱私政策</p>
          <p>使用條款</p>
          <p>聯繫我們</p>
        </div>
      </footer>
    </div>
  );
}

function TabButton({ 
  active, 
  onClick, 
  icon, 
  label 
}: { 
  active: boolean; 
  onClick: () => void; 
  icon: ReactNode; 
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`
        relative flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-500
        ${active ? 'text-teal-300' : 'text-white/40 hover:text-white/70'}
      `}
    >
      {active && (
        <motion.div
          layoutId="activeTab"
          className="absolute inset-0 bg-teal-500/10 rounded-full border border-teal-400/20"
          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
        />
      )}
      <span className="relative z-10">{icon}</span>
      <span className={`relative z-10 text-sm font-light ${active ? 'opacity-100' : 'opacity-0 scale-90 -translate-x-2'} transition-all duration-500`}>
        {label}
      </span>
    </button>
  );
}
