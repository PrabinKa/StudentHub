import { Student } from "../data/students";

export const getAttendanceStats = (
  students: Student[],
  attendanceData: Record<string, boolean>,
) => {
  const present = students.filter((s) => attendanceData[s.id] === true).length;
  const absent = students.filter((s) => attendanceData[s.id] === false).length;
  return { present, absent, total: students.length };
};

export const getWeeklyData = (
  students: Student[],
  getDateAttendance: (date: string) => Record<string, boolean>,
  selectedDate: string,
) => {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const baseDate = new Date(selectedDate);
  const total = students.length || 1;

  const dayOfWeek = baseDate.getDay();
  const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;

  return days.map((_, i) => {
    const date = new Date(baseDate);
    date.setDate(baseDate.getDate() + mondayOffset + i);
    const dateStr = date.toISOString().split("T")[0];
    const dateAttendance = getDateAttendance(dateStr);
    const presentCount = Object.values(dateAttendance).filter(Boolean).length;
    return {
      day: days[i],
      percentage: Math.round((presentCount / total) * 100),
    };
  });
};
