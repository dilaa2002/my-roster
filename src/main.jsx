import React from 'react';
import { createRoot } from 'react-dom/client';
import StaffPersonalApp from './StaffPersonalApp.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <StaffPersonalApp />
  </React.StrictMode>
);
