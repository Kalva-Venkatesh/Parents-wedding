import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import MandalaBg from './components/MandalaBg';
import Home from './pages/Home';
import Rituals from './pages/Rituals';
import Player from './pages/Player';
import Favorites from './pages/Favorites';
import About from './pages/About';
import Gallery from './pages/Gallery';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="font-sans text-gray-800 bg-wedding-cream min-h-screen relative">
        <MandalaBg />
        <Navigation />
        
        <main className="relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/rituals" element={<Rituals />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/player/:id" element={<Player />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
};

export default App;