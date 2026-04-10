import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback, useMemo } from 'react';
import { Student } from '../data/students';
import { Course } from '../data/courses';
import * as studentService from '../services/studentService';

interface StudentContextType {
  students: Student[];
  courses: Course[];
  loading: boolean;
  error: string | null;
  searchQuery: string;
  selectedCourse: string | null;
  refreshStudents: () => Promise<void>;
  setSearchQuery: (query: string) => void;
  setSelectedCourse: (courseId: string | null) => void;
  updateNotes: (studentId: string, notes: string) => Promise<void>;
  filteredStudents: Student[];
}

const StudentContext = createContext<StudentContextType | undefined>(undefined);

interface StudentProviderProps {
  children: ReactNode;
}

export const StudentProvider: React.FC<StudentProviderProps> = ({ children }) => {
  const [students, setStudents] = useState<Student[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const [studentsData, coursesData] = await Promise.all([
        studentService.getAllStudents(),
        studentService.getCourses(),
      ]);
      setStudents(studentsData);
      setCourses(coursesData);
    } catch (err) {
      setError('Failed to load students');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const refreshStudents = async () => {
    await loadData();
  };

  const updateNotes = async (studentId: string, notes: string) => {
    try {
      await studentService.updateStudentNotes(studentId, notes);
      setStudents(prev =>
        prev.map(s => (s.id === studentId ? { ...s, notes } : s))
      );
    } catch (err) {
      setError('Failed to update notes');
      console.error(err);
    }
  };

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCourse = selectedCourse ? student.courseId === selectedCourse : true;
    return matchesSearch && matchesCourse;
  });

  const value: StudentContextType = useMemo(() => ({
    students,
    courses,
    loading,
    error,
    searchQuery,
    selectedCourse,
    refreshStudents,
    setSearchQuery,
    setSelectedCourse,
    updateNotes,
    filteredStudents,
  }), [
    students,
    courses,
    loading,
    error,
    searchQuery,
    selectedCourse,
    refreshStudents,
    updateNotes,
    filteredStudents,
  ]);

  return (
    <StudentContext.Provider value={value}>
      {children}
    </StudentContext.Provider>
  );
};

export const useStudentContext = (): StudentContextType => {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error('useStudentContext must be used within a StudentProvider');
  }
  return context;
};