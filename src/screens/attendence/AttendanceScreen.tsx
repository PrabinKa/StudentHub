import React, { useEffect, useState, useCallback } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { moderateScale, verticalScale } from 'react-native-size-matters';
import { useTheme } from '../../context/ThemeContext';
import { getFontSize } from '../../theme/fonts';
import { useStudentStore } from '../../store/useStudentStore';
import { useAttendanceStore } from '../../store/useAttendanceStore';
import { Student } from '../../data/students';
import Ionicons from '@expo/vector-icons/Ionicons';
import { colors } from '../../theme/colors';
import { ScreenWrapper } from '../../components';


const AttendanceScreen: React.FC = () => {
  const { theme } = useTheme();
  const { students, fetchStudents } = useStudentStore();
  const {
    selectedDate,
    setSelectedDate,
    markAttendance,
    getDateAttendance,
    loadAttendance,
    attendanceHistory,
    loading: attendanceLoading
  } = useAttendanceStore();

  const [attendanceData, setAttendanceData] = useState<Record<string, boolean>>({});
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    fetchStudents();
    loadAttendance().then(() => setIsReady(true));
  }, []);

  const updateAttendanceData = useCallback(() => {
    setAttendanceData(getDateAttendance(selectedDate));
  }, [selectedDate, getDateAttendance]);

  useEffect(() => {
    if (isReady) {
      updateAttendanceData();
    }
  }, [isReady, updateAttendanceData, attendanceHistory]);

  const handleMarkAttendance = async (studentId: string, present: boolean) => {
    await markAttendance(studentId, selectedDate, present);
  };

  const getAttendanceRate = (student: Student): number => {
    const localRecords = getDateAttendance(selectedDate);
    const allDates = [...new Set([...student.attendance.map(a => a.date), selectedDate])];
    const presentCount = allDates.filter(d => localRecords[d] !== false).length;
    return Math.round((presentCount / allDates.length) * 100);
  };

  const getCourseAttendanceStats = (): { present: number; absent: number } => {
    const present = students.filter(s => attendanceData[s.id] === true).length;
    const absent = students.filter(s => attendanceData[s.id] === false).length;
    return { present, absent };
  };

  const getWeeklyData = () => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const today = new Date();
    return days.map((day, i) => {
      const date = new Date(today);
      date.setDate(today.getDate() - (4 - i));
      const dateStr = date.toISOString().split('T')[0];
      const dayAttendance = getDateAttendance(dateStr);
      const presentCount = Object.values(dayAttendance).filter(v => v).length;
      const total = students.length || 1;
      return { day, present: presentCount, total: total, percentage: Math.round((presentCount / total) * 100) };
    });
  };

  const renderStudentItem = ({ item }: { item: Student }) => {
    const isPresent = attendanceData[item.id] === true;
    const isAbsent = attendanceData[item.id] === false;
    const attendanceRate = getAttendanceRate(item);

    return (
      <View style={[styles.studentCard, { backgroundColor: theme.card }]}>
        <View style={styles.studentInfo}>
          <View style={[styles.avatar, { backgroundColor: theme.primary }]}>
            <Text style={styles.avatarText}>{item.name.charAt(0)}</Text>
          </View>
          <View>
            <Text style={[styles.studentName, { color: theme.textPrimary }]}>{item.name}</Text>
            <Text style={[styles.attendanceRate, { color: theme.textSecondary }]}>
              {attendanceRate}% attendance
            </Text>
          </View>
        </View>
        <View style={styles.attendanceButtons}>
          <TouchableOpacity
            style={[
              styles.attendBtn,
              isPresent && { backgroundColor: colors.success500 }
            ]}
            onPress={() => handleMarkAttendance(item.id, true)}
          >
            <Ionicons name="checkmark" size={moderateScale(18)} color={isPresent ? '#fff' : colors.success500} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.attendBtn,
              isAbsent && { backgroundColor: colors.error500 }
            ]}
            onPress={() => handleMarkAttendance(item.id, false)}
          >
            <Ionicons name="close" size={moderateScale(18)} color={isAbsent ? '#fff' : colors.error500} />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const stats = getCourseAttendanceStats();
  const weeklyData = getWeeklyData();
  const today = new Date().toISOString().split('T')[0];
  const isToday = selectedDate === today;

  if (!isReady || attendanceLoading) {
    return (
      <ScreenWrapper>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.primary} />
        </View>
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={[styles.title, { color: theme.textPrimary }]}>Attendance</Text>

        <View style={[styles.dateContainer, { backgroundColor: theme.card }]}>
          <TouchableOpacity onPress={() => {
            const d = new Date(selectedDate);
            d.setDate(d.getDate() - 1);
            setSelectedDate(d.toISOString().split('T')[0]);
          }}>
            <Ionicons name="chevron-back" size={moderateScale(24)} color={theme.primary} />
          </TouchableOpacity>
          <Text style={[styles.selectedDate, { color: theme.textPrimary }]}>{selectedDate}</Text>
          <TouchableOpacity onPress={() => {
            const d = new Date(selectedDate);
            d.setDate(d.getDate() + 1);
            setSelectedDate(d.toISOString().split('T')[0]);
          }}>
            <Ionicons name="chevron-forward" size={moderateScale(24)} color={theme.primary} />
          </TouchableOpacity>
        </View>

        <View style={[styles.statsCard, { backgroundColor: theme.card }]}>
          <Text style={[styles.statsTitle, { color: theme.textPrimary }]}>{isToday ? "Today's Summary" : `Summary: ${selectedDate}`}</Text>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: colors.success500 }]}>{stats.present}</Text>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Present</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: colors.error500 }]}>{stats.absent}</Text>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Absent</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: theme.primary }]}>{students.length}</Text>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Total</Text>
            </View>
          </View>
        </View>

        <View style={[styles.chartCard, { backgroundColor: theme.card }]}>
          <Text style={[styles.chartTitle, { color: theme.textPrimary }]}>Weekly Overview</Text>
          <View style={styles.chartContainer}>
            {weeklyData.map((data, i) => (
              <View key={i} style={styles.barContainer}>
                <View style={[styles.barWrapper, { backgroundColor: theme.background }]}>
                  <View
                    style={[
                      styles.bar,
                      {
                        height: `${data.percentage}%`,
                        backgroundColor: theme.primary
                      }
                    ]}
                  />
                </View>
                <Text style={[styles.barLabel, { color: theme.textSecondary }]}>{data.day}</Text>
                <Text style={[styles.barValue, { color: theme.textPrimary }]}>{data.percentage}%</Text>
              </View>
            ))}
          </View>
        </View>

        <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Students</Text>
        <FlatList
          data={students}
          renderItem={renderStudentItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: moderateScale(20) }}
          scrollEnabled={false}
        />
      </ScrollView>
    </ScreenWrapper>
  );
};

