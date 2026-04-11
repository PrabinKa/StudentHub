import React, { useCallback } from 'react';
import { StyleSheet, Text, View, FlatList, ActivityIndicator } from 'react-native';
import { FilterChips, ScreenWrapper, SearchInput, StudentCard } from '../../components';
import { useTheme } from '../../context/ThemeContext';
import { moderateScale, verticalScale } from 'react-native-size-matters';
import { getFontSize } from '../../theme/fonts';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Student } from '../../data/students';
import { calculateAttendance } from '../../utils/calculateAttendance';
import { TabNavigationProp } from '../../navigation/types';
import { Course } from '../../data/courses';
import { useStudents } from '../../hooks/useStudents';

interface StudentListScreenProps {
  navigation?: TabNavigationProp;
}

const StudentListScreen: React.FC<StudentListScreenProps> = ({ navigation }) => {
  const { theme } = useTheme();
  const { filteredStudents,
    courses,
    loading,
    coursesLoading,
    searchQuery,
    selectedCourse,
    setSearchQuery,
    setSelectedCourse, } = useStudents();

  const renderStudentCard = useCallback(({ index, item }: { index: number, item: Student }) => {
    const attendance = calculateAttendance(item);
    const course = courses.find(c => c.id === item.courseId);

    return (
      <StudentCard attendance={attendance} course={course || {} as Course} item={item} index={index} />
    );
  }, [courses]);

  const ListEmptyComponent = useCallback(
    () => (
      <View style={styles.emptyContainer}>
        <Ionicons name="people-outline" size={moderateScale(60)} color={theme.textSecondary} />
        <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
          No students found
        </Text>
      </View>
    ),
    [theme.textSecondary]
  );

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
        <View style={styles.filterWrapper}>
          <FilterChips
            courses={courses}
            selectedCourse={selectedCourse}
            loading={coursesLoading}
            onSelect={setSelectedCourse}
          />
        </View>
      </View>

      {/* Student List */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.primary} />
          <Text style={[styles.loadingText, { color: theme.textSecondary }]}>Loading...</Text>
        </View>
      ) : (
        <FlatList
          data={filteredStudents}
          renderItem={renderStudentCard}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={ListEmptyComponent}

          // Performance optimizations
          initialNumToRender={10}
          maxToRenderPerBatch={10}
          windowSize={5}
          removeClippedSubviews={true}
          updateCellsBatchingPeriod={50}

          // Helps avoid unnecessary re-renders
          extraData={filteredStudents}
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
  skeletonChip: {
    width: moderateScale(100),
    borderWidth: 0,
    height: verticalScale(30)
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