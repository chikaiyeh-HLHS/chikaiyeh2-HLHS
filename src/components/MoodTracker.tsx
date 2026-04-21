/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  CartesianGrid 
} from 'recharts';
import { format, subDays, isSameDay } from 'date-fns';
import { zhTW } from 'date-fns/locale';
import { MoodEntry, MOOD_CONFIG, MoodType } from '../types';

export default function MoodTracker() {
  const [entries, setEntries] = useState<MoodEntry[]>([]);
  const [selectedMood, setSelectedMood] = useState<MoodType | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('mindful_moods');
    if (saved) {
      setEntries(JSON.parse(saved));
    }
  }, []);

  const saveMood = (mood: MoodType) => {
    const today = new Date();
    // Only allow one mood per day for simplicity in the tracker
    const filteredEntries = entries.filter(e => !isSameDay(new Date(e.date), today));
    
    const newEntry: MoodEntry = {
      id: crypto.randomUUID(),
      date: today.toISOString(),
      mood,
    };
    
    const updated = [newEntry, ...filteredEntries].sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
    
    setEntries(updated);
    localStorage.setItem('mindful_moods', JSON.stringify(updated));
    setSelectedMood(mood);
  };

  const chartData = Array.from({ length: 7 }).map((_, i) => {
    const date = subDays(new Date(), 6 - i);
    const entry = entries.find(e => isSameDay(new Date(e.date), date));
    return {
      date: format(date, 'MM/dd'),
      value: entry ? MOOD_CONFIG[entry.mood].value : null,
      mood: entry ? MOOD_CONFIG[entry.mood].label : '未紀錄',
    };
  });

  const getTodayMood = () => {
    const todayEntry = entries.find(e => isSameDay(new Date(e.date), new Date()));
    return todayEntry ? todayEntry.mood : null;
  };

  const currentMood = getTodayMood();

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-8 h-full">
      <div className="text-center">
        <h2 className="text-2xl font-light tracking-widest text-[#E2E8F0] uppercase">每日心情追蹤</h2>
        <p className="text-teal-400/60 text-sm mt-1 uppercase tracking-tighter">細細體會情感的和緩起伏</p>
      </div>

      <div className="glass p-8 rounded-[32px] text-center border-white/5">
        <h3 className="text-sm font-light text-white/40 mb-8 uppercase tracking-[0.2em]">
          {currentMood ? '今天的你感覺如何？' : '你現在的感覺是？'}
        </h3>
        <div className="flex justify-center gap-6 flex-wrap">
          {(Object.keys(MOOD_CONFIG) as MoodType[]).map((type) => {
            const config = MOOD_CONFIG[type];
            const isSelected = currentMood === type;
            return (
              <button
                key={type}
                onClick={() => saveMood(type)}
                className={`flex flex-col items-center gap-3 transition-all ${
                  isSelected 
                    ? 'scale-110' 
                    : 'opacity-40 hover:opacity-100 hover:scale-105'
                }`}
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl transition-all border ${
                  isSelected 
                    ? 'bg-teal-500/20 border-teal-500/50 shadow-lg shadow-teal-500/20' 
                    : 'bg-white/5 border-transparent'
                }`}>
                  {config.emoji}
                </div>
                <span className={`text-[10px] tracking-widest uppercase ${isSelected ? 'text-teal-400 font-medium' : 'text-white/30'}`}>
                  {config.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="glass p-6 rounded-[32px] h-64 border-white/5">
        <h3 className="text-[10px] font-medium text-teal-400/40 uppercase tracking-[0.3em] mb-6 px-2">
          心情趨勢分析
        </h3>
        <ResponsiveContainer width="100%" height="80%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis 
              dataKey="date" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }}
            />
            <YAxis 
              domain={[1, 5]} 
              hide 
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(13, 148, 136, 0.8)',
                border: 'none',
                borderRadius: '12px',
                color: '#fff',
                fontSize: '12px'
              }}
              itemStyle={{ color: '#fff' }}
              cursor={{ stroke: 'rgba(20, 184, 166, 0.2)', strokeWidth: 2 }}
            />
            <Line 
              type="monotone" 
              dataKey="value" 
              name="心情分數"
              stroke="#2dd4bf" 
              strokeWidth={3}
              dot={{ r: 4, fill: '#2dd4bf', strokeWidth: 2, stroke: '#1a1a1a' }}
              activeDot={{ r: 6, strokeWidth: 0 }}
              connectNulls
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glass p-6 rounded-[24px] border-white/5">
          <h4 className="text-[10px] font-semibold text-teal-400 uppercase tracking-[0.2em] mb-2">心情洞察</h4>
          <p className="text-xs text-[#E2E8F0]/70 leading-relaxed font-light">
            規律的追蹤能幫助你更了解情緒波幅，觀察什麼是讓你感到快樂的關鍵。
          </p>
        </div>
        <div className="glass p-6 rounded-[24px] border-white/5">
          <h4 className="text-[10px] font-semibold text-teal-400 uppercase tracking-[0.2em] mb-2">溫馨提醒</h4>
          <p className="text-xs text-[#E2E8F0]/70 leading-relaxed font-light">
            每一種心情都是正當的，接納自己的情緒是正念的第一步。
          </p>
        </div>
      </div>
    </div>
  );
}
