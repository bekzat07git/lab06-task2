import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { courses } from '../data';

export const Courses = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const sortOrder = searchParams.get('sort') || 'asc';

  const sorted = [...courses].sort((a, b) =>
    sortOrder === 'desc'
      ? b.title.localeCompare(a.title)
      : a.title.localeCompare(b.title),
  );

  const toggleSort = () => {
    setSearchParams({
      sort: sortOrder === 'asc' ? 'desc' : 'asc',
    });
  };

  return (
    <section>
      <h1>Courses</h1>
      <button
        onClick={toggleSort}
        style={{
          marginBottom: 12,
          padding: '6px 12px',
          borderRadius: 999,
          border: '1px solid #d1d5db',
          backgroundColor: '#f9fafb',
          cursor: 'pointer',
        }}
      >
        Sort: {sortOrder.toUpperCase()}
      </button>
      <ul style={{ paddingLeft: 0, listStyle: 'none' }}>
        {sorted.map((course) => (
          <li
            key={course.id}
            style={{
              padding: 12,
              borderRadius: 8,
              border: '1px solid #e5e7eb',
              marginBottom: 8,
            }}
          >
            <Link
              to={`/courses/${course.id}`}
              style={{
                textDecoration: 'none',
                color: '#111827',
                fontWeight: 500,
              }}
            >
              {course.title}
            </Link>
            <div style={{ color: '#6b7280', fontSize: 14 }}>
              Instructor: {course.instructor}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

