import React, { useState } from 'react';
import { HomePage } from './components/HomePage';
import { GameLevel } from './components/GameLevel';
import { Theme } from './types';

function App() {
  const [selectedTheme, setSelectedTheme] = useState<Theme | null>(null);

  const handleSelectTheme = (theme: Theme) => {
    setSelectedTheme(theme);
  };

  const handleBackToHome = () => {
    setSelectedTheme(null);
  };

  return (
    <div className="min-h-screen">
      {selectedTheme ? (
        <GameLevel 
          theme={selectedTheme} 
          onBackToHome={handleBackToHome}
        />
      ) : (
        <HomePage onSelectTheme={handleSelectTheme} />
      )}
    </div>
  );
}

export default App;