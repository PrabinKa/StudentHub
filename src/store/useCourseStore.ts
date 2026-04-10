import { create } from 'zustand';
import { Course } from '../data/courses';
import { Student } from '../data/students';
import * as courseService from '../services/courseService';

interface CourseWithStudentCount extends Course {
  studentCount: number;
}

interface CourseState {
  courses: CourseWithStudentCount[];
  selectedCourse: CourseWithStudentCount | null;
  courseStudents: Student[];
  loading: boolean;
  error: string | null;
  fetchCourses: () => Promise<void>;
  selectCourse: (course: CourseWithStudentCount | null) => void;
  fetchCourseStudents: (courseId: string) => Promise<void>;
}

export const useCourseStore = create<CourseState>((set) => ({
  courses: [],
  selectedCourse: null,
  courseStudents: [],
  loading: true,
  error: null,

  fetchCourses: async () => {
    try {
      set({ loading: true, error: null });
      const coursesData = await courseService.getCourseWithStudentCount();
      set({ courses: coursesData });
    } catch (err) {
      set({ error: 'Failed to load courses' });
      console.error(err);
    } finally {
      set({ loading: false });
    }
  },

  selectCourse: (course) => set({ selectedCourse: course }),

  fetchCourseStudents: async (courseId: string) => {
    try {
      set({ loading: true, error: null });
      const students = await courseService.getStudentsByCourse(courseId);
      set({ courseStudents: students });
    } catch (err) {
      set({ error: 'Failed to load course students' });
      console.error(err);
    } finally {
      set({ loading: false });
    }
  },
}));