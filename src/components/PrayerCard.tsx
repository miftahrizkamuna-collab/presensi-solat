/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check } from 'lucide-react';
import * as Icons from 'lucide-react';
import { Prayer } from '../types';

interface PrayerCardProps {
  prayer: Prayer;
  isCompleted: boolean;
  onCheckIn: (id: string) => void;
  index: number;
}

export const PrayerCard: React.FC<PrayerCardProps> = ({ prayer, isCompleted, onCheckIn, index }) => {
  const IconComponent = (Icons as any)[prayer.icon];

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className={`relative overflow-hidden rounded-xl border p-4 flex items-center justify-between transition-all duration-300 ${
        isCompleted 
          ? 'bg-emerald-50 border-emerald-200 shadow-sm' 
          : 'bg-white border-slate-200 hover:border-emerald-300 hover:shadow-md'
      }`}
    >
      <div className="flex items-center gap-4">
        <div className={`w-14 h-14 rounded-lg flex items-center justify-center border transition-colors duration-300 ${
          isCompleted 
            ? 'bg-white border-emerald-100 text-emerald-600' 
            : 'bg-slate-50 border-slate-100 text-slate-400'
        }`}>
          {IconComponent && <IconComponent size={24} />}
        </div>
        <div>
          <h4 className={`font-bold text-lg font-display ${isCompleted ? 'text-emerald-900' : 'text-slate-700'}`}>
            {prayer.name}
          </h4>
          <p className={`text-xs font-semibold uppercase tracking-widest ${isCompleted ? 'text-emerald-600' : 'text-slate-400'}`}>
            Jadwal: {prayer.time}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="text-right hidden sm:block">
          {isCompleted ? (
            <>
              <p className="text-sm font-bold text-emerald-700">{prayer.time}</p>
              <p className="text-[10px] uppercase font-black tracking-tighter text-emerald-500">Tepat Waktu</p>
            </>
          ) : (
            <p className="text-sm font-medium text-slate-300 italic">Belum Presensi</p>
          )}
        </div>

        <button
          onClick={() => !isCompleted && onCheckIn(prayer.id)}
          disabled={isCompleted}
          className={`px-6 py-2.5 rounded-lg font-bold text-sm transition-all duration-300 ${
            isCompleted
              ? 'bg-emerald-100/50 text-emerald-600 cursor-default flex items-center gap-2 border border-emerald-200'
              : 'bg-emerald-600 text-white hover:bg-emerald-700 active:scale-95 shadow-md shadow-emerald-200'
          }`}
        >
          <AnimatePresence mode="wait">
            {isCompleted ? (
              <motion.div
                key="done"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex items-center gap-2"
              >
                <Check size={16} strokeWidth={3} />
                <span>Selesai</span>
              </motion.div>
            ) : (
              <motion.div
                key="todo"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
              >
                Presensi
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Subtle background detail */}
      {isCompleted && (
        <div className="absolute right-0 top-0 h-full w-1 bg-emerald-500"></div>
      )}
    </motion.div>
  );
};
