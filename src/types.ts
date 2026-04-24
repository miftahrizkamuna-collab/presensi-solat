/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Prayer {
  id: string;
  name: string;
  time: string;
  icon: string;
}

export interface AttendanceRecord {
  prayerId: string;
  timestamp: string;
  status: 'on-time' | 'late' | 'missed';
}

export const PRAYERS: Prayer[] = [
  { id: 'subuh', name: 'Subuh', time: '04:35', icon: 'SunDim' },
  { id: 'dzuhur', name: 'Dzuhur', time: '12:05', icon: 'Sun' },
  { id: 'ashar', name: 'Ashar', time: '15:20', icon: 'CloudSun' },
  { id: 'maghrib', name: 'Maghrib', time: '18:10', icon: 'Sunset' },
  { id: 'isya', name: 'Isya', time: '19:20', icon: 'Moon' },
];
