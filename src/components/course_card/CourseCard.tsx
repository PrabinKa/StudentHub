import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { moderateScale, verticalScale } from 'react-native-size-matters';
import { useTheme } from '../../context/ThemeContext';
import { getFontSize } from '../../theme/fonts';
import { Course } from '../../data/courses';
import Ionicons from '@expo/vector-icons/Ionicons';
import Animated, { LinearTransition } from 'react-native-reanimated';

interface CourseCardProps {
  course: Course & { studentCount: number };
  onPress: () => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, onPress }) => {
  const { theme } = useTheme();

  return (
    <Animated.View
      layout={LinearTransition}
    >
      <TouchableOpacity
        style={[styles.card, { backgroundColor: theme.card }]}
        onPress={onPress}
        activeOpacity={0.8}
      >
        <View style={[styles.iconContainer, { backgroundColor: theme.primary }]}>
          <Ionicons name="book" size={moderateScale(24)} color="#FFFFFF" />
        </View>
        <View style={styles.cardContent}>
          <Text style={[styles.courseName, { color: theme.textPrimary }]}>{course.name}</Text>
          <Text style={[styles.instructor, { color: theme.textSecondary }]}>
            {course.instructor}
          </Text>
          <View style={styles.statsContainer}>
            <View style={[styles.statBadge, { backgroundColor: theme.background }]}>
              <Ionicons name="people" size={moderateScale(14)} color={theme.primary} />
              <Text style={[styles.statText, { color: theme.textSecondary }]}>
                {course.studentCount} student{course.studentCount === 1 ? '' : 's'}
              </Text>
            </View>
            <View style={[styles.statBadge, { backgroundColor: theme.background }]}>
              <Ionicons name="code-slash" size={moderateScale(14)} color={theme.primary} />
              <Text style={[styles.statText, { color: theme.textSecondary }]}>
                {course.code}
              </Text>
            </View>
          </View>
        </View>
        <Ionicons name="chevron-forward" size={moderateScale(20)} color={theme.textSecondary} />
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: moderateScale(16),
    borderRadius: moderateScale(16),
    marginBottom: moderateScale(12),
  },
  iconContainer: {
    width: moderateScale(50),
    height: moderateScale(50),
    borderRadius: moderateScale(12),
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContent: {
    flex: 1,
    marginLeft: moderateScale(14),
    marginRight: moderateScale(8),
  },
  courseName: {
    fontSize: getFontSize(16),
    fontWeight: '700',
    marginBottom: verticalScale(2),
  },
  instructor: {
    fontSize: getFontSize(13),
    marginBottom: verticalScale(6),
  },
  statsContainer: {
    flexDirection: 'row',
    gap: moderateScale(8),
  },
  statBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: moderateScale(10),
    paddingVertical: verticalScale(4),
    borderRadius: moderateScale(12),
  },
  statText: {
    fontSize: getFontSize(12),
    marginLeft: verticalScale(4),
  },
});