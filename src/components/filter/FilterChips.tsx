import React, { memo } from 'react';
import { ScrollView, TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { moderateScale, verticalScale } from 'react-native-size-matters';
import { useTheme } from '../../context/ThemeContext';
import { Course } from '../../data/courses';
import { getFontSize } from '../../theme/fonts';

interface FilterChipsProps {
  courses: Course[];
  selectedCourse: string | null;
  loading: boolean;
  onSelect: (id: string | null) => void;
}

const SKELETON_COUNT = 3;

export const FilterChips: React.FC<FilterChipsProps> = memo(({ courses, selectedCourse, loading, onSelect }) => {
  const { theme } = useTheme();

  const getChipStyle = (isActive: boolean) => ({
    backgroundColor: isActive ? theme.primary : theme.card,
    borderColor: isActive ? theme.primary : theme.border,
  });

  const getTextStyle = (isActive: boolean) => ({
    color: isActive ? '#FFFFFF' : theme.textPrimary,
  });

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {/* All filter */}
      <TouchableOpacity
        style={[styles.chip, { marginLeft: 0 }, getChipStyle(!selectedCourse)]}
        onPress={() => onSelect(null)}
      >
        <Text style={[styles.chipText, getTextStyle(!selectedCourse)]}>All</Text>
      </TouchableOpacity>

      {/* Skeleton or real chips */}
      {loading
        ? Array.from({ length: SKELETON_COUNT }).map((_, i) => (
            <View
              key={i}
              style={[styles.chip, styles.skeleton, { backgroundColor: theme.skeletonBase }]}
            />
          ))
        : courses.map(course => {
            const isActive = selectedCourse === course.id;
            return (
              <TouchableOpacity
                key={course.id}
                style={[styles.chip, getChipStyle(isActive)]}
                onPress={() => onSelect(course.id)}
              >
                <Text style={[styles.chipText, getTextStyle(isActive)]}>
                  {course.name}
                </Text>
              </TouchableOpacity>
            );
          })}
    </ScrollView>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  chip: {
    paddingHorizontal: moderateScale(14),
    paddingVertical: verticalScale(8),
    borderRadius: moderateScale(20),
    borderWidth: 1,
    marginLeft: moderateScale(8),
  },
  skeleton: {
    width: moderateScale(100),
    borderWidth: 0,
    height: verticalScale(30),
  },
  chipText: {
    fontSize: getFontSize(13),
    fontWeight: '600',
  },
});