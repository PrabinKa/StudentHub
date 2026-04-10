import React, { useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, ActivityIndicator } from 'react-native';
import { ScreenWrapper, CourseCard } from '../../components';
import { useTheme } from '../../context/ThemeContext';
import { useCourseStore } from '../../store/useCourseStore';
import { moderateScale } from 'react-native-size-matters';
import { getFontSize } from '../../theme/fonts';
import Ionicons from '@expo/vector-icons/Ionicons';
import { MainStackNavigationProp } from '../../navigation/types';
import { Course } from '../../data/courses';

interface CourseWithStudentCount extends Course {
  studentCount: number;
}

interface CourseListScreenProps {
  navigation?: MainStackNavigationProp;
}

const CourseListScreen: React.FC<CourseListScreenProps> = ({ navigation }) => {
  const { theme } = useTheme();
  const { courses, loading, fetchCourses } = useCourseStore();

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const handleCoursePress = (course: CourseWithStudentCount) => {
    navigation?.navigate('CourseStudents', { courseId: course.id, courseName: course.name });
  };

  const renderCourseCard = ({ item }: { item: CourseWithStudentCount }) => {
    return (
      <CourseCard course={item} onPress={() => handleCoursePress(item)} />
    );
  };

  return (
    <ScreenWrapper>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.textPrimary }]}>Courses</Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
          {courses.length} course{courses.length === 1 ? '' : 's'}
        </Text>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.primary} />
          <Text style={[styles.loadingText, { color: theme.textSecondary }]}>Loading courses...</Text>
        </View>
      ) : (
        <FlatList
          data={courses}
          renderItem={renderCourseCard}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="book-outline" size={moderateScale(60)} color={theme.textSecondary} />
              <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
                No courses found
              </Text>
            </View>
          }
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
    marginTop: moderateScale(4),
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

export default CourseListScreen;