export interface Course {
  id: number;
  title: string;
  instructor: string;
  description: string;
}

export const courses: Course[] = [
  {
    id: 1,
    title: 'Intro to Web Development',
    instructor: 'Dr. Smith',
    description:
      'Learn the basics of HTML, CSS, and JavaScript to build modern web pages.',
  },
  {
    id: 2,
    title: 'React with TypeScript',
    instructor: 'Prof. Johnson',
    description:
      'Build robust React applications using static typing and modern tooling.',
  },
  {
    id: 3,
    title: 'Data Structures',
    instructor: 'Dr. Lee',
    description:
      'Understand core data structures and their applications in everyday programming.',
  },
  {
    id: 4,
    title: 'Backend Fundamentals',
    instructor: 'Dr. Brown',
    description:
      'Introduction to REST APIs, databases, and server-side development concepts.',
  },
];

export const getCourseById = (id: number): Course | undefined =>
  courses.find((course) => course.id === id);

