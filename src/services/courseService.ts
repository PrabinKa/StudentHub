import { Course } from '../data/courses';
import { Student } from '../data/students';
import { storeData, getData } from '../utils/storage';

const COURSES_KEY = 'courses';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const getRandomDelay = () => Math.floor(Math.random() * 500) + 500;

export const getCourses = async (): Promise<Course[]> => {
  await delay(getRandomDelay());
  const { courses } = await import('../data/courses');
  return courses;
};

export const getCourseById = async (id: string): Promise<Course | null> => {
  await delay(getRandomDelay());
  const { courses } = await import('../data/courses');
  const course = courses.find(c => c.id === id);
  return course || null;
};

export const getStudentsByCourse = async (courseId: string): Promise<Student[]> => {
  await delay(getRandomDelay());
  const { students } = await import('../data/students');
  return students.filter(s => s.courseId === courseId);
};

export const getCourseWithStudentCount = async (): Promise<(Course & { studentCount: number })[]> => {
  await delay(getRandomDelay());
  const { courses } = await import('../data/courses');
  const { students } = await import('../data/students');
  
  return courses.map(course => ({
    ...course,
    studentCount: students.filter(s => s.courseId === course.id).length,
  }));
};