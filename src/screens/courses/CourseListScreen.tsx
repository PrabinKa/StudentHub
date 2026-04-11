import React, { useCallback } from 'react';
import { StyleSheet, Text, View, FlatList, ActivityIndicator } from 'react-native';
import { ScreenWrapper, CourseCard } from '../../components';
import { useTheme } from '../../context/ThemeContext';
import { moderateScale } from 'react-native-size-matters';
import { getFontSize } from '../../theme/fonts';
import Ionicons from '@expo/vector-icons/Ionicons';
import { MainStackNavigationProp } from '../../navigation/types';
import { Course } from '../../data/courses';
import { useCourses } from '../../hooks/useCourses';

interface CourseWithStudentCount extends Course {
  studentCount: number;
}

interface CourseListScreenProps {
  navigation?: MainStackNavigationProp;
}

const CourseListScreen: React.FC<CourseListScreenProps> = ({ navigation }) => {
  const { theme } = useTheme();
  const { courses, loading } = useCourses();

  const handleCoursePress = useCallback((course: CourseWithStudentCount) => {
    navigation?.navigate('CourseStudents', { courseId: course.id, courseName: course.name });
  }, [navigation]);

  const keyExtractor = useCallback((item: { id: any; }) => item.id, []);

  const renderCourseCard = ({ item }: { item: CourseWithStudentCount }) => {
    return (
      <CourseCard course={item} onPress={() => handleCoursePress(item)} />
    );
  };

  const renderEmptyComponent = () => {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="book-outline" size={moderateScale(60)} color={theme.textSecondary} />
        <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
          No courses found
        </Text>
      </View>
    )
  }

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
          <Text style={[styles.loadingText, { color: theme.textSecondary }]}>Loading...</Text>
        </View>
      ) : (
        <FlatList
          data={courses}
          renderItem={renderCourseCard}
          keyExtractor={keyExtractor}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          initialNumToRender={10}
          maxToRenderPerBatch={10}
          windowSize={5}
          removeClippedSubviews={true}
          updateCellsBatchingPeriod={50}
          extraData={courses}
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