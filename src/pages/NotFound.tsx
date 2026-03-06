import React from 'react';
import { Link } from 'react-router-dom';

export const NotFound = () => {
  return (
    <section>
      <h1>404 — Page Not Found</h1>
      <p>The page you requested does not exist.</p>
      <Link
        to="/"
        style={{
          display: 'inline-block',
          marginTop: 12,
          padding: '8px 16px',
          borderRadius: 999,
          backgroundColor: '#2563eb',
          color: 'white',
          textDecoration: 'none',
        }}
      >
        Back to Home
      </Link>
    </section>
  );
};

