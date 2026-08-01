import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Tracking from './pages/Tracking';
import Dashboard from './pages/Dashboard';
import Knowledge from './pages/Knowledge';
import Admin from './pages/Admin';
import AnnouncementBanner from './components/layout/AnnouncementBanner';
import FloatingButtons from './components/layout/FloatingButtons';
import MouseGlow from './components/MouseGlow';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import './i18n';

export default function App() {
  const { i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
    // Apply theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || !savedTheme) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [i18n.language]);

  return (
    <Router>
      <MouseGlow />
      <FloatingButtons />
      <div className="min-h-screen flex flex-col bg-background text-foreground font-sans relative z-0 transition-colors duration-500">
        <AnnouncementBanner />
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tracking" element={<Tracking />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/knowledge" element={<Knowledge />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

