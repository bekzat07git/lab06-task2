import React from 'react';
import { useParams, useLoaderData } from 'react-router-dom';
import type { Course } from '../data';

export const CourseDetail = () => {
  const { id } = useParams();
  const { course } = useLoaderData() as { course: Course };

  return (
    <section>
      <h1>{course.title}</h1>
      <p>
        <strong>Instructor:</strong> {course.instructor}
      </p>
      <p>{course.description}</p>
      <p style={{ marginTop: 16, fontSize: 14, color: '#6b7280' }}>
        Route ID parameter: {id}
      </p>
    </section>
  );
};

