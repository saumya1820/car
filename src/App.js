import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Import Layout Components (Corrected Casing AND Filename)
import Navbar from './components/Navbar'; // CORRECTED LINE: Import the component, not the CSS
// We will create the Footer component next

// Import Page Components (Corrected Casing)
import HomePage from './pages/HomePage';
import ErasPage from './pages/ErasPage';
import IconicCarsPage from './pages/IconicCarsPage';
import CarDetailPage from './pages/CarDetailPage';
import AboutPage from './pages/AboutPage';

// Import Global Styles
import './App.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <main>
        <Routes>
          {/* Main Pages */}
          <Route path="/" element={<HomePage />} />
          <Route path="/eras" element={<ErasPage />} />
          <Route path="/iconic-cars" element={<IconicCarsPage />} />
          <Route path="/about" element={<AboutPage />} />
          
          {/* Dynamic Route for individual car pages */}
          <Route path="/car/:carSlug" element={<CarDetailPage />} />
          
          {/* Optional: Add a 404 Not Found Page */}
          {/* <Route path="*" element={<NotFoundPage />} /> */}
        </Routes>
      </main>
      {/* <Footer /> We can add this once we create it */}
    </div>
  );
}

export default App;