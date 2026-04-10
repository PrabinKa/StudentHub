import { create } from 'zustand';
import { storeData, getData } from '../utils/storage';
import { AttendanceRecord } from '../data/students';

interface AttendanceState {
  attendanceHistory: Record<string, AttendanceRecord[]>;
  loading: boolean;
  selectedDate: string;
  setSelectedDate: (date: string) => void;
  loadAttendance: () => Promise<void>;
  markAttendance: (studentId: string, date: string, present: boolean) => Promise<void>;
  getStudentAttendance: (studentId: string) => AttendanceRecord[];
  getDateAttendance: (date: string) => Record<string, boolean>;
}

const STORAGE_KEY = 'attendance';

export const useAttendanceStore = create<AttendanceState>((set, get) => ({
  attendanceHistory: {},
  loading: false,
  selectedDate: new Date().toISOString().split('T')[0],

  setSelectedDate: (date: string) => set({ selectedDate: date }),

  loadAttendance: async () => {
    set({ loading: true });
    const data = await getData<Record<string, AttendanceRecord[]>>(STORAGE_KEY);
    set({ attendanceHistory: data || {}, loading: false });
  },

  markAttendance: async (studentId: string, date: string, present: boolean) => {
    const { attendanceHistory } = get();
    const updatedHistory = { ...attendanceHistory };
    
    if (!updatedHistory[studentId]) {
      updatedHistory[studentId] = [];
    }
    
    const existingIndex = updatedHistory[studentId].findIndex(r => r.date === date);
    if (existingIndex >= 0) {
      updatedHistory[studentId][existingIndex] = { date, present };
    } else {
      updatedHistory[studentId].push({ date, present });
    }
    
    await storeData(STORAGE_KEY, updatedHistory);
    set({ attendanceHistory: updatedHistory });
  },

  getStudentAttendance: (studentId: string) => {
    const { attendanceHistory } = get();
    return attendanceHistory[studentId] || [];
  },

  getDateAttendance: (date: string) => {
    const { attendanceHistory } = get();
    const result: Record<string, boolean> = {};
    Object.keys(attendanceHistory).forEach(studentId => {
      const record = attendanceHistory[studentId].find(r => r.date === date);
      if (record) {
        result[studentId] = record.present;
      }
    });
    return result;
  },
}));