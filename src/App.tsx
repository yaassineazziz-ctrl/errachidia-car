import { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { CarProvider } from './context/CarContext';
import { SettingsProvider } from './context/SettingsContext';
import { ThemeProvider } from './context/ThemeContext';
import Home from './pages/Home';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  const [showAdmin, setShowAdmin] = useState(false);

  const handleTripleClick = () => {
    setShowAdmin(true);
  };

  const handleCloseAdmin = () => {
    setShowAdmin(false);
  };

  return (
    <ThemeProvider>
      <LanguageProvider>
        <SettingsProvider>
          <CarProvider>
            <Home onTripleClick={handleTripleClick} />
            {showAdmin && <AdminDashboard onClose={handleCloseAdmin} />}
          </CarProvider>
        </SettingsProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
