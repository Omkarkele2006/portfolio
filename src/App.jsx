import React, { useState } from 'react';
import LandingPage from './pages/LandingPage';
import ExplorerMode from './modes/ExplorerMode';
import LiteMode from './modes/LiteMode';
import { useEffect } from "react";
import { trackVisit } from "./services/analyticsService";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  const [view, setView] = useState('landing');
  const isAdmin =
    window.location.search.includes(
      "admin=omavkarkele@gmail.com"
    );
  useEffect(() => {
    trackVisit("landing");
  }, []);
  const handleChoice = (choice) => {
    trackVisit(choice);
    if (choice === 'explorer') {
      const element = document.documentElement;
      if (element.requestFullscreen) {
        element.requestFullscreen();
      } else if (element.webkitRequestFullscreen) {
        element.webkitRequestFullscreen();
      } else if (element.msRequestFullscreen) {
        element.msRequestFullscreen();
      }
    }
    setView(choice);
  };

  const renderView = () => {
    if (isAdmin) {
      return <AdminDashboard />;
    }
    switch (view) {
      case 'explorer':
        return (
          <ExplorerMode
            onExit={() => setView('lite')}
          />
        );
      case 'lite':
        return <LiteMode />;
      case 'landing':
      default:
        return <LandingPage onChoice={handleChoice} />;
    }
  };

  return (
    <>
      {renderView()}
    </>
  );
}

export default App;

