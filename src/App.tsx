import { useState } from 'react';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import HomeView from './views/HomeView';
import AboutView from './views/AboutView';
import PricingView from './views/PricingView';
import ToolsView from './views/ToolsView';
import WorkoutsView from './views/WorkoutsView';
import { ViewState } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('home');

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <HomeView setView={setCurrentView} />;
      case 'about':
        return <AboutView />;
      case 'pricing':
        return <PricingView />;
      case 'tools':
        return <ToolsView />;
      case 'workouts':
        return <WorkoutsView />;
      default:
        return <HomeView setView={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation currentView={currentView} setView={setCurrentView} />
      <main className="flex-grow">
        {renderView()}
      </main>
      <Footer />
    </div>
  );
}

