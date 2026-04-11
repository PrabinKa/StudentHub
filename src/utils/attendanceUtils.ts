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
) => {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const today = new Date();
  const total = students.length || 1;

  return days.map((day, i) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (4 - i));
    const dateStr = date.toISOString().split("T")[0];
    const presentCount = Object.values(getDateAttendance(dateStr)).filter(
      Boolean,
    ).length;
    return {
      day,
      percentage: Math.round((presentCount / total) * 100),
    };
  });
};