export default AttendanceScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: moderateScale(16),
  },
  title: {
    fontSize: getFontSize(24),
    fontWeight: '700',
    marginBottom: verticalScale(16),
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: moderateScale(12),
    borderRadius: moderateScale(12),
    marginBottom: verticalScale(16),
    gap: moderateScale(16),
  },
  selectedDate: {
    fontSize: getFontSize(16),
    fontWeight: '600',
  },
  courseList: {
    marginBottom: verticalScale(16),
  },
  courseChip: {
    paddingHorizontal: moderateScale(16),
    paddingVertical: verticalScale(8),
    borderRadius: moderateScale(20),
    marginRight: moderateScale(8),
  },
  courseChipText: {
    fontSize: getFontSize(14),
  },
  statsCard: {
    padding: moderateScale(16),
    borderRadius: moderateScale(16),
    marginBottom: verticalScale(16),
  },
  statsTitle: {
    fontSize: getFontSize(16),
    fontWeight: '600',
    marginBottom: verticalScale(12),
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: getFontSize(24),
    fontWeight: '700',
  },
  statLabel: {
    fontSize: getFontSize(12),
    marginTop: verticalScale(4),
  },
  chartCard: {
    padding: moderateScale(16),
    borderRadius: moderateScale(16),
    marginBottom: verticalScale(16),
  },
  chartTitle: {
    fontSize: getFontSize(16),
    fontWeight: '600',
    marginBottom: verticalScale(16),
  },
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: verticalScale(120),
  },
  barContainer: {
    alignItems: 'center',
    flex: 1,
  },
  barWrapper: {
    width: moderateScale(30),
    height: verticalScale(80),
    borderRadius: moderateScale(6),
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  bar: {
    width: '100%',
    borderRadius: moderateScale(6),
  },
  barLabel: {
    fontSize: getFontSize(10),
    marginTop: verticalScale(4),
  },
  barValue: {
    fontSize: getFontSize(10),
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: getFontSize(18),
    fontWeight: '600',
    marginBottom: verticalScale(12),
  },
  studentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: moderateScale(12),
    borderRadius: moderateScale(12),
    marginBottom: moderateScale(10),
  },
  studentInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(20),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: moderateScale(12),
  },
  avatarText: {
    color: '#fff',
    fontSize: getFontSize(16),
    fontWeight: '600',
  },
  studentName: {
    fontSize: getFontSize(14),
    fontWeight: '600',
  },
  attendanceRate: {
    fontSize: getFontSize(12),
  },
  attendanceButtons: {
    flexDirection: 'row',
    gap: moderateScale(8),
  },
  attendBtn: {
    width: moderateScale(36),
    height: moderateScale(36),
    borderRadius: moderateScale(18),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.gray300,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});