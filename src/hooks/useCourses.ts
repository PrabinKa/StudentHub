import { useEffect } from 'react';
import { useCourseStore } from '../store/useCourseStore';

export const useCourses = () => {
  const { courses, loading, fetchCourses } = useCourseStore();

  useEffect(() => {
    fetchCourses();
  }, []);

  return {
    courses,
    loading,
  };
};