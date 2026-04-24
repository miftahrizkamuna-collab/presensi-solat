/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calendar, Trophy, Zap, ChevronRight, Bell, Settings, User, Compass } from 'lucide-react';
import { PrayerCard } from './components/PrayerCard';
import { PRAYERS } from './types';

export default function App() {
  const [completedPrayers, setCompletedPrayers] = useState<string[]>([]);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [streak, setStreak] = useState(12);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCheckIn = (id: string) => {
    if (!completedPrayers.includes(id)) {
      setCompletedPrayers([...completedPrayers, id]);
    }
  };

  const progressValue = (completedPrayers.length / PRAYERS.length) * 100;

  return (
    <div className="flex bg-slate-50 text-slate-900 font-sans w-full h-screen overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className="w-72 bg-emerald-900 text-white flex flex-col shrink-0">
        <div className="p-8 flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-700/20">
            <Compass size={24} className="text-white" />
          </div>
          <span className="text-2xl font-bold font-display tracking-tight">Presensi</span>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          <a href="#" className="sidebar-link sidebar-link-active">
            <Calendar size={20} />
            Beranda
          </a>
          <a href="#" className="sidebar-link sidebar-link-inactive">
            <Trophy size={20} />
            Pencapaian
          </a>
          <a href="#" className="sidebar-link sidebar-link-inactive">
            <Zap size={20} />
            Statistik
          </a>
          <a href="#" className="sidebar-link sidebar-link-inactive">
            <Settings size={20} />
            Pengaturan
          </a>
        </nav>

        <div className="p-6 bg-emerald-950/50 border-t border-emerald-800/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-100 border-2 border-emerald-500 overflow-hidden flex items-center justify-center">
              <User size={20} className="text-emerald-700" />
            </div>
            <div>
              <p className="text-sm font-semibold">Ahmad Fauzi</p>
              <p className="text-[10px] text-emerald-400 font-medium uppercase tracking-wider">Premium Member</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col p-10 overflow-y-auto">
        {/* Header Section */}
        <header className="flex justify-between items-end mb-10">
          <div>
            <h1 className="text-4xl font-bold font-display text-slate-800 tracking-tight mb-2">Laporan Presensi</h1>
            <p className="text-slate-500 text-lg">Assalamu'alaikum, semoga harimu penuh berkah.</p>
          </div>
          <div className="text-right">
            <p className="text-emerald-700 font-bold text-xl font-display">
              {currentTime.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
            <p className="text-slate-400 text-sm font-medium">
              {currentTime.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} WIB
            </p>
          </div>
        </header>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          <div className="card-base flex flex-col justify-between">
            <div>
              <p className="text-slate-500 text-sm font-semibold mb-2 uppercase tracking-wider">Progress Hari Ini</p>
              <div className="flex items-center gap-3">
                <p className="text-4xl font-bold font-display">{Math.round(progressValue)}%</p>
                <span className="text-xs bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-bold border border-emerald-200">
                  {completedPrayers.length}/{PRAYERS.length}
                </span>
              </div>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full mt-6 overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progressValue}%` }}
                className="h-full bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.3)]"
              ></motion.div>
            </div>
          </div>

          <div className="card-base">
            <p className="text-slate-500 text-sm font-semibold mb-2 uppercase tracking-wider">Beruntun</p>
            <div className="flex items-center gap-3">
              <p className="text-4xl font-bold font-display text-slate-900">{streak}</p>
              <span className="text-xs bg-amber-50 text-amber-600 px-3 py-1 rounded-full font-bold border border-amber-100 uppercase">Hari</span>
            </div>
            <p className="text-xs text-emerald-600 font-semibold mt-3 flex items-center gap-1">
              <Zap size={10} fill="currentColor" /> +1 hari ini
            </p>
          </div>

          <div className="card-base">
            <p className="text-slate-500 text-sm font-semibold mb-2 uppercase tracking-wider">Ketuntasan</p>
            <p className="text-4xl font-bold font-display">92%</p>
            <p className="text-xs text-slate-400 font-medium mt-3">Konsisten 7 hari terakhir</p>
          </div>

          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="bg-emerald-600 p-6 rounded-2xl shadow-xl shadow-emerald-200 text-white flex flex-col justify-between"
          >
            <div>
              <p className="text-emerald-100 text-sm font-bold mb-1 uppercase tracking-wider">Selanjutnya</p>
              <p className="text-3xl font-bold font-display">Maghrib</p>
            </div>
            <div className="flex items-center justify-between mt-4">
              <p className="text-lg font-medium">18:10 WIB</p>
              <span className="text-xs bg-white/20 px-3 py-1 rounded-lg border border-white/10 font-bold">- 02:45</span>
            </div>
          </motion.div>
        </div>

        {/* Daily Attendance Section */}
        <div className="flex-1 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-slate-800 font-display">Daftar Kehadiran Ibadah</h3>
            <div className="flex gap-2">
              <button className="p-2 text-slate-400 hover:text-emerald-600 transition-colors"><ChevronRight className="rotate-180" /></button>
              <button className="p-2 text-slate-400 hover:text-emerald-600 transition-colors"><ChevronRight /></button>
            </div>
          </div>

          <div className="space-y-4">
            {PRAYERS.map((prayer, index) => (
              <PrayerCard
                key={prayer.id}
                prayer={prayer}
                index={index}
                isCompleted={completedPrayers.includes(prayer.id)}
                onCheckIn={handleCheckIn}
              />
            ))}
          </div>
        </div>

        {/* Footer Statistics Chart (Mockup representation) */}
        <footer className="mt-12 h-32 flex items-center gap-10 border-t border-slate-200 pt-8 shrink-0">
          <div className="flex-1">
            <p className="text-[10px] text-slate-400 uppercase font-black tracking-[0.2em] mb-4">Statistik Pekanan</p>
            <div className="flex items-end gap-3 h-14">
              {[60, 40, 90, 70, 100, 80, 100].map((h, i) => (
                <motion.div 
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  className={`w-full rounded-sm transition-all duration-300 ${i === 6 ? 'bg-emerald-600 ring-2 ring-emerald-600 ring-offset-2' : 'bg-emerald-200'}`}
                />
              ))}
            </div>
            <div className="flex justify-between mt-2">
              {['S', 'S', 'R', 'K', 'J', 'S', 'M'].map((d, i) => (
                <span key={i} className={`text-[9px] font-bold ${i === 6 ? 'text-emerald-700' : 'text-slate-400'}`}>{d}</span>
              ))}
            </div>
          </div>
          <div className="w-64 text-right">
            <p className="text-sm text-slate-500 font-medium leading-relaxed italic">
              "Barang siapa menjaga sholatnya, maka sholat itu akan menjadi cahaya baginya..."
            </p>
            <p className="text-xs text-emerald-700 mt-2 font-bold cursor-pointer hover:underline uppercase tracking-wider">
              Lihat Selengkapnya
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
