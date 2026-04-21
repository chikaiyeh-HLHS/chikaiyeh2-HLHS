/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Trash2, Calendar, MessageSquareQuote } from 'lucide-react';
import { format } from 'date-fns';
import { zhTW } from 'date-fns/locale';
import { JournalEntry } from '../types';

export default function GratitudeJournal() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [newEntry, setNewEntry] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('mindful_journal');
    if (saved) {
      setEntries(JSON.parse(saved));
    }
  }, []);

  const saveEntries = (updated: JournalEntry[]) => {
    setEntries(updated);
    localStorage.setItem('mindful_journal', JSON.stringify(updated));
  };

  const addEntry = () => {
    if (!newEntry.trim()) return;
    const entry: JournalEntry = {
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      content: newEntry.trim(),
    };
    saveEntries([entry, ...entries]);
    setNewEntry('');
    setIsAdding(false);
  };

  const deleteEntry = (id: string) => {
    const updated = entries.filter((e) => e.id !== id);
    saveEntries(updated);
  };

  return (
    <div className="p-6 max-w-2xl mx-auto h-full">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-light tracking-widest text-[#E2E8F0]">感恩日記</h2>
          <p className="text-teal-400/60 text-sm mt-1 uppercase tracking-tighter">細聽內心的聲音</p>
        </div>
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="w-12 h-12 rounded-full glass flex items-center justify-center text-teal-400 hover:text-white hover:bg-teal-500/20 transition-all shadow-lg shadow-teal-500/10"
        >
          <Plus className={`w-6 h-6 transition-transform ${isAdding ? 'rotate-45' : ''}`} />
        </button>
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.div
            initial={{ opacity: 0, height: 0, marginBottom: 0 }}
            animate={{ opacity: 1, height: 'auto', marginBottom: 24 }}
            exit={{ opacity: 0, height: 0, marginBottom: 0 }}
            className="overflow-hidden"
          >
            <div className="glass p-6 rounded-3xl border-teal-400/20 shadow-inner">
              <textarea
                autoFocus
                value={newEntry}
                onChange={(e) => setNewEntry(e.target.value)}
                placeholder="此刻，你對生活中的哪些小事感到感激？"
                className="w-full bg-transparent border-none text-[#E2E8F0] placeholder-white/20 focus:ring-0 resize-none h-32 text-sm leading-relaxed"
              />
              <div className="flex justify-end mt-4">
                <button
                  onClick={addEntry}
                  disabled={!newEntry.trim()}
                  className="px-6 py-2 bg-teal-500 text-white rounded-full text-sm shadow-lg shadow-teal-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:bg-teal-400 active:scale-95"
                >
                  保存感激
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-6">
        {entries.length === 0 && !isAdding ? (
          <div className="text-center py-20 bg-white/5 rounded-3xl border border-dashed border-white/10">
            <MessageSquareQuote className="w-12 h-12 text-teal-400/20 mx-auto mb-4" />
            <p className="text-white/30 font-light italic text-sm">還沒有任何日記，開啟美好的第一筆記錄吧...</p>
          </div>
        ) : (
          entries.map((entry) => (
            <motion.div
              layout
              key={entry.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass p-6 rounded-3xl relative group border-white/5"
            >
              <div className="flex items-center gap-2 text-teal-400/40 text-[10px] mb-3 uppercase tracking-widest">
                <Calendar className="w-3 h-3" />
                <span>{format(new Date(entry.date), 'PPPP', { locale: zhTW })}</span>
              </div>
              <p className="text-[#E2E8F0] leading-relaxed whitespace-pre-wrap font-light text-sm">
                {entry.content}
              </p>
              <button
                onClick={() => deleteEntry(entry.id)}
                className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity p-2 text-white/10 hover:text-red-400"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
