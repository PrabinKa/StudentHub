import { create } from 'zustand';
import { Student } from '../data/students';
import { Course } from '../data/courses';
import * as studentService from '../services/studentService';

interface StudentState {
  students: Student[];
  courses: Course[];
  loading: boolean;
  coursesLoading: boolean;
  error: string | null;
  searchQuery: string;
  selectedCourse: string | null;
  fetchStudents: () => Promise<void>;
  setSearchQuery: (query: string) => void;
  setSelectedCourse: (courseId: string | null) => void;
  updateNotes: (studentId: string, notes: string) => Promise<void>;
  getFilteredStudents: () => Student[];
}

export const useStudentStore = create<StudentState>((set, get) => ({
  students: [],
  courses: [],
  loading: true,
  coursesLoading: true,
  error: null,
  searchQuery: '',
  selectedCourse: null,

  fetchStudents: async () => {
    try {
      set({ loading: true, coursesLoading: true, error: null });
      const [studentsData, coursesData] = await Promise.all([
        studentService.getAllStudents(),
        studentService.getCourses(),
      ]);
      set({ students: studentsData, courses: coursesData, coursesLoading: false });
    } catch (err) {
      set({ error: 'Failed to load students' });
      console.error(err);
    } finally {
      set({ loading: false });
    }
  },

  setSearchQuery: (query: string) => set({ searchQuery: query }),

  setSelectedCourse: (courseId: string | null) => set({ selectedCourse: courseId }),

  updateNotes: async (studentId: string, notes: string) => {
    try {
      await studentService.updateStudentNotes(studentId, notes);
      set((state) => ({
        students: state.students.map((s) =>
          s.id === studentId ? { ...s, notes } : s
        ),
      }));
    } catch (err) {
      set({ error: 'Failed to update notes' });
      console.error(err);
    }
  },

  getFilteredStudents: () => {
    const { students, searchQuery, selectedCourse } = get();
    return students.filter((student) => {
      const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCourse = selectedCourse ? student.courseId === selectedCourse : true;
      return matchesSearch && matchesCourse;
    });
  },
}));