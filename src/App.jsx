import { useState } from 'react';
import './App.css';

function App() {
  const [name, setName] = useState('');
  const [currentScreen, setCurrentScreen] = useState('input'); // 'input' or 'greeting'
  const [timeOfDay, setTimeOfDay] = useState('');

  const handleButtonClick = () => {
    if (!name.trim()) return;

    // Capture the exact time the button is clicked
    const currentHour = new Date().getHours();
    
    // 0 to 11 corresponds to 12:00 AM to 11:59 AM (Morning)
    // 12 to 23 corresponds to 12:00 PM to 11:59 PM (Evening)
    if (currentHour < 12) {
      setTimeOfDay('Morning');
    } else {
      setTimeOfDay('Evening');
    }
    
    // Transition to the second screen
    setCurrentScreen('greeting');
  };

  const handleReset = () => {
    setName(''); // Clears the previously entered name
    setCurrentScreen('input'); // Sends the user back to the first screen
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleButtonClick();
    }
  };

  return (
    <div className="app-container">
      {currentScreen === 'input' ? (
        <div className="card fade-in">
          <div className="form-layout">
            <label htmlFor="nameInput">Name:</label>
            <input
              id="nameInput"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={handleKeyDown}
              onFocus={() => setName('')}
              placeholder="Enter your name"
              className="name-input"
              autoComplete="off"
            />
            <button className="creative-button" onClick={handleButtonClick}>
              Greet Me!
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72Z"/>
                <path d="m14 7 3 3"/>
                <path d="M5 6v4"/>
                <path d="M19 14v4"/>
                <path d="M10 2v2"/>
                <path d="M7 8H3"/>
                <path d="M21 16h-4"/>
                <path d="M11 3H9"/>
              </svg>
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="card fade-in greeting-card">
            <h1 className="greeting-text">
              Hi Good {timeOfDay} {name}
            </h1>
            <p className="sub-text">
              {timeOfDay === 'Morning' ? 'Have a great day!' : 'Have a Great day!'}
            </p>
          </div>
          <button className="reset-button fade-in" onClick={handleReset} title="Reset">
            <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
              <path d="M3 3v5h5"></path>
            </svg>
          </button>
        </>
      )}
    </div>
  );
}

export default App;
