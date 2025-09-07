import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/globals.css';  // This line is crucial
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
