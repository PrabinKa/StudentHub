import React from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, ActivityIndicator, ScrollView } from 'react-native';
import { ScreenWrapper, SearchInput } from '../../components';
import { useTheme } from '../../context/ThemeContext';
import { useStudentContext } from '../../store/StudentContext';
import { moderateScale, verticalScale } from 'react-native-size-matters';
import { getFontSize } from '../../theme/fonts';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Student } from '../../data/students';

interface StudentListScreenProps {
  navigation?: any;
}

const StudentListScreen: React.FC<StudentListScreenProps> = ({ navigation }) => {
  const { theme } = useTheme();
  const {
    filteredStudents,
    courses,
    loading,
    searchQuery,
    selectedCourse,
    setSearchQuery,
    setSelectedCourse,
  } = useStudentContext();

  const calculateAttendance = (student: Student) => {
    if (!student.attendance.length) return 0;
    const present = student.attendance.filter(a => a.present).length;
    return Math.round((present / student.attendance.length) * 100);
  };

  const renderStudentCard = ({ item }: { item: Student }) => {
    const attendance = calculateAttendance(item);
    const course = courses.find(c => c.id === item.courseId);

    return (
      <TouchableOpacity
        style={[styles.card, { backgroundColor: theme.card }]}
        onPress={() => navigation?.navigate('StudentDetail', { studentId: item.id })}
        activeOpacity={0.8}
      >
        <View style={[styles.avatarContainer, { backgroundColor: theme.primary }]}>
          <Text style={styles.avatarText}>
            {item.name.split(' ').map(n => n[0]).join('').toUpperCase()}
          </Text>
        </View>
        <View style={styles.cardContent}>
          <Text style={[styles.studentName, { color: theme.textPrimary }]}>{item.name}</Text>
          <Text style={[styles.courseName, { color: theme.textSecondary }]}>
            {course?.name || 'No course'}
          </Text>
          <View style={styles.attendanceContainer}>
            <View style={[styles.attendanceBadge, { backgroundColor: theme.background }]}>
              <Ionicons
                name={attendance >= 75 ? 'checkmark-circle' : attendance >= 50 ? 'alert-circle' : 'close-circle'}
                size={moderateScale(14)}
                color={attendance >= 75 ? theme.success : attendance >= 50 ? theme.warning : theme.error}
              />
              <Text style={[styles.attendanceText, { color: theme.textSecondary }]}>
                {attendance}% Attendance
              </Text>
            </View>
          </View>
        </View>
        <Ionicons name="chevron-forward" size={moderateScale(20)} color={theme.textSecondary} />
      </TouchableOpacity>
    );
  };

  if (loading) {
    return (
      <ScreenWrapper>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.primary} />
          <Text style={[styles.loadingText, { color: theme.textSecondary }]}>Loading students...</Text>
        </View>
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.textPrimary }]}>Students</Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
          {filteredStudents.length} student{filteredStudents.length === 1 ? '' : 's'}
        </Text>
      </View>

      {/* Student search input field */}
      <SearchInput searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <View style={styles.filterWrapper}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}

          contentContainerStyle={styles.filterContainer} >
          <TouchableOpacity
            style={[
              styles.filterChip,
              { backgroundColor: !selectedCourse ? theme.primary : theme.card, borderColor: !selectedCourse ? theme.primary : theme.border },
            ]}
            onPress={() => setSelectedCourse(null)}
          >
            <Text style={[styles.filterChipText, { color: !selectedCourse ? '#FFFFFF' : theme.textPrimary }]}>
              All
            </Text>
          </TouchableOpacity>
          {courses.map(course => (
            <TouchableOpacity
              key={course.id}
              style={[
                styles.filterChip,
                { backgroundColor: selectedCourse === course.id ? theme.primary : theme.card, borderColor: selectedCourse === course.id ? theme.primary : theme.border },
              ]}
              onPress={() => setSelectedCourse(course.id)}
            >
              <Text style={[styles.filterChipText, { color: selectedCourse === course.id ? '#FFFFFF' : theme.textPrimary }]}>
                {course.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={filteredStudents}
        renderItem={renderStudentCard}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="people-outline" size={moderateScale(60)} color={theme.textSecondary} />
            <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
              No students found
            </Text>
          </View>
        }
      />
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  header: {
    marginBottom: moderateScale(16),
  },
  title: {
    fontSize: getFontSize(28),
    fontWeight: '700',
  },
  subtitle: {
    fontSize: getFontSize(14),
    marginTop: verticalScale(4),
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: moderateScale(12),
    fontSize: getFontSize(16),
  },
  filterWrapper: {
    height: verticalScale(44),
    marginBottom: moderateScale(12),
  },
  filterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: moderateScale(8),
    paddingRight: moderateScale(8),
  },
  filterChip: {
    paddingHorizontal: moderateScale(14),
    paddingVertical: verticalScale(8),
    borderRadius: moderateScale(20),
    borderWidth: 1,
    marginRight: moderateScale(8)
  },
  filterChipText: {
    fontSize: getFontSize(13),
    fontWeight: '600',
  },
  listContainer: {
    paddingBottom: moderateScale(20),
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: moderateScale(16),
    borderRadius: moderateScale(16),
    marginBottom: moderateScale(12),
  },
  avatarContainer: {
    width: moderateScale(50),
    height: moderateScale(50),
    borderRadius: moderateScale(25),
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: getFontSize(18),
    fontWeight: '700',
  },
  cardContent: {
    flex: 1,
    marginLeft: moderateScale(14),
    marginRight: moderateScale(8),
  },
  studentName: {
    fontSize: getFontSize(16),
    fontWeight: '700',
    marginBottom: verticalScale(2),
  },
  courseName: {
    fontSize: getFontSize(13),
    marginBottom: verticalScale(6),
  },
  attendanceContainer: {
    flexDirection: 'row',
  },
  attendanceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: moderateScale(10),
    paddingVertical: verticalScale(4),
    borderRadius: moderateScale(12),
  },
  attendanceText: {
    fontSize: getFontSize(12),
    marginLeft: verticalScale(4),
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: moderateScale(60),
  },
  emptyText: {
    fontSize: getFontSize(16),
    marginTop: moderateScale(12),
  },
});

export default StudentListScreen;