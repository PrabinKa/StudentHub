import { useEffect } from 'react';
import { useStudentStore } from '../store/useStudentStore';

export const useStudents = () => {
  const {
    fetchStudents,
    getFilteredStudents,
    courses,
    loading,
    searchQuery,
    selectedCourse,
    setSearchQuery,
    setSelectedCourse,
    coursesLoading,
  } = useStudentStore();

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  const filteredStudents = getFilteredStudents();

  return {
    filteredStudents,
    courses,
    loading,
    coursesLoading,
    searchQuery,
    selectedCourse,
    setSearchQuery,
    setSelectedCourse,
  };
};