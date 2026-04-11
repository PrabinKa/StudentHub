import { useState, useEffect, useCallback } from 'react';
import { useStudentStore } from '../store/useStudentStore';
import { useAttendanceStore } from '../store/useAttendanceStore';

export const useAttendance = () => {
  const { students, fetchStudents } = useStudentStore();
  const {
    selectedDate, setSelectedDate,
    markAttendance, getDateAttendance,
    loadAttendance, attendanceHistory,
    loading: attendanceLoading,
  } = useAttendanceStore();

  const [attendanceData, setAttendanceData] = useState<Record<string, boolean>>({});
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    fetchStudents();
    loadAttendance().then(() => setIsReady(true));
  }, []);

  useEffect(() => {
    if (isReady) setAttendanceData(getDateAttendance(selectedDate));
  }, [isReady, selectedDate, attendanceHistory, getDateAttendance]);

  const goToPreviousDay = useCallback(() => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() - 1);
    setSelectedDate(d.toISOString().split('T')[0]);
  }, [selectedDate, setSelectedDate]);

  const goToNextDay = useCallback(() => {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() + 1);
    setSelectedDate(d.toISOString().split('T')[0]);
  }, [selectedDate, setSelectedDate]);

  const handleMarkAttendance = useCallback(
    (studentId: string, present: boolean) =>
      markAttendance(studentId, selectedDate, present),
    [markAttendance, selectedDate]
  );

  return {
    students,
    attendanceData,
    selectedDate,
    isLoading: !isReady || attendanceLoading,
    goToPreviousDay,
    goToNextDay,
    handleMarkAttendance,
    getDateAttendance,
    attendanceHistory,
  };
};