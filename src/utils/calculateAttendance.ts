export const calculateAttendance = (student) => {
  if (!student?.attendance.length) return 0;
  const present = student.attendance.filter((a) => a.present).length;
  return Math.round((present / student.attendance.length) * 100);
};
