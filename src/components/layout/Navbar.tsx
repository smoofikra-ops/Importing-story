import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Plane, Menu, X, Globe, User, Moon, Sun } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains('dark');
    setIsDark(isDarkMode);

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLang = () => {
    const nextLang = i18n.language === 'ar' ? 'en' : (i18n.language === 'en' ? 'zh' : 'ar');
    i18n.changeLanguage(nextLang);
  };

  const getLangName = (lang: string) => {
    if (lang === 'en') return 'English';
    if (lang === 'zh') return '中文';
    return 'عربي';
  };

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDark(true);
    }
  };

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: 'الخدمات', path: '/#services' },
    { name: 'أعمالنا', path: '/#portfolio' },
    { name: 'حاسبة الشحن', path: '/#calculator' },
    { name: 'تتبع الشحنة', path: '/tracking' },
  ];

  return (
    <header className={`fixed top-10 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/60 dark:bg-background/20 backdrop-blur-xl border-b border-slate-200 dark:border-white/10 shadow-lg py-2' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group z-50">
          <div className="w-10 h-10 rounded-xl bg-white dark:bg-white/10 backdrop-blur-md border border-slate-200 dark:border-white/20 flex items-center justify-center shadow-lg group-hover:bg-accent group-hover:text-white transition-colors">
            <Plane className="text-slate-900 dark:text-foreground group-hover:text-white w-5 h-5" />
          </div>
          <span className="font-bold text-xl md:text-2xl tracking-tight hidden sm:block bg-clip-text text-transparent bg-gradient-to-r from-accent to-gold">نمو تاجر</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-2 bg-white/60 dark:bg-white/5 backdrop-blur-md border border-slate-200 dark:border-white/10 p-1 rounded-full shadow-sm">
          {navLinks.map((link) => (
            <a key={link.path} href={link.path} className="text-sm font-medium text-slate-700 dark:text-foreground px-4 py-2 rounded-full hover:bg-slate-200/50 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white transition-colors">
              {link.name}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-2">
          <button onClick={toggleTheme} className="w-10 h-10 rounded-full bg-white/60 dark:bg-white/5 backdrop-blur-md border border-slate-200 dark:border-white/10 flex items-center justify-center hover:bg-slate-200/50 dark:hover:bg-white/10 transition-colors text-slate-700 dark:text-white">
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button onClick={toggleLang} className="px-3 h-10 rounded-full bg-white/60 dark:bg-white/5 backdrop-blur-md border border-slate-200 dark:border-white/10 flex items-center justify-center hover:bg-slate-200/50 dark:hover:bg-white/10 transition-colors text-slate-700 dark:text-white font-medium text-sm gap-2">
            <Globe className="w-4 h-4" />
            <span className="min-w-[40px] text-center">{getLangName(i18n.language)}</span>
          </button>
          <Link to="/dashboard" className="w-10 h-10 rounded-full bg-white/60 dark:bg-white/5 backdrop-blur-md border border-slate-200 dark:border-white/10 flex items-center justify-center hover:bg-slate-200/50 dark:hover:bg-white/10 transition-colors text-slate-700 dark:text-white">
            <User className="w-4 h-4" />
          </Link>
          <a href="#contact" className="px-6 py-2 rounded-full bg-gradient-to-r from-accent to-gold text-white font-medium hover:opacity-90 transition-opacity">
            تواصل معنا
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-2 z-50">
          <button className="w-10 h-10 rounded-xl bg-slate-200/80 dark:bg-white/10 backdrop-blur-md border border-slate-300 dark:border-white/20 flex items-center justify-center text-slate-900 dark:text-white focus:outline-none" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -10 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden absolute top-full left-0 w-full bg-white/90 dark:bg-background/80 backdrop-blur-2xl border-b border-slate-200 dark:border-white/10 shadow-2xl overflow-hidden"
          >
            <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a key={link.path} href={link.path} onClick={() => setIsOpen(false)} className="text-slate-800 dark:text-foreground hover:text-accent font-semibold py-3 text-lg border-b border-slate-200 dark:border-border/40 last:border-none transition-colors px-2">
                  {link.name}
                </a>
              ))}
              <Link to="/dashboard" onClick={() => setIsOpen(false)} className="text-slate-800 dark:text-foreground hover:text-accent font-semibold py-3 text-lg border-b border-slate-200 dark:border-border/40 transition-colors px-2 flex items-center gap-2">
                <User className="w-5 h-5" />
                حسابي في نمو تاجر
              </Link>
              <a href="#contact" onClick={() => setIsOpen(false)} className="text-slate-800 dark:text-foreground hover:text-accent font-semibold py-3 text-lg border-b border-slate-200 dark:border-border/40 transition-colors px-2">
                تواصل معنا
              </a>
              <button onClick={() => { toggleTheme(); setIsOpen(false); }} className="flex items-center justify-between py-3 px-2 text-slate-800 dark:text-foreground hover:text-accent font-semibold text-lg mt-2">
                <span className="flex items-center gap-2">
                  {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                  {isDark ? 'الوضع النهاري' : 'الوضع الليلي'}
                </span>
              </button>
              <button onClick={() => { toggleLang(); setIsOpen(false); }} className="flex items-center justify-between py-3 px-2 text-slate-800 dark:text-foreground hover:text-accent font-semibold text-lg">
                <span className="flex items-center gap-2">
                  <Globe className="w-5 h-5" />
                  {getLangName(i18n.language === 'ar' ? 'en' : (i18n.language === 'en' ? 'zh' : 'ar'))}
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
