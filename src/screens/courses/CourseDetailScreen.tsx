import React, { useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, ActivityIndicator } from 'react-native';
import { ScreenWrapper, StudentCard } from '../../components';
import { useTheme } from '../../context/ThemeContext';
import { useCourseStore } from '../../store/useCourseStore';
import { useStudentStore } from '../../store/useStudentStore';
import { moderateScale, verticalScale } from 'react-native-size-matters';
import { getFontSize } from '../../theme/fonts';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Student } from '../../data/students';
import { calculateAttendance } from '../../utils/calculateAttendance';
import { MainStackScreenProps } from '../../navigation/types';

type Props = MainStackScreenProps<'CourseStudents'>;

const CourseDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const { courseId, courseName } = route.params;
  const { theme } = useTheme();
  const { courseStudents, loading, fetchCourseStudents } = useCourseStore();
  const { courses } = useStudentStore();

  useEffect(() => {
    fetchCourseStudents(courseId);
  }, [courseId, fetchCourseStudents]);

  //Sets navigation header configs when component mounts
  useEffect(() => {
    navigation.setOptions({
      headerShown: true,
      title: courseName,
      headerStyle: { backgroundColor: theme.background },
      headerTintColor: theme.textPrimary,
    });
  }, [navigation, courseName, theme]);

  const renderStudentCard = ({ item }: { item: Student }) => {
    const attendance = calculateAttendance(item);
    const course = courses.find(c => c.id === item.courseId);

    return (
      <StudentCard attendance={attendance} course={course} item={item} />
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]} >
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.primary} />
          <Text style={[styles.loadingText, { color: theme.textSecondary }]}>Loading students...</Text>
        </View>
      ) : (
        <FlatList
          data={courseStudents}
          renderItem={renderStudentCard}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="people-outline" size={moderateScale(60)} color={theme.textSecondary} />
              <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
                No students in this course
              </Text>
            </View>
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: moderateScale(15),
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
    paddingVertical: moderateScale(20),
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

export default CourseDetailScreen;