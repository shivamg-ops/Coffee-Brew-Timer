import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { Dashboard } from './pages/Dashboard';
import { History } from './pages/History';
import { THEMES } from './app/store';

export function App() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const theme = useSelector((state) => state.brew.theme);
  const colors = THEMES[theme];

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: colors.bg,
        color: colors.text,
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      <Header />

      <div style={{ display: 'flex', flex: 1 }}>
        {!isMobile && <Navigation isMobile={false} />}

        <main style={{ flex: 1, padding: isMobile ? '16px 16px 74px' : '28px', overflowY: 'auto' }}>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/history" element={<History />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>

      {isMobile && <Navigation isMobile={true} />}
    </div>
  );
}

export default App;
