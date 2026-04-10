export interface Course {
  id: string;
  name: string;
  code: string;
  instructor: string;
  duration: string;
}

export const courses: Course[] = [
  {
    id: 'c1',
    name: 'React Native Development',
    code: 'RN-101',
    instructor: 'John Smith',
    duration: '3 months',
  },
  {
    id: 'c2',
    name: 'JavaScript Fundamentals',
    code: 'JS-101',
    instructor: 'Jane Doe',
    duration: '2 months',
  },
  {
    id: 'c3',
    name: 'TypeScript Advanced',
    code: 'TS-201',
    instructor: 'Mike Johnson',
    duration: '1.5 months',
  },
  {
    id: 'c4',
    name: 'Mobile App Design',
    code: 'MAD-101',
    instructor: 'Sarah Williams',
    duration: '2 months',
  },
];