// src/App.jsx

import React, { useEffect, useState } from 'react';
import {
  BrowserRouter as Router,
  Navigate,
  Route,
  Routes,
  useLocation
} from 'react-router-dom';

import Header from './components/Header';
import Home from './pages/Home';
import Library from './components/Library';
import Register from './pages/Register';
import Login from './pages/Login';
import Profile from './pages/Profile';
import Admin from './pages/Admin';
import Analysis from './pages/Analysis';
import DroneRequest from './pages/DroneRequest';
import Dashboard from './pages/Dashboard';

const SUPPORTED_LANGUAGES = ['ru', 'en'];

const getInitialLang = () => {
  try {
    const savedLang = localStorage.getItem('appLang');

    if (SUPPORTED_LANGUAGES.includes(savedLang)) {
      return savedLang;
    }

    return 'ru';
  } catch (error) {
    console.warn('EcoVision App: не удалось прочитать язык из localStorage', error);
    return 'ru';
  }
};

const ScrollManager = () => {
  const location = useLocation();

  useEffect(() => {
    const scrollToHash = () => {
      if (!location.hash) {
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
        return;
      }

      const sectionId = decodeURIComponent(location.hash.replace('#', ''));
      const element = document.getElementById(sectionId);

      if (!element) {
        return;
      }

      const headerOffset = 82;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    };

    const timerId = window.setTimeout(scrollToHash, 120);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [location.pathname, location.hash]);

  return null;
};

function App() {
  const [lang, setLang] = useState(getInitialLang);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const isAuthModalOpen = isRegisterOpen || isLoginOpen;

  useEffect(() => {
    try {
      localStorage.setItem('appLang', lang);
      document.documentElement.lang = lang;
      document.body.dataset.lang = lang;
    } catch (error) {
      console.warn('EcoVision App: не удалось сохранить язык', error);
    }
  }, [lang]);

  useEffect(() => {
    if (!isAuthModalOpen) {
      return undefined;
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsLoginOpen(false);
        setIsRegisterOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isAuthModalOpen]);

  const handleLanguageChange = (newLang) => {
    const nextLang = SUPPORTED_LANGUAGES.includes(newLang) ? newLang : 'ru';
    setLang(nextLang);
  };

  const handleOpenLogin = () => {
    setIsRegisterOpen(false);
    setIsLoginOpen(true);
  };

  const handleOpenRegister = () => {
    setIsLoginOpen(false);
    setIsRegisterOpen(true);
  };

  const handleCloseAuthModals = () => {
    setIsLoginOpen(false);
    setIsRegisterOpen(false);
  };

  return (
    <Router>
      <ScrollManager />

      <div className="app-wrapper ecovision-app">
        <Header
          lang={lang}
          setLang={handleLanguageChange}
          onOpenLogin={handleOpenLogin}
          onOpenRegister={handleOpenRegister}
        />

        {isLoginOpen && (
          <Login
            lang={lang}
            onClose={handleCloseAuthModals}
          />
        )}

        {isRegisterOpen && (
          <Register
            lang={lang}
            onClose={handleCloseAuthModals}
          />
        )}

        <main className="ecovision-main">
          <Routes>
            <Route path="/" element={<Home lang={lang} />} />

            <Route path="/analysis" element={<Analysis lang={lang} />} />
            <Route path="/dashboard" element={<Dashboard lang={lang} />} />

            <Route path="/profile" element={<Profile lang={lang} />} />
            <Route path="/admin" element={<Admin lang={lang} />} />

            <Route path="/library" element={<Library lang={lang} />} />
            <Route path="/insights" element={<Library lang={lang} />} />
            <Route path="/reports" element={<Library lang={lang} />} />

            <Route path="/drone-request" element={<DroneRequest lang={lang} />} />
            <Route path="/request" element={<Navigate to="/drone-request" replace />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;