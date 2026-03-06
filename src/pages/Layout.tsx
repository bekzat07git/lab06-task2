import React from 'react';
import { Link, Outlet, NavLink } from 'react-router-dom';

const linkBaseStyle: React.CSSProperties = {
  padding: '8px 12px',
  borderRadius: 999,
  textDecoration: 'none',
  fontWeight: 500,
};

export const Layout = () => {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
        backgroundColor: '#f3f4f6',
      }}
    >
      <nav
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 24px',
          backgroundColor: '#111827',
          color: 'white',
        }}
      >
        <Link
          to="/"
          style={{ ...linkBaseStyle, color: 'white', fontSize: 18 }}
        >
          Student Portal
        </Link>
        <div
          style={{
            display: 'flex',
            gap: 8,
          }}
        >
          <NavLink
            to="/"
            end
            style={({ isActive }) => ({
              ...linkBaseStyle,
              color: isActive ? '#111827' : '#e5e7eb',
              backgroundColor: isActive ? '#fbbf24' : 'transparent',
            })}
          >
            Home
          </NavLink>
          <NavLink
            to="/courses"
            style={({ isActive }) => ({
              ...linkBaseStyle,
              color: isActive ? '#111827' : '#e5e7eb',
              backgroundColor: isActive ? '#fbbf24' : 'transparent',
            })}
          >
            Courses
          </NavLink>
          <NavLink
            to="/about"
            style={({ isActive }) => ({
              ...linkBaseStyle,
              color: isActive ? '#111827' : '#e5e7eb',
              backgroundColor: isActive ? '#fbbf24' : 'transparent',
            })}
          >
            About
          </NavLink>
        </div>
      </nav>

      <main
        style={{
          flex: 1,
          padding: 24,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 960,
            backgroundColor: 'white',
            borderRadius: 16,
            padding: 24,
            boxShadow: '0 10px 25px rgba(0,0,0,0.08)',
          }}
        >
          <Outlet />
        </div>
      </main>

      <footer
        style={{
          textAlign: 'center',
          padding: 12,
          backgroundColor: '#111827',
          color: '#9ca3af',
          fontSize: 14,
        }}
      >
        Student Portal 2026
      </footer>
    </div>
  );
};

