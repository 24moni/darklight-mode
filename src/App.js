
import React, { useState } from 'react';
import './App.css';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={darkMode ? 'app dark' : 'app light'}>
      <button onClick={toggleTheme}>
        Switch to {darkMode ? 'Light' : 'Dark'} Mode
      </button>
      <h1>{darkMode ? 'Dark Mode' : 'Light Mode'} is ON</h1>
      <p>This is a sample text.</p>
    </div>
  );
}

export default App;
