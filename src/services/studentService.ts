import { Student } from '../data/students';
import { Course } from '../data/courses';
import { storeData, getData } from '../utils/storage';

const STUDENTS_KEY = 'students';
const NOTES_KEY = 'student_notes';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const getRandomDelay = () => Math.floor(Math.random() * 500) + 500;

export const getStudents = async (): Promise<Student[]> => {
  await delay(getRandomDelay());
  const cached = await getData<Student[]>(STUDENTS_KEY);
  if (cached) {
    return cached;
  }
  return [];
};

export const getAllStudents = async (): Promise<Student[]> => {
  await delay(getRandomDelay());
  const { students } = await import('../data/students');
  const { courses } = await import('../data/courses');
  
  const studentsWithCourses = students.map(student => ({
    ...student,
    course: courses.find(c => c.id === student.courseId),
  }));
  
  return studentsWithCourses;
};

export const getStudentById = async (id: string): Promise<Student | null> => {
  await delay(getRandomDelay());
  const { students } = await import('../data/students');
  const { courses } = await import('../data/courses');
  
  const student = students.find(s => s.id === id);
  if (!student) return null;
  
  return {
    ...student,
    course: courses.find(c => c.id === student.courseId),
  };
};

export const getCourses = async (): Promise<Course[]> => {
  await delay(getRandomDelay());
  const { courses } = await import('../data/courses');
  return courses;
};

export const updateStudentNotes = async (studentId: string, notes: string): Promise<void> => {
  await delay(getRandomDelay());
  const allNotes = await getData<Record<string, string>>(NOTES_KEY) || {};
  allNotes[studentId] = notes;
  await storeData(NOTES_KEY, allNotes);
};

export const getStudentNotes = async (studentId: string): Promise<string> => {
  const allNotes = await getData<Record<string, string>>(NOTES_KEY) || {};
  return allNotes[studentId] || '';
};

export const saveAllStudents = async (students: Student[]): Promise<void> => {
  await storeData(STUDENTS_KEY, students);
};