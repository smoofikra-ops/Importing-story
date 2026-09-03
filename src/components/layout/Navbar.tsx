import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Plane, Menu, X, Globe, User } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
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

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: 'الخدمات', path: '/#services' },
    { name: 'أعمالنا', path: '/#portfolio' },
    { name: 'حاسبة الشحن', path: '/#calculator' },
    { name: 'تتبع الشحنة', path: '/tracking' },
  ];

  return (
    <header className={`fixed top-10 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.06)] py-2' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group z-50">
          <div className="w-10 h-10 rounded-xl bg-white/90 backdrop-blur-md border border-slate-200/90 flex items-center justify-center shadow-md group-hover:bg-accent group-hover:text-white transition-colors">
            <Plane className="text-slate-900 group-hover:text-white w-5 h-5" />
          </div>
          <span className="font-bold text-xl md:text-2xl tracking-tight hidden sm:block bg-clip-text text-transparent bg-gradient-to-r from-accent to-gold">نمو تاجر</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1.5 bg-white/80 backdrop-blur-md border border-slate-200/80 p-1.5 rounded-full shadow-sm">
          {navLinks.map((link) => (
            <a key={link.path} href={link.path} className="text-sm font-semibold text-slate-700 px-4 py-2 rounded-full hover:bg-slate-100 hover:text-slate-950 transition-colors">
              {link.name}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-2">
          <button onClick={toggleLang} className="px-3.5 h-10 rounded-full bg-white/80 backdrop-blur-md border border-slate-200/80 flex items-center justify-center hover:bg-slate-100 transition-colors text-slate-800 font-semibold text-sm gap-2 shadow-sm">
            <Globe className="w-4 h-4 text-accent" />
            <span className="min-w-[40px] text-center">{getLangName(i18n.language)}</span>
          </button>
          <Link to="/dashboard" className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-md border border-slate-200/80 flex items-center justify-center hover:bg-slate-100 transition-colors text-slate-800 shadow-sm">
            <User className="w-4 h-4 text-accent" />
          </Link>
          <a href="#contact" className="px-6 py-2 rounded-full bg-gradient-to-r from-accent to-gold text-white font-bold text-sm hover:opacity-95 transition-opacity shadow-md">
            تواصل معنا
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-2 z-50">
          <button className="w-10 h-10 rounded-xl bg-white/90 backdrop-blur-md border border-slate-200 flex items-center justify-center text-slate-900 shadow-sm focus:outline-none" onClick={() => setIsOpen(!isOpen)}>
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
            className="md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-2xl border-b border-slate-200 shadow-2xl overflow-hidden"
          >
            <div className="container mx-auto px-4 py-6 flex flex-col gap-3">
              {navLinks.map((link) => (
                <a key={link.path} href={link.path} onClick={() => setIsOpen(false)} className="text-slate-800 hover:text-accent font-bold py-3 text-lg border-b border-slate-100 last:border-none transition-colors px-2">
                  {link.name}
                </a>
              ))}
              <Link to="/dashboard" onClick={() => setIsOpen(false)} className="text-slate-800 hover:text-accent font-bold py-3 text-lg border-b border-slate-100 transition-colors px-2 flex items-center gap-2">
                <User className="w-5 h-5 text-accent" />
                حسابي في نمو تاجر
              </Link>
              <a href="#contact" onClick={() => setIsOpen(false)} className="text-slate-800 hover:text-accent font-bold py-3 text-lg border-b border-slate-100 transition-colors px-2">
                تواصل معنا
              </a>
              <button onClick={() => { toggleLang(); setIsOpen(false); }} className="flex items-center justify-between py-3 px-2 text-slate-800 hover:text-accent font-bold text-lg mt-1">
                <span className="flex items-center gap-2">
                  <Globe className="w-5 h-5 text-accent" />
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
