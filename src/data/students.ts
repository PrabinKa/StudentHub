import { Course } from './courses';

export interface AttendanceRecord {
  date: string;
  present: boolean;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  courseId: string;
  course?: Course;
  attendance: AttendanceRecord[];
  notes: string;
  createdAt: string;
}

export const students: Student[] = [
  {
    id: 's1',
    name: 'Alice Johnson',
    email: 'alice.johnson@email.com',
    phone: '+1 234-567-8901',
    courseId: 'c1',
    attendance: [
      { date: '2026-04-01', present: true },
      { date: '2026-04-02', present: true },
      { date: '2026-04-03', present: false },
      { date: '2026-04-04', present: true },
      { date: '2026-04-05', present: true },
    ],
    notes: 'Very attentive student, participates well in class.',
    createdAt: '2026-01-15',
  },
  {
    id: 's2',
    name: 'Bob Williams',
    email: 'bob.williams@email.com',
    phone: '+1 234-567-8902',
    courseId: 'c1',
    attendance: [
      { date: '2026-04-01', present: true },
      { date: '2026-04-02', present: false },
      { date: '2026-04-03', present: true },
      { date: '2026-04-04', present: true },
      { date: '2026-04-05', present: false },
    ],
    notes: 'Needs more practice with React Native basics.',
    createdAt: '2026-01-20',
  },
  {
    id: 's3',
    name: 'Charlie Brown',
    email: 'charlie.brown@email.com',
    phone: '+1 234-567-8903',
    courseId: 'c2',
    attendance: [
      { date: '2026-04-01', present: true },
      { date: '2026-04-02', present: true },
      { date: '2026-04-03', present: true },
      { date: '2026-04-04', present: true },
      { date: '2026-04-05', present: true },
    ],
    notes: 'Excellent progress in JavaScript fundamentals.',
    createdAt: '2026-02-01',
  },
  {
    id: 's4',
    name: 'Diana Martinez',
    email: 'diana.martinez@email.com',
    phone: '+1 234-567-8904',
    courseId: 'c2',
    attendance: [
      { date: '2026-04-01', present: true },
      { date: '2026-04-02', present: true },
      { date: '2026-04-03', present: false },
      { date: '2026-04-04', present: false },
      { date: '2026-04-05', present: true },
    ],
    notes: 'Struggling with async/await concepts. Needs extra help.',
    createdAt: '2026-02-10',
  },
  {
    id: 's5',
    name: 'Ethan Davis',
    email: 'ethan.davis@email.com',
    phone: '+1 234-567-8905',
    courseId: 'c3',
    attendance: [
      { date: '2026-04-01', present: true },
      { date: '2026-04-02', present: true },
      { date: '2026-04-03', present: true },
      { date: '2026-04-04', present: false },
      { date: '2026-04-05', present: true },
    ],
    notes: 'Great understanding of TypeScript generics.',
    createdAt: '2026-02-15',
  },
  {
    id: 's6',
    name: 'Fiona Garcia',
    email: 'fiona.garcia@email.com',
    phone: '+1 234-567-8906',
    courseId: 'c3',
    attendance: [
      { date: '2026-04-01', present: true },
      { date: '2026-04-02', present: true },
      { date: '2026-04-03', present: true },
      { date: '2026-04-04', present: true },
      { date: '2026-04-05', present: true },
    ],
    notes: 'Outstanding performance, always submits work on time.',
    createdAt: '2026-02-20',
  },
  {
    id: 's7',
    name: 'George Wilson',
    email: 'george.wilson@email.com',
    phone: '+1 234-567-8907',
    courseId: 'c4',
    attendance: [
      { date: '2026-04-01', present: false },
      { date: '2026-04-02', present: true },
      { date: '2026-04-03', present: true },
      { date: '2026-04-04', present: true },
      { date: '2026-04-05', present: false },
    ],
    notes: 'Creative designs but needs to improve on usability principles.',
    createdAt: '2026-03-01',
  },
  {
    id: 's8',
    name: 'Hannah Lee',
    email: 'hannah.lee@email.com',
    phone: '+1 234-567-8908',
    courseId: 'c4',
    attendance: [
      { date: '2026-04-01', present: true },
      { date: '2026-04-02', present: true },
      { date: '2026-04-03', present: true },
      { date: '2026-04-04', present: true },
      { date: '2026-04-05', present: true },
    ],
    notes: 'Top performer in design assignments.',
    createdAt: '2026-03-05',
  },
];