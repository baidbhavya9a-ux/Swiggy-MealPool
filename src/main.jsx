import React from 'react';
import { createRoot } from 'react-dom/client';
import { MealPoolProvider } from './context/MealPoolContext';
import App from './App';
import './styles/global.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MealPoolProvider>
      <App />
    </MealPoolProvider>
  </React.StrictMode>
);

