import React from 'react';
import { Link } from 'react-router-dom';


const Navbar = () => {
  return (
    <nav style={{ padding: '10px', background: '#333', color: '#fff', display: 'flex', gap: '20px' }}>
      <Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>Events</Link>
      <Link to="/login" style={{ color: '#fff', textDecoration: 'none' }}>Login</Link>
      <Link to="/register" style={{ color: '#fff', textDecoration: 'none' }}>Register</Link>
    </nav>
  );
};

export default Navbar;