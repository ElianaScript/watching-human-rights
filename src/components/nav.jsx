import React from 'react';
import { NavLink } from 'react-router-dom';

const nav = () => (
  <nav>
    <NavLink to="/home">Home</NavLink> |{' '}
    <NavLink to="/interviews">Interviews</NavLink> |{' '}
    <NavLink to="/movie">Movie Reviews</NavLink> |{' '}

  </nav>
);

export default nav;