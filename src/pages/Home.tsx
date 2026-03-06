import React from 'react';
import { Link } from 'react-router-dom';

export const Home = () => {
  return (
    <section>
      <h1>Welcome to the Student Portal</h1>
      <p>
        Browse all available courses, open course details, and experiment with sorting using
        query parameters.
      </p>
      <div style={{ marginTop: 16 }}>
        <Link
          to="/courses"
          style={{
            display: 'inline-block',
            padding: '8px 16px',
            borderRadius: 999,
            backgroundColor: '#2563eb',
            color: 'white',
            textDecoration: 'none',
            fontWeight: 500,
          }}
        >
          Go to Courses
        </Link>
      </div>
    </section>
  );
};

