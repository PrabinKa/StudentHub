import React, { useEffect, useCallback } from 'react';
import { StyleSheet, Text, View, FlatList, ActivityIndicator } from 'react-native';
import { StudentCard } from '../../components';
import { useTheme } from '../../context/ThemeContext';
import { moderateScale } from 'react-native-size-matters';
import { getFontSize } from '../../theme/fonts';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Student } from '../../data/students';
import { calculateAttendance } from '../../utils/calculateAttendance';
import { MainStackScreenProps } from '../../navigation/types';
import { Course } from '../../data/courses';
import { useCourseDetails } from '../../hooks/useCourseDetails';

type Props = MainStackScreenProps<'CourseStudents'>;

const CourseDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const { courseId, courseName } = route.params;
  const { theme } = useTheme();
  const { loading, courseMap, courseStudents } = useCourseDetails(courseId);


  useEffect(() => {
    navigation.setOptions({
      headerShown: true,
      title: courseName,
      headerStyle: { backgroundColor: theme.background },
      headerTintColor: theme.textPrimary,
    });
  }, [courseName, theme]);

  const renderStudentCard = useCallback(
    ({ item }: { item: Student }) => {
      const attendance = calculateAttendance(item);
      const course = courseMap.get(item.courseId) ?? ({} as Course);
      return <StudentCard attendance={attendance} course={course} item={item} />;
    },
    [courseMap]
  );

  const ListEmptyComponent = useCallback(
    () => (
      <View style={styles.emptyContainer}>
        <Ionicons
          name="people-outline"
          size={moderateScale(60)}
          color={theme.textSecondary}
        />
        <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
          No students in this course
        </Text>
      </View>
    ),
    [theme.textSecondary]
  );

  const keyExtractor = useCallback((item: Student) => item.id, []);

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.background }]}>
        <ActivityIndicator size="large" color={theme.primary} />
        <Text style={[styles.loadingText, { color: theme.textSecondary }]}>
          Loading...
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <FlatList
        data={courseStudents}
        renderItem={renderStudentCard}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={ListEmptyComponent}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={5}
        removeClippedSubviews={true}
        updateCellsBatchingPeriod={50}
      />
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