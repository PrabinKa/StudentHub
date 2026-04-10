import React, { useCallback, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, ActivityIndicator, ScrollView } from 'react-native';
import { ScreenWrapper, SearchInput, StudentCard } from '../../components';
import { useTheme } from '../../context/ThemeContext';
import { useStudentStore } from '../../store/useStudentStore';
import { moderateScale, verticalScale } from 'react-native-size-matters';
import { getFontSize } from '../../theme/fonts';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Student } from '../../data/students';
import { calculateAttendance } from '../../utils/calculateAttendance';
import { TabNavigationProp } from '../../navigation/types';

interface StudentListScreenProps {
  navigation?: TabNavigationProp;
}

const StudentListScreen: React.FC<StudentListScreenProps> = ({ navigation }) => {
  const { theme } = useTheme();
  const {
    fetchStudents,
    getFilteredStudents,
    courses,
    loading,
    searchQuery,
    selectedCourse,
    setSearchQuery,
    setSelectedCourse,
  } = useStudentStore();
  const filteredStudents = getFilteredStudents();

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  const renderStudentCard = useCallback(({index, item }: {index: number, item: Student }) => {
    const attendance = calculateAttendance(item);
    const course = courses.find(c => c.id === item.courseId);

    return (
      <StudentCard attendance={attendance} course={course} item={item} index={index} />
    );
  }, [courses]);

  const renderEmptyComponent = () => {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="people-outline" size={moderateScale(60)} color={theme.textSecondary} />
        <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
          No students found
        </Text>
      </View>
    )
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

      {/* Filter students by course */}
      <View style={styles.filterWrapper}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}

          contentContainerStyle={styles.filterContainer} >
          <TouchableOpacity
            style={[
              styles.filterChip,
              { backgroundColor: !selectedCourse ? theme.primary : theme.card, borderColor: !selectedCourse ? theme.primary : theme.border, marginLeft: 0 },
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

      {/* Student List */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.primary} />
          <Text style={[styles.loadingText, { color: theme.textSecondary }]}>Loading students...</Text>
        </View>
      ) : (
        <FlatList
          data={filteredStudents}
          renderItem={renderStudentCard}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={renderEmptyComponent}
        />
      )}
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
  },
  filterChip: {
    paddingHorizontal: moderateScale(14),
    paddingVertical: verticalScale(8),
    borderRadius: moderateScale(20),
    borderWidth: 1,
    marginLeft: moderateScale(8)
  },
  filterChipText: {
    fontSize: getFontSize(13),
    fontWeight: '600',
  },
  listContainer: {
    paddingBottom: moderateScale(20),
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